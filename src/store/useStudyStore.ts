import { useEffect, useState, useCallback } from 'react';
import {
  BlockStatus,
  DiscursiveAttempt,
  ErrorEntry,
  ErrorType,
  StudyBlock,
  StudyState,
  SubjectScores,
  SubjectId,
  Topic,
  TopicStatus,
} from '../types';
import { INITIAL_SETUP_CHECKLIST, INITIAL_TOPICS, SUBJECTS } from '../data/syllabus';
import { generateInitialSchedule, phaseOfWeek, weekOfDate } from '../data/schedule';
import { addDays, getTodayISO } from '../utils/dates';

export const STORAGE_KEY = 'procon-es-2027-study-state-v1';
const BACKUP_KEY = `${STORAGE_KEY}-backup`;
const LAST_EXPORT_KEY = 'procon-es-2027-ultimo-backup';
const CURRENT_VERSION = 3;
// Itens cuja tarefa mudou na v2: o "feito" antigo não vale para a tarefa nova
const SETUP_CHANGED_IN_V2 = new Set(['s1', 's2', 's5', 's6']);
// Preparação concluída em 31/12/2026: marca uma vez, inclusive para quem já usava o painel
const SETUP_DONE_IN_V3 = new Set(['s2b', 's3', 's4', 's5']);

function createInitialState(): StudyState {
  return {
    version: CURRENT_VERSION,
    theme: 'dark',
    settings: {
      wordsPerLine: 9,
    },
    topics: INITIAL_TOPICS,
    blocks: generateInitialSchedule(),
    errors: [],
    discursives: [],
    setupChecklist: INITIAL_SETUP_CHECKLIST,
    customLinks: {
      notebookUrls: {},
      claudeEstrategistaUrl: 'https://claude.ai',
      claudeCorretorUrl: 'https://claude.ai',
    },
  };
}

const ERROR_TYPES: ErrorType[] = ['lei_seca', 'pegadinha', 'falta_base', 'desatencao', 'tempo'];
const validDate = (d: unknown): string => (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : getTodayISO());
const isObject = (v: unknown): v is object => typeof v === 'object' && v !== null;

/** Registro com campo inválido é corrigido, não descartado: antes, um só derrubava a tela inteira. */
function repairError(e: ErrorEntry): ErrorEntry {
  return {
    ...e,
    date: validDate(e.date),
    subjectId: e.subjectId in SUBJECTS ? e.subjectId : 'consumidor',
    errorType: ERROR_TYPES.includes(e.errorType) ? e.errorType : 'falta_base',
  };
}

export function migrateState(raw: unknown): StudyState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;

  const parsed = raw as Partial<StudyState>;
  if (!Array.isArray(parsed.topics) || !Array.isArray(parsed.blocks)) {
    return base;
  }

  const oldVersion = typeof parsed.version === 'number' ? parsed.version : 1;

  // 1. Merge canonical topics (preserving user progress by id) + keep custom topics
  const oldTopicsById = new Map<string, Topic>();
  for (const t of parsed.topics) {
    if (t && typeof t.id === 'string') {
      oldTopicsById.set(t.id, t);
    }
  }
  const canonicalTopicIds = new Set(INITIAL_TOPICS.map((t) => t.id));
  const mergedTopics: Topic[] = INITIAL_TOPICS.map((fresh) => {
    const old = oldTopicsById.get(fresh.id);
    if (!old) return fresh;
    return {
      ...fresh,
      status: old.status ?? fresh.status,
      questionsDone: typeof old.questionsDone === 'number' ? old.questionsDone : 0,
      questionsRight: typeof old.questionsRight === 'number' ? old.questionsRight : 0,
      lastStudied: old.lastStudied,
      reviews: old.reviews && typeof old.reviews === 'object' ? old.reviews : {},
    };
  });
  for (const t of parsed.topics) {
    if (t && t.custom && !canonicalTopicIds.has(t.id) && t.subjectId in SUBJECTS) {
      mergedTopics.push({ ...t, reviews: isObject(t.reviews) ? t.reviews : {} });
    }
  }

  // 2. Merge canonical schedule blocks (preserving completion/metrics/notes by id)
  const oldBlocksById = new Map<string, StudyBlock>();
  for (const b of parsed.blocks) {
    if (b && typeof b.id === 'string') {
      oldBlocksById.set(b.id, b);
    }
  }
  const freshBlocks = generateInitialSchedule();
  const mergedBlocks: StudyBlock[] = freshBlocks.map((fresh) => {
    const old = oldBlocksById.get(fresh.id);
    if (!old) return fresh;
    const week = weekOfDate(old.date || fresh.date);
    return {
      ...fresh,
      week,
      phase: phaseOfWeek(week),
      // As datas-base não mudaram entre versões: data diferente = remarcada pelo usuário
      date: old.date || fresh.date,
      status: old.status ?? fresh.status,
      actualMinutes: old.actualMinutes,
      questionsDone: old.questionsDone,
      questionsRight: old.questionsRight,
      bySubject: old.bySubject,
      notes: old.notes,
    };
  });

  // 3. Merge setup checklist (s1..s9) preserving done
  const oldSetupById = new Map<string, boolean>();
  if (Array.isArray(parsed.setupChecklist)) {
    for (const s of parsed.setupChecklist) {
      if (s && typeof s.id === 'string' && !(oldVersion < 2 && SETUP_CHANGED_IN_V2.has(s.id))) {
        oldSetupById.set(s.id, Boolean(s.done));
      }
    }
  }
  const mergedSetup = INITIAL_SETUP_CHECKLIST.map((item) => ({
    ...item,
    done: (oldVersion < 3 && SETUP_DONE_IN_V3.has(item.id)) || (oldSetupById.get(item.id) ?? item.done),
  }));

  // 4. Migrate discursives (scoreApp -> scoreArg)
  const mergedDiscursives: DiscursiveAttempt[] = Array.isArray(parsed.discursives)
    ? parsed.discursives.filter(isObject).map((d) => ({
        ...d,
        date: validDate(d.date),
        scoreArg: d.scoreArg ?? d.scoreApp,
      }))
    : [];

  return {
    version: CURRENT_VERSION,
    theme: parsed.theme === 'light' ? 'light' : 'dark',
    settings: {
      wordsPerLine:
        typeof parsed.settings?.wordsPerLine === 'number' && parsed.settings.wordsPerLine >= 4 && parsed.settings.wordsPerLine <= 20
          ? parsed.settings.wordsPerLine
          : 9,
    },
    topics: mergedTopics,
    blocks: mergedBlocks,
    errors: Array.isArray(parsed.errors) ? parsed.errors.filter(isObject).map(repairError) : [],
    discursives: mergedDiscursives,
    setupChecklist: mergedSetup,
    customLinks: {
      notebookUrls: parsed.customLinks?.notebookUrls ?? {},
      claudeEstrategistaUrl: parsed.customLinks?.claudeEstrategistaUrl || 'https://claude.ai',
      claudeCorretorUrl: parsed.customLinks?.claudeCorretorUrl || 'https://claude.ai',
    },
  };
}

/** Guarda o estado bruto antes de migrar (ou se estiver ilegível), para nada se perder. */
function backupRaw(raw: string) {
  try {
    localStorage.setItem(BACKUP_KEY, raw);
  } catch {
    // sem espaço: segue sem cópia
  }
}

function loadState(): StudyState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (parsed?.version !== CURRENT_VERSION) backupRaw(raw);
    return migrateState(parsed);
  } catch {
    if (raw) backupRaw(raw);
    return createInitialState();
  }
}

const STATUS_RANK: Record<TopicStatus, number> = { nao_iniciado: 0, teoria: 1, questoes: 2, dominado: 3 };

/** Concluir um bloco só faz o tópico avançar; rebaixar, só à mão na aba Edital. */
export function advanceStatus(current: TopicStatus, next: TopicStatus): TopicStatus {
  return STATUS_RANK[next] > STATUS_RANK[current] ? next : current;
}

function readKey(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(loadState);
  const [saveFailed, setSaveFailed] = useState(false);
  const [lastExport, setLastExport] = useState<string | null>(() => readKey(LAST_EXPORT_KEY));
  const [hasPrevious, setHasPrevious] = useState(() => readKey(BACKUP_KEY) !== null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [state]);

  // Painel aberto em duas abas: adota o que a outra gravou, em vez de sobrescrever
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        setState(migrateState(JSON.parse(e.newValue)));
      } catch {
        // gravação ilegível da outra aba: mantém o estado atual
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Pede ao navegador para não descartar os dados quando faltar espaço
  useEffect(() => {
    navigator.storage?.persist?.().catch(() => undefined);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleTheme = useCallback(() => {
    setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const updateSettings = useCallback((patch: Partial<StudyState['settings']>) => {
    setState((s) => ({
      ...s,
      settings: { ...s.settings, ...patch },
    }));
  }, []);

  const updateBlock = useCallback((blockId: string, patch: Partial<StudyBlock>) => {
    setState((s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    }));
  }, []);

  const setBlockStatus = useCallback(
    (
      blockId: string,
      status: BlockStatus,
      extras?: { actualMinutes?: number; questionsDone?: number; questionsRight?: number; bySubject?: SubjectScores; notes?: string },
    ) => {
      setState((s) => ({
        ...s,
        blocks: s.blocks.map((b) =>
          b.id === blockId
            ? {
                ...b,
                status,
                actualMinutes:
                  extras?.actualMinutes ??
                  (status === 'concluido' ? b.actualMinutes ?? b.durationMin : b.actualMinutes),
                // Com o formulário salvo, campo vazio apaga o valor antigo
                questionsDone: extras ? extras.questionsDone : b.questionsDone,
                questionsRight: extras ? extras.questionsRight : b.questionsRight,
                bySubject: extras ? extras.bySubject : b.bySubject,
                notes: extras ? extras.notes : b.notes,
              }
            : b,
        ),
      }));
    },
    [],
  );

  const rescheduleBlockToDate = useCallback((blockId: string, newDate: string) => {
    const week = weekOfDate(newDate);
    setState((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, date: newDate, week, phase: phaseOfWeek(week), status: 'pendente' }
          : b,
      ),
    }));
  }, []);

  const updateTopic = useCallback((topicId: string, patch: Partial<Topic>) => {
    setState((s) => ({
      ...s,
      topics: s.topics.map((t) => (t.id === topicId ? { ...t, ...patch } : t)),
    }));
  }, []);

  const setTopicStatus = useCallback((topicId: string, status: TopicStatus) => {
    const today = getTodayISO();
    setState((s) => ({
      ...s,
      topics: s.topics.map((t) => {
        if (t.id !== topicId) return t;
        const shouldScheduleReviews =
          status !== 'nao_iniciado' && !t.reviews.d1 && !t.reviews.d7 && !t.reviews.d30;
        return {
          ...t,
          status,
          lastStudied: status === 'nao_iniciado' ? t.lastStudied : today,
          reviews: shouldScheduleReviews
            ? {
                d1: { due: addDays(today, 1), done: false },
                d7: { due: addDays(today, 7), done: false },
                d30: { due: addDays(today, 30), done: false },
              }
            : t.reviews,
        };
      }),
    }));
  }, []);

  const setTopicsStatusBulk = useCallback((topicIds: string[], status: TopicStatus) => {
    const today = getTodayISO();
    const idSet = new Set(topicIds);
    setState((s) => ({
      ...s,
      topics: s.topics.map((t) => {
        if (!idSet.has(t.id)) return t;
        const shouldScheduleReviews =
          status !== 'nao_iniciado' && !t.reviews.d1 && !t.reviews.d7 && !t.reviews.d30;
        return {
          ...t,
          status: advanceStatus(t.status, status),
          lastStudied: status === 'nao_iniciado' ? t.lastStudied : today,
          reviews: shouldScheduleReviews
            ? {
                d1: { due: addDays(today, 1), done: false },
                d7: { due: addDays(today, 7), done: false },
                d30: { due: addDays(today, 30), done: false },
              }
            : t.reviews,
        };
      }),
    }));
  }, []);

  const markReviewDone = useCallback((topicId: string, kind: 'd1' | 'd7' | 'd30', done = true) => {
    setState((s) => ({
      ...s,
      topics: s.topics.map((t) => {
        if (t.id !== topicId) return t;
        const existing = t.reviews[kind];
        if (!existing) return t;
        return {
          ...t,
          reviews: {
            ...t.reviews,
            [kind]: { ...existing, done },
          },
        };
      }),
    }));
  }, []);

  const addTopic = useCallback((subjectId: SubjectId, title: string, highYield = false, defaultLaw?: string) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setState((s) => ({
      ...s,
      topics: [
        ...s.topics,
        {
          id,
          subjectId,
          title: title.trim(),
          highYield,
          defaultLaw: defaultLaw?.trim() || undefined,
          status: 'nao_iniciado',
          questionsDone: 0,
          questionsRight: 0,
          reviews: {},
          custom: true,
        },
      ],
    }));
  }, []);

  const importTopicsBulk = useCallback((subjectId: SubjectId, rawText: string) => {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.replace(/^[-•*\d.)\s]+/, '').trim())
      .filter((l) => l.length >= 3);
    if (lines.length === 0) return 0;
    const now = Date.now();
    const newTopics: Topic[] = lines.map((title, idx) => ({
      id: `imp-${now}-${idx}`,
      subjectId,
      title,
      highYield: false,
      status: 'nao_iniciado',
      questionsDone: 0,
      questionsRight: 0,
      reviews: {},
      custom: true,
    }));
    setState((s) => ({ ...s, topics: [...s.topics, ...newTopics] }));
    return lines.length;
  }, []);

  const deleteTopic = useCallback((topicId: string) => {
    setState((s) => ({ ...s, topics: s.topics.filter((t) => t.id !== topicId) }));
  }, []);

  const addError = useCallback((entry: Omit<ErrorEntry, 'id' | 'reviewed'>) => {
    const id = `err-${Date.now()}`;
    setState((s) => ({
      ...s,
      errors: [{ ...entry, id, reviewed: false }, ...s.errors],
    }));
  }, []);

  const toggleErrorReviewed = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      errors: s.errors.map((e) => (e.id === id ? { ...e, reviewed: !e.reviewed } : e)),
    }));
  }, []);

  const deleteError = useCallback((id: string) => {
    setState((s) => ({ ...s, errors: s.errors.filter((e) => e.id !== id) }));
  }, []);

  const addDiscursive = useCallback((attempt: Omit<DiscursiveAttempt, 'id'>) => {
    const id = `disc-${Date.now()}`;
    setState((s) => ({
      ...s,
      discursives: [{ ...attempt, id }, ...s.discursives],
    }));
  }, []);

  const deleteDiscursive = useCallback((id: string) => {
    setState((s) => ({ ...s, discursives: s.discursives.filter((d) => d.id !== id) }));
  }, []);

  const toggleSetupItem = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      setupChecklist: s.setupChecklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    }));
  }, []);

  const updateCustomLinks = useCallback(
    (patch: Partial<StudyState['customLinks']>) => {
      setState((s) => ({
        ...s,
        customLinks: {
          ...s.customLinks,
          ...patch,
          notebookUrls: {
            ...s.customLinks.notebookUrls,
            ...(patch.notebookUrls ?? {}),
          },
        },
      }));
    },
    [],
  );

  const exportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `procon-es-2027-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    const today = getTodayISO();
    setLastExport(today);
    try {
      localStorage.setItem(LAST_EXPORT_KEY, today);
    } catch {
      // o lembrete volta na próxima visita
    }
  }, [state]);

  /** Guarda o estado atual antes de uma troca total, para permitir desfazer. */
  const keepPrevious = useCallback(() => {
    backupRaw(JSON.stringify(state));
    setHasPrevious(readKey(BACKUP_KEY) !== null);
  }, [state]);

  const restorePrevious = useCallback((): boolean => {
    try {
      const previous = migrateState(JSON.parse(readKey(BACKUP_KEY) ?? ''));
      keepPrevious();
      setState(previous);
      return true;
    } catch {
      return false;
    }
  }, [keepPrevious]);

  const importBackup = useCallback(async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || !Array.isArray(parsed.topics) || !Array.isArray(parsed.blocks)) {
        return false;
      }
      const next = migrateState(parsed);
      keepPrevious();
      setState(next);
      return true;
    } catch {
      return false;
    }
  }, [keepPrevious]);

  const resetAll = useCallback(() => {
    keepPrevious();
    setState(createInitialState());
  }, [keepPrevious]);

  return {
    state,
    saveFailed,
    lastExport,
    hasPrevious,
    restorePrevious,
    toggleTheme,
    updateSettings,
    updateBlock,
    setBlockStatus,
    rescheduleBlockToDate,
    updateTopic,
    setTopicStatus,
    setTopicsStatusBulk,
    markReviewDone,
    addTopic,
    importTopicsBulk,
    deleteTopic,
    addError,
    toggleErrorReviewed,
    deleteError,
    addDiscursive,
    deleteDiscursive,
    toggleSetupItem,
    updateCustomLinks,
    exportBackup,
    importBackup,
    resetAll,
  };
}
