import { useEffect, useState, useCallback } from 'react';
import {
  BlockStatus,
  DiscursiveAttempt,
  ErrorEntry,
  StudyBlock,
  StudyState,
  SubjectId,
  Topic,
  TopicStatus,
} from '../types';
import { INITIAL_SETUP_CHECKLIST, INITIAL_TOPICS } from '../data/syllabus';
import { generateInitialSchedule } from '../data/schedule';
import { addDays, getTodayISO } from '../utils/dates';

const STORAGE_KEY = 'procon-es-2027-study-state-v1';

function createInitialState(): StudyState {
  return {
    version: 1,
    theme: 'dark',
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

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as StudyState;
    if (!parsed || !Array.isArray(parsed.topics) || !Array.isArray(parsed.blocks)) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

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
      extras?: { actualMinutes?: number; questionsDone?: number; questionsRight?: number; notes?: string },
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
                questionsDone: extras?.questionsDone ?? b.questionsDone,
                questionsRight: extras?.questionsRight ?? b.questionsRight,
                notes: extras?.notes ?? b.notes,
              }
            : b,
        ),
      }));
    },
    [],
  );

  const rescheduleBlockToDate = useCallback((blockId: string, newDate: string) => {
    setState((s) => ({
      ...s,
      blocks: s.blocks.map((b) =>
        b.id === blockId ? { ...b, date: newDate, status: 'pendente' } : b,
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
  }, [state]);

  const importBackup = useCallback(async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StudyState;
      if (!parsed || !Array.isArray(parsed.topics) || !Array.isArray(parsed.blocks)) {
        return false;
      }
      setState(parsed);
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAll = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
  }, []);

  return {
    state,
    toggleTheme,
    updateBlock,
    setBlockStatus,
    rescheduleBlockToDate,
    updateTopic,
    setTopicStatus,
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
