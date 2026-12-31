import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileEdit,
  Layers,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  Scissors,
  Shuffle,
  Zap,
} from 'lucide-react';
import { AI_TOOLS, buildBlockPrompt } from '../data/aiGuides';
import { DRIVE_LINKS } from '../data/driveLinks';
import { STUDY_FLASHCARDS } from '../data/flashcardsBank';
import { POCKET_GUIDES } from '../data/pocketGuides';
import { PRACTICE_CASES } from '../data/practiceCases';
import { STUDY_QUESTIONS, StudyQuestion } from '../data/questionBank';
import { SUBJECTS } from '../data/syllabus';
import { TOPIC_LESSONS } from '../data/topicLessons';
import { DiscursiveAttempt, ErrorEntry, StudyBlock, StudyState, SubjectId } from '../types';
import { formatFullBR, formatMinutes, getTodayISO } from '../utils/dates';
import { blockToolUrl, isMixedExam } from '../utils/exam';
import {
  computeSessionStats,
  defaultTabForBlock,
  useBlockWorkspace,
  WorkstationTab,
} from '../utils/useBlockWorkspace';
import { useStopwatch } from '../utils/useStopwatch';
import { CopyButton } from './CopyButton';

interface StudyWorkstationProps {
  block: StudyBlock;
  state: StudyState;
  initialTab?: WorkstationTab;
  onMinimize: () => void;
  onFinishBlock: (prefill: {
    actualMinutes: number;
    questionsDone?: number;
    questionsRight?: number;
    bySubject?: ReturnType<typeof computeSessionStats>['bySubject'];
    notes?: string;
  }) => void;
  onAddError: (entry: Omit<ErrorEntry, 'id' | 'reviewed'>) => void;
  onAddDiscursive: (attempt: Omit<DiscursiveAttempt, 'id'>) => void;
}

function fmtHMS(totalSec: number): string {
  const s = Math.max(0, totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function StudyWorkstation({
  block,
  state,
  initialTab,
  onMinimize,
  onFinishBlock,
  onAddError,
  onAddDiscursive,
}: StudyWorkstationProps) {
  const subj = SUBJECTS[block.subjectId];
  const tool = AI_TOOLS[block.aiTool];
  const mixed = isMixedExam(block);

  const [tab, setTab] = useState<WorkstationTab>(initialTab ?? defaultTabForBlock(block));
  useEffect(() => {
    setTab(initialTab ?? defaultTabForBlock(block));
  }, [block.id, initialTab]);

  const { seconds, running, toggle: toggleTimer, reset: resetTimer } = useStopwatch(
    `procon-es-2027-block-timer-${block.id}`,
  );
  const {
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
  } = useBlockWorkspace(block.id);

  // Auto-start timer on first open only if 0 seconds elapsed? Leave explicit or auto-resume cleanly
  const targetSec = block.durationMin * 60;
  const remainingSec = Math.max(0, targetSec - seconds);
  const timePct = targetSec > 0 ? Math.min(100, Math.round((seconds / targetSec) * 100)) : 0;

  const topicMap = useMemo(() => new Map(state.topics.map((t) => [t.id, t])), [state.topics]);

  // --- Lesson topics ---
  const blockTopicIds = block.topicIds.length > 0 ? block.topicIds : [];
  const relatedGuides = useMemo(
    () =>
      block.subjectId === 'discursiva'
        ? POCKET_GUIDES.filter((g) => g.subjectId === 'discursiva' || g.subjectId === 'portugues')
        : POCKET_GUIDES.filter((g) => g.subjectId === block.subjectId),
    [block.subjectId],
  );

  // --- Question bank scope ---
  const [questionScope, setQuestionScope] = useState<'bloco' | 'materia' | 'simulado'>(
    mixed ? 'simulado' : 'bloco',
  );
  const scopedQuestions: StudyQuestion[] = useMemo(() => {
    if (questionScope === 'simulado' || mixed) {
      // Mix across all 7 objective subjects
      const byS: Record<string, StudyQuestion[]> = {};
      for (const q of STUDY_QUESTIONS) {
        (byS[q.subjectId] ??= []).push(q);
      }
      const order: SubjectId[] = ['consumidor', 'publico', 'privado', 'portugues', 'etica', 'rlm', 'informatica'];
      const out: StudyQuestion[] = [];
      for (let round = 0; round < 5; round++) {
        for (const sid of order) {
          const item = byS[sid]?.[round];
          if (item) out.push(item);
        }
      }
      return out;
    }
    if (questionScope === 'materia') {
      return STUDY_QUESTIONS.filter((q) => q.subjectId === block.subjectId);
    }
    const exact = STUDY_QUESTIONS.filter((q) => blockTopicIds.includes(q.topicId));
    if (exact.length >= 4) return exact;
    const subjFallback = STUDY_QUESTIONS.filter((q) => q.subjectId === block.subjectId);
    return exact.length > 0
      ? [...exact, ...subjFallback.filter((q) => !exact.some((e) => e.id === q.id)).slice(0, 6)]
      : subjFallback.slice(0, 10);
  }, [questionScope, mixed, block.subjectId, blockTopicIds]);

  const [qIdx, setQIdx] = useState(0);
  useEffect(() => {
    setQIdx(0);
  }, [block.id, questionScope]);

  const activeQ = scopedQuestions[qIdx] ?? null;
  const activeAns = activeQ ? ws.answers[activeQ.id] : undefined;
  const sessionStats = useMemo(() => computeSessionStats(block, ws), [block, ws]);

  // --- Flashcards ---
  const [fcShuffleSeed, setFcShuffleSeed] = useState(0);
  const scopedCards = useMemo(() => {
    const exact = STUDY_FLASHCARDS.filter((c) => blockTopicIds.includes(c.topicId));
    const base =
      exact.length >= 4
        ? exact
        : [
            ...exact,
            ...STUDY_FLASHCARDS.filter(
              (c) => (block.subjectId === 'discursiva' ? true : c.subjectId === block.subjectId) && !exact.some((e) => e.id === c.id),
            ).slice(0, Math.max(0, 10 - exact.length)),
          ];
    if (fcShuffleSeed === 0) return base;
    return [...base].sort((a, b) => {
      const ha = Math.sin(fcShuffleSeed + a.id.charCodeAt(3)) * 10000;
      const hb = Math.sin(fcShuffleSeed + b.id.charCodeAt(3)) * 10000;
      return (ha - Math.floor(ha)) - (hb - Math.floor(hb));
    });
  }, [block.subjectId, blockTopicIds, fcShuffleSeed]);

  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  useEffect(() => {
    setFcIdx(0);
    setFcFlipped(false);
  }, [block.id, fcShuffleSeed]);
  const activeCard = scopedCards[fcIdx] ?? null;

  // --- Embedded Discursive Case Simulator ---
  const [caseIdx, setCaseIdx] = useState(0);
  const [caseAnswer, setCaseAnswer] = useState('');
  const [casePaperLines, setCasePaperLines] = useState('');
  const [showEspelho, setShowEspelho] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<number[]>([]);
  const [cTech, setCTech] = useState('');
  const [cArg, setCArg] = useState('');
  const [cLang, setCLang] = useState('');
  const [caseSavedMsg, setCaseSavedMsg] = useState('');
  const caseTimer = useStopwatch(`procon-es-2027-ws-case-timer-${block.id}`);

  const activeCase = PRACTICE_CASES[caseIdx] ?? PRACTICE_CASES[0];
  const wordsPerLine = state.settings.wordsPerLine || 9;
  const caseWords = caseAnswer.trim() ? caseAnswer.trim().split(/\s+/).length : 0;
  const caseEstLines = caseWords === 0 ? 0 : Math.ceil(caseWords / wordsPerLine);
  const caseEffLines = casePaperLines ? Number(casePaperLines) || 0 : caseEstLines;

  const techNum = cTech !== '' ? Number(cTech) : undefined;
  const argEff = techNum === 0 ? 0 : cArg !== '' ? Number(cArg) : undefined;
  const langEff = techNum === 0 && (argEff === 0 || argEff === undefined) ? 0 : cLang !== '' ? Number(cLang) : undefined;

  const handleSaveCase = () => {
    if (!caseAnswer.trim()) return;
    const total =
      techNum !== undefined || argEff !== undefined || langEff !== undefined
        ? (techNum ?? 0) + (argEff ?? 0) + (langEff ?? 0)
        : undefined;
    onAddDiscursive({
      date: getTodayISO(),
      title: activeCase.title,
      subjectFocus: `[${activeCase.area}] ${activeCase.title}`,
      casePrompt: `${activeCase.prompt}\n${activeCase.subItems.join('\n')}`,
      answer: caseAnswer.trim(),
      lineCount: caseEffLines,
      wordCount: caseWords,
      handwritten: Boolean(casePaperLines),
      durationMin: Math.max(1, Math.round(caseTimer.seconds / 60)),
      scoreTech: techNum,
      scoreArg: argEff,
      scoreLang: langEff,
      totalScore: total,
      feedback: `Autoavaliação na Sala de Estudo (${checkedCriteria.length}/${activeCase.technicalChecklist.length} critérios técnicos marcados).`,
    });
    setCaseSavedMsg('Caso salvo no histórico de Discursivas!');
    setTimeout(() => setCaseSavedMsg(''), 4000);
  };

  const handleFinish = () => {
    onFinishBlock({
      actualMinutes: Math.max(1, Math.round(seconds / 60) || block.durationMin),
      questionsDone: sessionStats.done > 0 ? sessionStats.done : undefined,
      questionsRight: sessionStats.done > 0 ? sessionStats.right : undefined,
      bySubject: sessionStats.bySubject,
      notes: ws.scratchNotes.trim() || undefined,
    });
  };

  const toolUrl = blockToolUrl(block, state.customLinks);
  const driveFolder = mixed
    ? DRIVE_LINKS.folders.provas
    : subj.driveKey
      ? DRIVE_LINKS.disciplinas[subj.driveKey as keyof typeof DRIVE_LINKS.disciplinas]
      : DRIVE_LINKS.folders.discursivas;
  const prompt = buildBlockPrompt(subj.name, block, wordsPerLine);

  const stepsDonePct =
    block.methodSteps.length > 0
      ? Math.round((ws.doneSteps.length / block.methodSteps.length) * 100)
      : 0;

  return (
    <div className="space-y-4">
      {/* Top Workstation Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onMinimize}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Minimizar p/ Painel (timer segue rodando)
          </button>
          <div className="flex items-center gap-2">
            <span
              className="rounded-lg px-2.5 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: subj.hex }}
            >
              {subj.shortName}
            </span>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {formatFullBR(block.date)} • {block.startTime}–{block.endTime}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
              Sala de Estudo Ao Vivo • Tudo acontece aqui dentro
            </div>
            <h1 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              {block.focusTitle}
            </h1>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{block.topicHint}</p>
          </div>

          {/* Dedicated Block Timer */}
          <div className="flex flex-col items-stretch gap-2 rounded-2xl border border-sky-500/30 bg-sky-50/70 p-3.5 dark:bg-sky-950/30 sm:min-w-[290px]">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                  Tempo restante ({formatMinutes(block.durationMin)})
                </div>
                <div className="font-mono text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {fmtHMS(remainingSec)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Feito</div>
                <div className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {fmtHMS(seconds)}
                </div>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-sky-500 transition-all"
                style={{ width: `${timePct}%` }}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTimer}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                  running
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                }`}
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Pausar' : seconds > 0 ? 'Retomar' : 'Iniciar'}
              </button>
              <button
                type="button"
                aria-label="Zerar tempo deste bloco"
                onClick={() => window.confirm('Zerar o cronômetro deste bloco?') && resetTimer()}
                className="rounded-xl border border-slate-300 bg-white p-2 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Encerrar
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Step Track */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span>Trilha de etapas do bloco ({ws.doneSteps.length}/{block.methodSteps.length} concluídas)</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">{stepsDonePct}%</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {block.methodSteps.map((step, i) => {
              const done = ws.doneSteps.includes(i);
              const isCurrent = !done && i === ws.doneSteps.length;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleStep(i)}
                  className={`flex items-start gap-2 rounded-xl border p-2.5 text-left text-xs transition ${
                    done
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                      : isCurrent
                        ? 'border-sky-500 bg-sky-500/10 text-slate-900 ring-1 ring-sky-500/30 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                      done
                        ? 'bg-emerald-500 text-slate-950'
                        : isCurrent
                          ? 'bg-sky-500 text-slate-950'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  <span className={done ? 'line-through opacity-80' : ''}>{step}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Internal Workstation Tabs */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { id: 'aula' as const, label: '1. Aula & Lei Aqui', icon: BookOpen, badge: `${ws.studiedTopics.length}/${blockTopicIds.length}` },
          { id: 'questoes' as const, label: '2. Questões Aqui', icon: Zap, badge: `${sessionStats.right}/${sessionStats.done}` },
          { id: 'flashcards' as const, label: '3. Flashcards', icon: Layers, badge: `${ws.masteredFlashcards.length}/${scopedCards.length}` },
          { id: 'caderno' as const, label: block.subjectId === 'discursiva' ? '4. Discursiva & Notas' : '4. Caderno & Apoio', icon: FileEdit, badge: block.subjectId === 'discursiva' ? '12 casos' : ws.scratchNotes ? 'Salvo' : 'Livre' },
        ].map(({ id, label, icon: Icon, badge }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`flex items-center justify-between gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                active
                  ? 'border-sky-500 bg-sky-500 text-slate-950 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              <span
                className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  active ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: AULA & LEI AQUI */}
      {tab === 'aula' && (
        <div className="space-y-4">
          {block.aiTool === 'nenhuma' || block.kind === 'descanso' ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/70 p-5 dark:bg-emerald-950/20">
              <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                Checklist de Logística & Descanso (Sem estudo pesado!)
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                {block.methodSteps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={ws.doneSteps.includes(idx)}
                      onChange={() => toggleStep(idx)}
                      className="mt-1 h-4 w-4 rounded accent-emerald-500"
                    />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              {blockTopicIds.map((tid) => {
                const lesson = TOPIC_LESSONS[tid];
                const meta = topicMap.get(tid);
                const studied = ws.studiedTopics.includes(tid);
                if (!lesson) return null;
                return (
                  <article
                    key={tid}
                    className={`rounded-2xl border p-4 shadow-sm transition sm:p-5 ${
                      studied
                        ? 'border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/15'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
                            {tid}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {lesson.legalBasis}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                          {meta?.title ?? tid}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleTopicStudied(tid)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                          studied
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {studied ? 'Tópico lido ✓' : 'Marcar tópico lido'}
                      </button>
                    </div>

                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {lesson.summaryBullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {lesson.keyTable && (
                      <div className="mt-3.5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                        {lesson.keyTable.caption && (
                          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            {lesson.keyTable.caption}
                          </div>
                        )}
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-300 dark:border-slate-700">
                              {lesson.keyTable.headers.map((h) => (
                                <th key={h} className="px-2 py-1.5 font-bold text-slate-800 dark:text-slate-200">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {lesson.keyTable.rows.map((r, ri) => (
                              <tr key={ri}>
                                {r.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-2 py-1.5 ${ci === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/25 dark:text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>
                        <strong>Pegadinha de prova:</strong> {lesson.examTrap}
                      </span>
                    </div>
                  </article>
                );
              })}

              {/* Quick reference tables for the block's subject */}
              <details className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <summary className="cursor-pointer text-sm font-bold text-slate-900 dark:text-white">
                  Tabelas do Guia de Bolso de {subj.shortName} ({relatedGuides.length} cartões)
                </summary>
                <div className="mt-3 space-y-3">
                  {relatedGuides.map((g) => (
                    <div key={g.id} className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{g.title}</div>
                      <table className="mt-2 w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-300 dark:border-slate-700">
                            {g.headers.map((h) => (
                              <th key={h} className="px-2 py-1 font-bold text-slate-700 dark:text-slate-200">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {g.rows.map((r, ri) => (
                            <tr key={ri}>
                              {r.map((cell, ci) => (
                                <td key={ci} className="px-2 py-1 text-slate-700 dark:text-slate-300">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </details>
            </>
          )}
        </div>
      )}

      {/* TAB 2: QUESTÕES AQUI */}
      {tab === 'questoes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['bloco', 'materia', 'simulado'] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setQuestionScope(sc)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    questionScope === sc
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {sc === 'bloco' ? 'Foco do Bloco' : sc === 'materia' ? `Toda ${subj.shortName}` : 'Simulado Misto 7D'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono font-bold text-emerald-700 dark:text-emerald-300">
                Placar: {sessionStats.right}/{sessionStats.done}
                {sessionStats.done > 0 ? ` (${Math.round((sessionStats.right / sessionStats.done) * 100)}%)` : ''}
              </span>
              {sessionStats.done > 0 && (
                <button
                  type="button"
                  onClick={() => window.confirm('Limpar suas respostas desta sessão?') && resetAnswers()}
                  className="text-[11px] font-medium text-slate-500 hover:underline"
                >
                  Refazer
                </button>
              )}
            </div>
          </div>

          {activeQ && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-xs font-bold text-slate-500">
                    Questão {qIdx + 1} de {scopedQuestions.length}
                  </span>
                  <span
                    className="rounded px-2 py-0.5 text-[10px] font-bold text-white"
                    style={{ backgroundColor: SUBJECTS[activeQ.subjectId].hex }}
                  >
                    {SUBJECTS[activeQ.subjectId].shortName}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                      activeQ.sourceTag.startsWith('REAL')
                        ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {activeQ.sourceTag}
                    {activeQ.sourceDetail ? ` • ${activeQ.sourceDetail}` : ''}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">Tópico {activeQ.topicId}</span>
              </div>

              <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-900 dark:text-white sm:text-base">
                {activeQ.stem}
              </p>

              <div className="mt-4 space-y-2">
                {activeQ.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = activeAns?.selected === idx;
                  const isEliminated = activeAns?.eliminated.includes(idx) ?? false;
                  const isConfirmed = activeAns?.confirmed ?? false;
                  const isCorrect = idx === activeQ.correctIndex;

                  let cls =
                    'border-slate-200 bg-slate-50 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-800/50';
                  if (isConfirmed) {
                    if (isCorrect) {
                      cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                    } else if (isSelected) {
                      cls = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                    }
                  } else if (isSelected) {
                    cls = 'border-sky-500 bg-sky-500/15 ring-1 ring-sky-500/40';
                  }

                  return (
                    <div key={idx} className="flex items-stretch gap-1.5">
                      <button
                        type="button"
                        disabled={isConfirmed}
                        onClick={() => selectOption(activeQ.id, idx)}
                        className={`flex flex-1 items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition sm:text-sm ${cls} ${
                          isEliminated && !isConfirmed ? 'opacity-45 line-through' : ''
                        }`}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white font-mono text-xs font-bold text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-100">
                          {letter}
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                      {!isConfirmed && (
                        <button
                          type="button"
                          aria-label={`Riscar alternativa ${letter}`}
                          title="Riscar alternativa descartada"
                          onClick={() => toggleEliminate(activeQ.id, idx)}
                          className={`rounded-xl border px-2 text-slate-400 hover:text-rose-500 ${
                            isEliminated
                              ? 'border-rose-400/50 bg-rose-500/10 text-rose-500'
                              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                          }`}
                        >
                          <Scissors className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Action bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={qIdx === 0}
                    onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold disabled:opacity-35 dark:border-slate-700"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Anterior
                  </button>
                  {!activeAns?.confirmed ? (
                    <button
                      type="button"
                      disabled={activeAns?.selected === undefined || activeAns.selected < 0}
                      onClick={() => confirmAnswer(activeQ.id)}
                      className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-40"
                    >
                      Confirmar resposta
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={qIdx >= scopedQuestions.length - 1}
                      onClick={() => setQIdx((i) => Math.min(scopedQuestions.length - 1, i + 1))}
                      className="inline-flex items-center gap-1 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400 disabled:opacity-40"
                    >
                      Próxima <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {activeAns?.confirmed && activeAns.selected !== activeQ.correctIndex && (
                  <button
                    type="button"
                    disabled={activeAns.savedError}
                    onClick={() => {
                      onAddError({
                        date: getTodayISO(),
                        subjectId: activeQ.subjectId,
                        topic: `${activeQ.topicId} — ${topicMap.get(activeQ.topicId)?.title.slice(0, 40) ?? ''}`,
                        errorType: activeQ.subjectId === 'portugues' || activeQ.subjectId === 'rlm' ? 'falta_base' : 'lei_seca',
                        mistake: `Marquei (${String.fromCharCode(65 + activeAns.selected)}) em: "${activeQ.stem.slice(0, 95)}..."`,
                        correction: `Correta (${String.fromCharCode(65 + activeQ.correctIndex)}): ${activeQ.explanation}`,
                      });
                      markSavedError(activeQ.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ${
                      activeAns.savedError
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-500 text-white hover:bg-rose-400'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {activeAns.savedError ? 'Salvo no Caderno de Erros ✓' : 'Salvar no Caderno de Erros'}
                  </button>
                )}
              </div>

              {activeAns?.confirmed && (
                <div
                  className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    activeAns.selected === activeQ.correctIndex
                      ? 'border-emerald-500/40 bg-emerald-50/70 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100'
                      : 'border-rose-500/40 bg-rose-50/70 text-rose-950 dark:bg-rose-950/30 dark:text-rose-100'
                  }`}
                >
                  <div className="font-bold">
                    {activeAns.selected === activeQ.correctIndex
                      ? `✓ Acertou! Alternativa ${String.fromCharCode(65 + activeQ.correctIndex)}.`
                      : `✗ Errou. Gabarito: ${String.fromCharCode(65 + activeQ.correctIndex)}.`}
                  </div>
                  <p className="mt-1">{activeQ.explanation}</p>
                </div>
              )}

              {/* Quick question jump dots */}
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
                {scopedQuestions.map((q, i) => {
                  const a = ws.answers[q.id];
                  let bg = 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
                  if (a?.confirmed) {
                    bg =
                      a.selected === q.correctIndex
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-rose-500 text-white';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQIdx(i)}
                      className={`h-7 w-7 rounded-lg font-mono text-[11px] font-bold ${bg} ${
                        i === qIdx ? 'ring-2 ring-sky-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                      }`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FLASHCARDS */}
      {tab === 'flashcards' && activeCard && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Cartão {fcIdx + 1} de {scopedCards.length} • Dominados: <strong className="text-emerald-600 dark:text-emerald-400">{ws.masteredFlashcards.length}</strong>
            </span>
            <button
              type="button"
              onClick={() => setFcShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 font-semibold dark:border-slate-700"
            >
              <Shuffle className="h-3.5 w-3.5" /> Embaralhar
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFcFlipped((f) => !f)}
            className="flex min-h-[240px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sky-500/40 bg-white p-6 text-center shadow-sm transition hover:border-sky-500 dark:bg-slate-900"
          >
            <span className="rounded-full bg-sky-500/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">
              {fcFlipped ? 'VERSO (RESPOSTA)' : `FRENTE • ${activeCard.tag}`}
            </span>
            <p className="mt-4 max-w-xl text-base font-bold leading-relaxed text-slate-900 dark:text-white sm:text-lg">
              {fcFlipped ? activeCard.back : activeCard.front}
            </p>
            <span className="mt-5 text-[11px] font-medium text-slate-400">
              Clique no cartão para {fcFlipped ? 'voltar à pergunta' : 'revelar a resposta'}
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setFcFlipped(false);
                setFcIdx((i) => (i - 1 + scopedCards.length) % scopedCards.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold dark:border-slate-700"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Anterior
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleMasteredFlashcard(activeCard.id, false);
                  setFcFlipped(false);
                  setFcIdx((i) => (i + 1) % scopedCards.length);
                }}
                className="rounded-xl bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-800 hover:bg-amber-500/30 dark:text-amber-300"
              >
                Revisar de novo
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleMasteredFlashcard(activeCard.id, true);
                  setFcFlipped(false);
                  setFcIdx((i) => (i + 1) % scopedCards.length);
                }}
                className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                Sabia ✓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CADERNO & DISCURSIVA (+ APOIO EXTERNO DISCRETO) */}
      {tab === 'caderno' && (
        <div className="space-y-4">
          {block.subjectId === 'discursiva' && (
            <div className="space-y-3 rounded-2xl border border-amber-500/35 bg-white p-4 shadow-sm dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Simulador Embutido — 12 Estudos de Caso PROCON-ES
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Escreva à mão no papel (15–20 linhas, 35 min) e autoavalie com o Espelho Tabela 14.2 (10/5/5) aqui mesmo!
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
                    Caso: {fmtHMS(caseTimer.seconds)} / 35:00
                  </span>
                  <button
                    type="button"
                    onClick={caseTimer.toggle}
                    className="rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-bold text-slate-950"
                  >
                    {caseTimer.running ? 'Pausar' : 'Play'}
                  </button>
                </div>
              </div>

              <select
                value={caseIdx}
                onChange={(e) => {
                  setCaseIdx(Number(e.target.value));
                  setShowEspelho(false);
                  setCheckedCriteria([]);
                }}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
              >
                {PRACTICE_CASES.map((c, idx) => (
                  <option key={c.id} value={idx}>
                    [{c.area}] {c.title}
                  </option>
                ))}
              </select>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                <p className="font-semibold">{activeCase.prompt}</p>
                <ul className="mt-2 space-y-1 font-medium text-slate-700 dark:text-slate-300">
                  {activeCase.subItems.map((si, i) => (
                    <li key={i}>{si}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  Rascunho / Transcrição ({caseWords} pal. • {caseEffLines} linhas)
                </span>
                <input
                  type="number"
                  min={0}
                  max={35}
                  value={casePaperLines}
                  onChange={(e) => setCasePaperLines(e.target.value)}
                  placeholder="Linhas papel"
                  className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-mono text-[11px] dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <textarea
                rows={8}
                value={caseAnswer}
                onChange={(e) => setCaseAnswer(e.target.value)}
                placeholder="Escreva no papel pautado e transcreva aqui (ou rascunhe direto aqui) antes de abrir o espelho..."
                className="lined-textarea w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/60"
              />

              <button
                type="button"
                onClick={() => setShowEspelho((v) => !v)}
                className="w-full rounded-xl border border-amber-500/40 bg-amber-500/15 py-2 text-xs font-bold text-amber-800 hover:bg-amber-500/25 dark:text-amber-300"
              >
                {showEspelho ? 'Ocultar Espelho-Padrão Tabela 14.2' : 'Ver Espelho-Padrão Tabela 14.2 (10/5/5) & Autoavaliar'}
              </button>

              {showEspelho && (
                <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-50/50 p-3.5 text-xs dark:bg-emerald-950/20">
                  <div>
                    <div className="font-bold text-emerald-800 dark:text-emerald-300">
                      Critérios técnicos (marque o que você acertou):
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {activeCase.technicalChecklist.map((crit, ci) => (
                        <li key={ci} className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={checkedCriteria.includes(ci)}
                            onChange={(e) =>
                              setCheckedCriteria((prev) =>
                                e.target.checked ? [...prev, ci] : prev.filter((x) => x !== ci),
                              )
                            }
                            className="mt-0.5 rounded accent-emerald-500"
                          />
                          <span>{crit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <p className="rounded-lg bg-white/70 p-2 dark:bg-slate-900/60">
                      <strong>Argumentação (/5):</strong> {activeCase.argumentationTip}
                    </p>
                    <p className="rounded-lg bg-white/70 p-2 dark:bg-slate-900/60">
                      <strong>Português (/5):</strong> {activeCase.portugueseTip}
                    </p>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Resposta-modelo (17–19 linhas manuscritas):</div>
                    <p className="mt-1 whitespace-pre-line rounded-lg bg-white p-3 leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                      {activeCase.modelAnswer}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step="0.5"
                      value={cTech}
                      onChange={(e) => setCTech(e.target.value)}
                      placeholder="Téc /10"
                      className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                    <input
                      type="number"
                      min={0}
                      max={5}
                      step="0.5"
                      disabled={techNum === 0}
                      value={techNum === 0 ? '0' : cArg}
                      onChange={(e) => setCArg(e.target.value)}
                      placeholder="Arg /5"
                      className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                    />
                    <input
                      type="number"
                      min={0}
                      max={5}
                      step="0.5"
                      disabled={techNum === 0 && (argEff === 0 || argEff === undefined)}
                      value={techNum === 0 && (argEff === 0 || argEff === undefined) ? '0' : cLang}
                      onChange={(e) => setCLang(e.target.value)}
                      placeholder="Port /5"
                      className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveCase}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    <Save className="h-3.5 w-3.5" /> Salvar Estudo de Caso no Histórico
                  </button>
                  {caseSavedMsg && (
                    <p className="text-center text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {caseSavedMsg}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Live Scratch Notes for ALL blocks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Caderno Vivo do Bloco (salva automaticamente)
              </h3>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400">
                Vai pré-preenchido ao encerrar o bloco
              </span>
            </div>
            <textarea
              rows={5}
              value={ws.scratchNotes}
              onChange={(e) => setScratchNotes(e.target.value)}
              placeholder="Anote aqui o artigo onde parou, dúvidas, mnemônicos ou resumo de 3 linhas deste bloco..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950/60"
            />
          </div>

          {/* Discreet Optional External Support */}
          {block.aiTool !== 'nenhuma' && (
            <details className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <summary className="cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-400">
                Apoio externo opcional: {tool.shortName} / Pasta no Drive (só se quiser aprofundar fora)
              </summary>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton text={prompt} label="Copiar prompt blindado" />
                {toolUrl && (
                  <a
                    href={toolUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  >
                    Abrir {tool.shortName} <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <a
                  href={driveFolder.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  Pasta no Drive <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
