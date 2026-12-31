import { useCallback, useEffect, useState } from 'react';
import { StudyBlock, SubjectId, SubjectScores } from '../types';
import { STUDY_QUESTIONS } from '../data/questionBank';
import { isMixedExam } from './exam';

export type WorkstationTab = 'aula' | 'questoes' | 'flashcards' | 'caderno';

export interface QuestionAnswer {
  selected: number;
  confirmed: boolean;
  eliminated: number[];
  savedError?: boolean;
}

export interface BlockWorkspaceData {
  doneSteps: number[];
  studiedTopics: string[];
  answers: Record<string, QuestionAnswer>;
  masteredFlashcards: string[];
  scratchNotes: string;
}

const WS_PREFIX = 'procon-es-2027-ws-';
const ACTIVE_KEY = 'procon-es-2027-active-block';

export function emptyWorkspace(): BlockWorkspaceData {
  return {
    doneSteps: [],
    studiedTopics: [],
    answers: {},
    masteredFlashcards: [],
    scratchNotes: '',
  };
}

export function loadWorkspace(blockId: string): BlockWorkspaceData {
  try {
    const raw = localStorage.getItem(WS_PREFIX + blockId);
    if (!raw) return emptyWorkspace();
    const parsed = JSON.parse(raw) as Partial<BlockWorkspaceData>;
    return {
      doneSteps: Array.isArray(parsed.doneSteps) ? parsed.doneSteps : [],
      studiedTopics: Array.isArray(parsed.studiedTopics) ? parsed.studiedTopics : [],
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : [],
      scratchNotes: typeof parsed.scratchNotes === 'string' ? parsed.scratchNotes : '',
    };
  } catch {
    return emptyWorkspace();
  }
}

export function saveWorkspace(blockId: string, data: BlockWorkspaceData): void {
  try {
    localStorage.setItem(WS_PREFIX + blockId, JSON.stringify(data));
  } catch {
    // quota full: keep in memory
  }
}

export function loadActiveBlockId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_KEY);
  } catch {
    return null;
  }
}

export function saveActiveBlockId(blockId: string | null): void {
  try {
    if (blockId) localStorage.setItem(ACTIVE_KEY, blockId);
    else localStorage.removeItem(ACTIVE_KEY);
  } catch {
    // ignore
  }
}

export function readBlockElapsedSeconds(blockId: string): number {
  try {
    const raw = localStorage.getItem(`procon-es-2027-block-timer-${blockId}`);
    if (!raw) return 0;
    const s = JSON.parse(raw) as { acc: number; startedAt: number | null };
    const acc = typeof s?.acc === 'number' ? s.acc : 0;
    const extra = s?.startedAt ? Math.max(0, Date.now() - s.startedAt) : 0;
    return Math.floor((acc + extra) / 1000);
  } catch {
    return 0;
  }
}

export function computeSessionStats(block: StudyBlock, ws: BlockWorkspaceData): {
  done: number;
  right: number;
  bySubject?: SubjectScores;
} {
  let done = 0;
  let right = 0;
  const bySubject: SubjectScores = {};
  const qMap = new Map(STUDY_QUESTIONS.map((q) => [q.id, q]));

  for (const [qid, ans] of Object.entries(ws.answers)) {
    if (!ans.confirmed) continue;
    const q = qMap.get(qid);
    if (!q) continue;
    done++;
    const isRight = ans.selected === q.correctIndex;
    if (isRight) right++;
    const prev = bySubject[q.subjectId as SubjectId] ?? { done: 0, right: 0 };
    bySubject[q.subjectId as SubjectId] = {
      done: prev.done + 1,
      right: prev.right + (isRight ? 1 : 0),
    };
  }

  return {
    done,
    right,
    bySubject: isMixedExam(block) && Object.keys(bySubject).length > 0 ? bySubject : undefined,
  };
}

export function defaultTabForBlock(block: StudyBlock): WorkstationTab {
  if (block.kind === 'discursiva') return 'caderno';
  if (block.kind === 'questoes' || block.kind === 'simulado') return 'questoes';
  return 'aula';
}

export function useBlockWorkspace(blockId: string) {
  const [ws, setWs] = useState<BlockWorkspaceData>(() => loadWorkspace(blockId));

  useEffect(() => {
    setWs(loadWorkspace(blockId));
  }, [blockId]);

  const update = useCallback(
    (fn: (prev: BlockWorkspaceData) => BlockWorkspaceData) => {
      setWs((prev) => {
        const next = fn(prev);
        saveWorkspace(blockId, next);
        return next;
      });
    },
    [blockId],
  );

  const toggleStep = useCallback(
    (idx: number) =>
      update((prev) => ({
        ...prev,
        doneSteps: prev.doneSteps.includes(idx)
          ? prev.doneSteps.filter((i) => i !== idx)
          : [...prev.doneSteps, idx].sort((a, b) => a - b),
      })),
    [update],
  );

  const toggleTopicStudied = useCallback(
    (topicId: string) =>
      update((prev) => ({
        ...prev,
        studiedTopics: prev.studiedTopics.includes(topicId)
          ? prev.studiedTopics.filter((id) => id !== topicId)
          : [...prev.studiedTopics, topicId],
      })),
    [update],
  );

  const selectOption = useCallback(
    (questionId: string, optionIdx: number) =>
      update((prev) => {
        const cur = prev.answers[questionId] ?? { selected: -1, confirmed: false, eliminated: [] };
        if (cur.confirmed) return prev;
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: { ...cur, selected: optionIdx } },
        };
      }),
    [update],
  );

  const toggleEliminate = useCallback(
    (questionId: string, optionIdx: number) =>
      update((prev) => {
        const cur = prev.answers[questionId] ?? { selected: -1, confirmed: false, eliminated: [] };
        if (cur.confirmed) return prev;
        const eliminated = cur.eliminated.includes(optionIdx)
          ? cur.eliminated.filter((i) => i !== optionIdx)
          : [...cur.eliminated, optionIdx];
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: { ...cur, eliminated } },
        };
      }),
    [update],
  );

  const confirmAnswer = useCallback(
    (questionId: string) =>
      update((prev) => {
        const cur = prev.answers[questionId];
        if (!cur || cur.selected < 0) return prev;
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: { ...cur, confirmed: true } },
        };
      }),
    [update],
  );

  const markSavedError = useCallback(
    (questionId: string) =>
      update((prev) => {
        const cur = prev.answers[questionId];
        if (!cur) return prev;
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: { ...cur, savedError: true } },
        };
      }),
    [update],
  );

  const resetAnswers = useCallback(
    () => update((prev) => ({ ...prev, answers: {} })),
    [update],
  );

  const toggleMasteredFlashcard = useCallback(
    (cardId: string, mastered: boolean) =>
      update((prev) => ({
        ...prev,
        masteredFlashcards: mastered
          ? prev.masteredFlashcards.includes(cardId)
            ? prev.masteredFlashcards
            : [...prev.masteredFlashcards, cardId]
          : prev.masteredFlashcards.filter((id) => id !== cardId),
      })),
    [update],
  );

  const setScratchNotes = useCallback(
    (text: string) => update((prev) => ({ ...prev, scratchNotes: text })),
    [update],
  );

  return {
    ws,
    toggleStep,
    toggleTopicStudied,
    selectOption,
    toggleEliminate,
    confirmAnswer,
    markSavedError,
    resetAnswers,
    toggleMasteredFlashcard,
    setScratchNotes,
  };
}
