import { AI_TOOLS } from '../data/aiGuides';
import { INITIAL_TOPICS, SUBJECTS, SUBJECT_ORDER } from '../data/syllabus';
import { StudyBlock, StudyState, SubjectId, SubjectScores } from '../types';

export const EXAM_SUBJECTS: SubjectId[] = SUBJECT_ORDER.filter((id) => id !== 'discursiva');

const topicSubject = new Map(INITIAL_TOPICS.map((t) => [t.id, t.subjectId]));

/** Bloco objetivo com mais de uma disciplina: o resultado precisa ser lançado por matéria. */
export function isMixedExam(block: StudyBlock): boolean {
  if (block.subjectId === 'discursiva') return false;
  if (block.kind === 'simulado') return true;
  if (block.kind !== 'questoes') return false;
  return new Set(block.topicIds.map((id) => topicSubject.get(id))).size > 1;
}

export function isFullExam(block: StudyBlock): boolean {
  return block.kind === 'simulado' && block.subjectId !== 'discursiva' && /70\s*(?:q\b|quest)/i.test(block.focusTitle);
}

export function sumScores(scores: SubjectScores): { done: number; right: number } {
  return Object.values(scores).reduce(
    (a, s) => ({ done: a.done + s.done, right: a.right + s.right }),
    { done: 0, right: 0 },
  );
}

/** Regra 11.3.1: 35/70 no total, sem zerar Português nem Consumidor. Só vale para a prova de 70 questões completa. */
export function examVerdict(block: StudyBlock): { ok: boolean; text: string } | null {
  if (!isFullExam(block) || !block.bySubject) return null;
  const { right } = sumScores(block.bySubject);
  const complete = EXAM_SUBJECTS.every((id) => block.bySubject?.[id]?.done === SUBJECTS[id].questions);
  if (!complete) return null;
  const zeroed = EXAM_SUBJECTS.filter((id) => SUBJECTS[id].zeroElimina && block.bySubject?.[id]?.right === 0);
  if (zeroed.length > 0) {
    return { ok: false, text: `Eliminado: zerou ${zeroed.map((id) => SUBJECTS[id].shortName).join(' e ')} (${right}/70)` };
  }
  return right >= 35
    ? { ok: true, text: `Acima do mínimo: ${right}/70, sem zerar Português ou Consumidor` }
    : { ok: false, text: `Abaixo do mínimo: ${right}/70 (corte de 35)` };
}

/** Link da ferramenta do bloco, com o caderno ou Project cadastrado pelo usuário quando houver. */
export function blockToolUrl(block: StudyBlock, links: StudyState['customLinks']): string | undefined {
  const fallback = AI_TOOLS[block.aiTool].url;
  if (block.aiTool === 'claude-corretor') return links.claudeCorretorUrl || fallback;
  if (block.aiTool === 'claude-estrategista') return links.claudeEstrategistaUrl || fallback;
  // Simulado mistura disciplinas: não abre o caderno de uma só
  if (block.aiTool === 'gemini-notebook' && !isMixedExam(block)) return links.notebookUrls[block.subjectId] || fallback;
  return fallback;
}
