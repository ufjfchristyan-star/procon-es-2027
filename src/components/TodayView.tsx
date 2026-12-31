import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Flame,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { AI_TOOLS, buildBlockPrompt } from '../data/aiGuides';
import { DRIVE_LINKS, EXAM_INFO } from '../data/driveLinks';
import { SUBJECTS } from '../data/syllabus';
import { TOPIC_LESSONS } from '../data/topicLessons';
import { BlockStatus, StudyBlock, StudyState, SubjectId, SubjectScores, TopicStatus } from '../types';
import { diffDays, formatFullBR, formatMinutes, getTodayISO } from '../utils/dates';
import { blockToolUrl, EXAM_SUBJECTS, examVerdict, isFullExam, isMixedExam, sumScores } from '../utils/exam';
import {
  computeSessionStats,
  loadWorkspace,
  readBlockElapsedSeconds,
  WorkstationTab,
} from '../utils/useBlockWorkspace';
import { useStopwatch } from '../utils/useStopwatch';
import { CopyButton } from './CopyButton';

interface TodayViewProps {
  state: StudyState;
  lastExport: string | null;
  onExport: () => void;
  /** Bloco de outro dia, vindo da Agenda ou da Sala de Estudo, para abrir direto no registro */
  logBlockId: string | null;
  logRequestSeq?: number;
  logReturnTab?: 'hoje' | 'calendario';
  onLogClosed: () => void;
  activeBlockId: string | null;
  onStartBlock: (blockId: string, initialTab?: WorkstationTab) => void;
  onOpenPocketGuide: (subjectId: SubjectId) => void;
  onSetBlockStatus: (
    blockId: string,
    status: BlockStatus,
    extras?: { actualMinutes?: number; questionsDone?: number; questionsRight?: number; bySubject?: SubjectScores; notes?: string },
  ) => void;
  onSetTopicsStatusBulk: (topicIds: string[], status: TopicStatus) => void;
  onMarkReviewDone: (topicId: string, kind: 'd1' | 'd7' | 'd30', done?: boolean) => void;
  onToggleSetup: (id: string) => void;
  onNavigate: (tab: 'calendario' | 'edital' | 'discursiva' | 'erros' | 'ias') => void;
}

const PRESET_KEY = 'procon-es-2027-timer-preset';

const TIMER_PRESETS = [
  { id: 'p35', label: '35 min (1 Caso)', seconds: 35 * 60 },
  { id: 'p50', label: '50 min', seconds: 50 * 60 },
  { id: 'p75', label: '75 min (Noite)', seconds: 75 * 60 },
  { id: 'p150', label: '150 min (FDS/Sim.)', seconds: 150 * 60 },
];

export function TodayView({
  state,
  lastExport,
  onExport,
  logBlockId,
  logRequestSeq = 0,
  onLogClosed,
  activeBlockId,
  onStartBlock,
  onOpenPocketGuide,
  onSetBlockStatus,
  onSetTopicsStatusBulk,
  onMarkReviewDone,
  onToggleSetup,
  onNavigate,
}: TodayViewProps) {
  const today = getTodayISO();
  const daysToExam = diffDays(today, EXAM_INFO.examDate);
  const daysToStart = diffDays(today, EXAM_INFO.startDate);

  const topicMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of state.topics) map.set(t.id, t.title);
    return map;
  }, [state.topics]);

  const activeDate = useMemo(() => {
    const hasToday = state.blocks.some((b) => b.date === today);
    if (hasToday) return today;
    const upcoming = state.blocks
      .filter((b) => b.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))[0];
    return upcoming ? upcoming.date : EXAM_INFO.startDate;
  }, [state.blocks, today]);

  const activeBlocks = useMemo(
    () => state.blocks.filter((b) => b.date === activeDate).sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [state.blocks, activeDate],
  );

  const overdueCount = useMemo(
    () => state.blocks.filter((b) => b.date < today && b.status === 'pendente').length,
    [state.blocks, today],
  );

  const dueReviews = useMemo(() => {
    const list: { topicId: string; title: string; subjectId: StudyBlock['subjectId']; kind: 'd1' | 'd7' | 'd30'; due: string }[] = [];
    for (const t of state.topics) {
      (['d1', 'd7', 'd30'] as const).forEach((k) => {
        const rev = t.reviews[k];
        if (rev && !rev.done && rev.due <= today) {
          list.push({ topicId: t.id, title: t.title, subjectId: t.subjectId, kind: k, due: rev.due });
        }
      });
    }
    return list.sort((a, b) => a.due.localeCompare(b.due));
  }, [state.topics, today]);

  const currentWeek = activeBlocks[0]?.week ?? 1;
  const weekStats = useMemo(() => {
    const wkBlocks = state.blocks.filter((b) => b.week === currentWeek);
    const doneMin = wkBlocks
      .filter((b) => b.status === 'concluido')
      .reduce((acc, b) => acc + (b.actualMinutes ?? b.durationMin), 0);
    const doneCount = wkBlocks.filter((b) => b.status === 'concluido').length;
    return { doneMin, doneCount, total: wkBlocks.length };
  }, [state.blocks, currentWeek]);

  // Timer state
  const [presetSeconds, setPresetSeconds] = useState(() => {
    const saved = Number(localStorage.getItem(PRESET_KEY));
    return TIMER_PRESETS.some((p) => p.seconds === saved) ? saved : 50 * 60;
  });
  const { seconds: elapsed, running, toggle: toggleTimer, reset: resetTimer } = useStopwatch('procon-es-2027-timer-foco');
  const secondsLeft = Math.max(0, presetSeconds - elapsed);

  useEffect(() => {
    if (running && secondsLeft === 0) toggleTimer();
  }, [running, secondsLeft, toggleTimer]);

  const timerDisplay = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
  const timerPct = presetSeconds > 0 ? Math.round(((presetSeconds - secondsLeft) / presetSeconds) * 100) : 0;

  // Quick complete modal state
  const [loggingBlock, setLoggingBlock] = useState<StudyBlock | null>(null);
  const [quickReview, setQuickReview] = useState<{ topicId: string; title: string; subjectId: SubjectId; kind: 'd1' | 'd7' | 'd30' } | null>(null);
  const [logMin, setLogMin] = useState('');
  const [logQDone, setLogQDone] = useState('');
  const [logQRight, setLogQRight] = useState('');
  const [logNotes, setLogNotes] = useState('');
  const [logBySubject, setLogBySubject] = useState<Partial<Record<SubjectId, { done: string; right: string }>>>({});
  const [logTopicUpdate, setLogTopicUpdate] = useState<TopicStatus | 'manter'>('manter');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);

  const firstPendingBlock = useMemo(
    () => activeBlocks.find((b) => b.status === 'pendente') ?? activeBlocks[0] ?? null,
    [activeBlocks],
  );
  const focusTargetBlock = useMemo(
    () => (activeBlockId ? state.blocks.find((b) => b.id === activeBlockId) ?? firstPendingBlock : firstPendingBlock),
    [activeBlockId, state.blocks, firstPendingBlock],
  );

  const openLogModal = (block: StudyBlock) => {
    const ws = loadWorkspace(block.id);
    const stats = computeSessionStats(block, ws);
    const elapsedSec = readBlockElapsedSeconds(block.id);
    const elapsedMin = elapsedSec >= 60 ? Math.round(elapsedSec / 60) : 0;

    setLoggingBlock(block);
    setLogMin(String(block.actualMinutes ?? (elapsedMin > 0 ? elapsedMin : block.durationMin)));
    setLogQDone(String(block.questionsDone ?? (stats.done > 0 ? stats.done : '')));
    setLogQRight(String(block.questionsRight ?? (stats.done > 0 ? stats.right : '')));
    setLogNotes(block.notes ?? (ws.scratchNotes.trim() ? ws.scratchNotes.trim() : ''));
    const rows: typeof logBySubject = {};
    if (isMixedExam(block)) {
      for (const id of EXAM_SUBJECTS) {
        const prev = block.bySubject?.[id] ?? stats.bySubject?.[id];
        rows[id] = {
          done: String(prev?.done ?? (isFullExam(block) && !block.bySubject && !stats.bySubject ? SUBJECTS[id].questions : '')),
          right: String(prev?.right ?? ''),
        };
      }
    }
    setLogBySubject(rows);
    setSelectedTopicIds(block.topicIds ?? []);
    if (block.kind === 'teoria_ativa') {
      setLogTopicUpdate('teoria');
    } else if (block.kind === 'questoes' || block.kind === 'simulado' || block.kind === 'discursiva') {
      setLogTopicUpdate('questoes');
    } else {
      setLogTopicUpdate('manter');
    }
  };

  useEffect(() => {
    const block = logBlockId && state.blocks.find((b) => b.id === logBlockId);
    if (block) openLogModal(block);
    // só ao chegar da Agenda ou da Barra de Sessão: reabrir a cada mudança de estado apagaria o que está sendo digitado
    // eslint-disable-next-line
  }, [logBlockId, logRequestSeq]);

  const closeLogModal = () => {
    setLoggingBlock(null);
    onLogClosed();
  };

  const hasProgress =
    state.blocks.some((b) => b.status === 'concluido') || state.errors.length > 0 || state.discursives.length > 0;
  const backupDue = hasProgress && (!lastExport || diffDays(lastExport, today) >= 7);

  // Linha só com total e sem acertos = ainda não lançada; nada lançado = conclui sem placar
  const loggingMixed = loggingBlock !== null && isMixedExam(loggingBlock);
  const scoreRows = EXAM_SUBJECTS.map((id) => ({ id, row: logBySubject[id] ?? { done: '', right: '' } }));
  const filledRows = scoreRows.filter(({ row }) => row.right !== '');
  const parsedScores: SubjectScores | null =
    loggingMixed && filledRows.length > 0
      ? Object.fromEntries(filledRows.map(({ id, row }) => [id, { done: Number(row.done), right: Number(row.right) }]))
      : null;
  const hasInvalid = loggingMixed
    ? filledRows.some(({ row }) => !(Number(row.done) > 0) || Number(row.right) < 0 || Number(row.right) > Number(row.done))
    : Number(logQRight) > Number(logQDone) || Number(logQRight) < 0;
  const scoreError = hasInvalid ? 'Os acertos não podem passar do número de questões.' : '';

  const confirmLogBlock = () => {
    if (!loggingBlock) return;
    if (scoreError) return;
    const scores = parsedScores;
    const total = scores ? sumScores(scores) : null;
    onSetBlockStatus(loggingBlock.id, 'concluido', {
      actualMinutes: Number(logMin) > 0 ? Number(logMin) : loggingBlock.durationMin,
      questionsDone: total ? total.done : logQDone ? Number(logQDone) : undefined,
      questionsRight: total ? total.right : logQRight ? Number(logQRight) : undefined,
      bySubject: scores ?? undefined,
      notes: logNotes.trim() || undefined,
    });
    if (logTopicUpdate !== 'manter' && selectedTopicIds.length > 0) {
      onSetTopicsStatusBulk(selectedTopicIds, logTopicUpdate);
    }
    closeLogModal();
  };

  const setupDone = state.setupChecklist.filter((i) => i.done).length;
  const setupTotal = state.setupChecklist.length;
  const isBeforeStart = daysToStart > 0;

  const isInIsencaoWindow = today >= EXAM_INFO.isencaoStart && today <= EXAM_INFO.isencaoEnd;
  const isInInscricaoWindow = today >= EXAM_INFO.inscricaoStart && today <= EXAM_INFO.inscricaoEnd;

  return (
    <div className="space-y-5">
      {/* Top Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Flame className="h-3.5 w-3.5" />
              {isBeforeStart
                ? `Pré-largada • Faltam ${daysToStart} dias para o Dia 1 (04/01)`
                : `Semana ${currentWeek} de 10 • Fase ${activeBlocks[0]?.phase ?? 1}`}
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-3xl">
              PROCON-ES 2027 — <span className="text-sky-600 dark:text-sky-400">Direito (Cód. 404)</span>
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Edital nº 001/2026 • Instituto Avalia • 140 pts totais (70 Obj. + 60 Disc. + 10 Títulos) • 5h de prova (Tarde)
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center dark:border-slate-700/80 dark:bg-slate-800/70">
              <div className="font-mono text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                {Math.max(0, daysToExam)}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">dias p/ prova</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center dark:border-slate-700/80 dark:bg-slate-800/70">
              <div className="font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {formatMinutes(weekStats.doneMin)}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">meta 25h/sem</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center dark:border-slate-700/80 dark:bg-slate-800/70">
              <div className="font-mono text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                {dueReviews.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">revisões hoje</div>
            </div>
          </div>
        </div>

        {/* Critical rules & milestone alerts */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            Corte Obj.: 35/70 (sem zerar Port./Cons.)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
            Barreira Discursiva: top 462 AC
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
              isInIsencaoWindow
                ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/40'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Isenção: 18/01 até 19h de 20/01
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
              isInInscricaoWindow
                ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300 ring-1 ring-amber-500/40'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <CalendarClock className="h-3.5 w-3.5" />
            Inscrições: 18/01–18/02 (DUA até 19/02)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Waves className="h-3.5 w-3.5 text-cyan-500" />
            Sáb/Dom: 07h–09h30 (praia livre!)
          </span>
          {backupDue && (
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-500/25 dark:text-sky-300"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {lastExport ? 'Backup com 7 dias ou mais' : 'Você ainda não fez backup'} — baixar agora
            </button>
          )}
          {overdueCount > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('calendario')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-500/25 dark:text-rose-300"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              {overdueCount} bloco(s) atrasado(s) — reagendar
            </button>
          )}
        </div>
      </div>

      {/* Main grid: Blocks + Timer/Reviews */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {activeDate === today ? 'Seu roteiro guiado de hoje' : `Próximo dia programado: ${formatFullBR(activeDate)}`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                91 tópicos (Anexo II e apoio), todos com bloco no cronograma até 14/03.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calendario')}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Ver agenda
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {activeBlocks.map((block) => {
            const subj = SUBJECTS[block.subjectId];
            const tool = AI_TOOLS[block.aiTool];
            const secTool = block.secondaryTool ? AI_TOOLS[block.secondaryTool] : null;
            // Simulado mistura disciplinas: não abrir o caderno (nem a pasta) só de Consumidor
            const mixed = isMixedExam(block);
            const verdict = examVerdict(block);
            const toolUrl = blockToolUrl(block, state.customLinks);

            const prompt = buildBlockPrompt(subj.name, block, state.settings.wordsPerLine);
            const driveFolder = mixed
              ? DRIVE_LINKS.folders.provas
              : subj.driveKey
              ? DRIVE_LINKS.disciplinas[subj.driveKey as keyof typeof DRIVE_LINKS.disciplinas]
              : DRIVE_LINKS.folders.discursivas;

            return (
              <div
                key={block.id}
                className={`rounded-2xl border p-4 transition sm:p-5 ${
                  block.status === 'concluido'
                    ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {block.slot === 'manha' ? <Sun className="h-3.5 w-3.5 text-amber-500" /> : <Clock className="h-3.5 w-3.5 text-sky-500" />}
                      {block.startTime}–{block.endTime} ({formatMinutes(block.durationMin)})
                    </span>
                    <span
                      className="rounded-lg px-2.5 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: subj.hex }}
                    >
                      {subj.shortName}
                    </span>
                    {subj.zeroElimina && (
                      <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                        Não zerar
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {block.status === 'concluido' ? (
                      <button
                        type="button"
                        onClick={() => onSetBlockStatus(block.id, 'pendente')}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Concluído
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openLogModal(block)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 active:scale-95"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Concluir bloco
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {block.focusTitle}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{block.topicHint}</p>

                {/* Linked syllabus topics */}
                {block.topicIds && block.topicIds.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {block.topicIds.map((tid) => (
                      <span
                        key={tid}
                        title={topicMap.get(tid) ?? tid}
                        className="inline-flex max-w-[260px] items-center gap-1 truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        <span className="font-mono font-bold text-sky-600 dark:text-sky-400">{tid}</span>
                        <span className="truncate">{topicMap.get(tid) ?? ''}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Live Study Entry Bar (Estação de Estudo Ao Vivo) */}
                {block.aiTool === 'nenhuma' ? (
                  <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-50/70 p-3.5 dark:border-emerald-500/20 dark:bg-emerald-950/20">
                    <div className="text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                      Logística / Descanso Estratégico — Sem IA hoje
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {tool.stepsTip}
                    </p>
                  </div>
                ) : (() => {
                  const ws = loadWorkspace(block.id);
                  const stats = computeSessionStats(block, ws);
                  const elapsedMin = Math.floor(readBlockElapsedSeconds(block.id) / 60);
                  const started = elapsedMin > 0 || ws.doneSteps.length > 0 || stats.done > 0 || activeBlockId === block.id;

                  return (
                    <div className="mt-4 rounded-xl border border-sky-500/30 bg-gradient-to-br from-sky-50/90 to-emerald-50/60 p-3.5 dark:border-sky-500/25 dark:from-sky-950/35 dark:to-emerald-950/20">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onStartBlock(block.id)}
                          className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-sky-400 active:scale-[0.99] sm:text-sm"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          {started
                            ? `Continuar na Sala (${elapsedMin}m feitos • ${ws.doneSteps.length}/${block.methodSteps.length} etapas${stats.done > 0 ? ` • ${stats.right}/${stats.done}q` : ''})`
                            : `Estudar Agora Aqui Dentro (${formatMinutes(block.durationMin)})`}
                        </button>
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                          Tudo dentro do bloco
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => onStartBlock(block.id, 'aula')}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-sky-300"
                        >
                          <BookOpen className="h-3 w-3" /> Aula & Lei
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartBlock(block.id, 'questoes')}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-sky-300"
                        >
                          <Zap className="h-3 w-3" /> Questões
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartBlock(block.id, 'flashcards')}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-sky-300"
                        >
                          <Layers className="h-3 w-3" /> Flashcards
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPocketGuide(block.subjectId)}
                          className="inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-700 hover:bg-violet-500/20 dark:text-violet-300"
                        >
                          <BookMarked className="h-3 w-3" /> Guia Rápido
                        </button>
                        {block.aiTool === 'claude-corretor' && (
                          <button
                            type="button"
                            onClick={() => onStartBlock(block.id, 'caderno')}
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-500/30 dark:text-amber-300"
                          >
                            Casos 15–20 linhas
                          </button>
                        )}
                      </div>

                      <details className="mt-2.5 rounded-lg border border-slate-200/80 bg-white/60 px-2.5 py-1.5 dark:border-slate-700/70 dark:bg-slate-900/50">
                        <summary className="cursor-pointer text-[11px] font-medium text-slate-600 dark:text-slate-400">
                          Apoio externo opcional: {tool.shortName} / Drive
                          {secTool ? ` (+ ${secTool.shortName})` : ''}
                        </summary>
                        <div className="mt-2 space-y-2 pb-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tool.badgeClass}`}>
                              {tool.provider} • {tool.shortName}
                            </span>
                            <span className="text-[11px] text-slate-600 dark:text-slate-400">{tool.stepsTip}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <CopyButton text={prompt} label="Copiar prompt blindado" />
                            {toolUrl && (
                              <a
                                href={toolUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                              >
                                Abrir {tool.shortName}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                            <a
                              href={driveFolder.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                            >
                              Pasta no Drive
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </details>
                    </div>
                  );
                })()}

                <div className="mt-3 space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Passo a passo ({formatMinutes(block.durationMin)} exatos)
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {block.methodSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {block.status === 'concluido' && (block.questionsDone || block.notes) && (
                  <div className="mt-3 flex flex-wrap gap-3 border-t border-emerald-500/20 pt-2.5 text-xs text-emerald-800 dark:text-emerald-300">
                    {block.questionsDone ? (
                      <span>
                        Questões: <strong>{block.questionsRight ?? 0}/{block.questionsDone}</strong> (
                        {Math.round(((block.questionsRight ?? 0) / block.questionsDone) * 100)}%)
                      </span>
                    ) : null}
                    {verdict && (
                      <span
                        className={`rounded px-1.5 font-semibold ${
                          verdict.ok ? 'bg-emerald-500/20' : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {verdict.text}
                      </span>
                    )}
                    {block.actualMinutes ? (
                      <span>Tempo real: <strong>{formatMinutes(block.actualMinutes)}</strong></span>
                    ) : null}
                    {block.notes && <span className="italic">“{block.notes}”</span>}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Timer */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cronômetro de Foco</h3>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Sem notificações chatas
              </span>
            </div>
            <div className="mt-3 text-center">
              <div className="font-mono text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {timerDisplay}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all"
                  style={{ width: `${timerPct}%` }}
                />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!running && secondsLeft === 0) resetTimer();
                  toggleTimer();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Pausar' : 'Iniciar'}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Zerar
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {TIMER_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    resetTimer();
                    setPresetSeconds(p.seconds);
                    localStorage.setItem(PRESET_KEY, String(p.seconds));
                  }}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition ${
                    presetSeconds === p.seconds
                      ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 ring-1 ring-sky-500/40'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            {focusTargetBlock && focusTargetBlock.aiTool !== 'nenhuma' && (
              <button
                type="button"
                onClick={() => onStartBlock(focusTargetBlock.id)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-2 text-[11px] font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Iniciar neste bloco ({SUBJECTS[focusTargetBlock.subjectId].shortName})
              </button>
            )}
          </div>

          {/* Spaced Reviews */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Revisões Espaçadas (D+1/D+7/D+30)
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('edital')}
                className="text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
              >
                Edital
              </button>
            </div>
            {dueReviews.length === 0 ? (
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                Nenhuma revisão vencida hoje. Ao concluir um bloco aqui ou atualizar tópicos na aba <strong>Edital</strong>, as revisões D+1, D+7 e D+30 aparecem automaticamente.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {dueReviews.slice(0, 6).map((r) => (
                  <li
                    key={`${r.topicId}-${r.kind}`}
                    className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                          {r.kind}
                        </span>
                        <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {SUBJECTS[r.subjectId].shortName}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                        {r.title}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-1">
                      {TOPIC_LESSONS[r.topicId] && (
                        <button
                          type="button"
                          onClick={() => setQuickReview({ topicId: r.topicId, title: r.title, subjectId: r.subjectId, kind: r.kind })}
                          className="rounded-lg bg-sky-500/15 px-2 py-1 text-[10px] font-semibold text-sky-700 hover:bg-sky-500/25 dark:text-sky-300"
                        >
                          Revisar aqui
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onMarkReviewDone(r.topicId, r.kind, true)}
                        className="rounded-lg bg-emerald-500/15 px-2 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                      >
                        OK
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Setup Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Setup Inicial (até 03/01)</h3>
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {setupDone}/{setupTotal}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${(setupDone / setupTotal) * 100}%` }}
              />
            </div>
            <ul className="mt-3 space-y-2">
              {state.setupChecklist.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    aria-label={item.label}
                    checked={item.done}
                    onChange={() => onToggleSetup(item.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-emerald-500"
                  />
                  <div className="min-w-0 text-xs">
                    <div
                      className={
                        item.done
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'font-medium text-slate-800 dark:text-slate-200'
                      }
                    >
                      {item.label}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onNavigate('ias')}
              className="mt-3 w-full rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Abrir links do Drive 5TB & prompts v2
            </button>
          </div>
        </div>
      </div>

      {/* Quick Spaced Review Drawer/Modal */}
      {quickReview && TOPIC_LESSONS[quickReview.topicId] && (() => {
        const lesson = TOPIC_LESSONS[quickReview.topicId];
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={() => setQuickReview(null)}
          >
            <div
              className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                    Revisão {quickReview.kind} • {SUBJECTS[quickReview.subjectId].shortName}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {quickReview.topicId} — {quickReview.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-sky-700 dark:text-sky-400">
                    Base: {lesson.legalBasis}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Fechar revisão"
                  onClick={() => setQuickReview(null)}
                  className="rounded-lg border border-slate-200 p-1 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {lesson.summaryBullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold text-sky-500">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
                <strong>Pegadinha da banca:</strong> {lesson.examTrap}
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickReview(null)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onMarkReviewDone(quickReview.topicId, quickReview.kind, true);
                    setQuickReview(null);
                  }}
                  className="rounded-lg bg-emerald-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  Marcar revisão como feita
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Log Block Modal */}
      {loggingBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Registrar bloco concluído</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{loggingBlock.focusTitle}</p>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Minutos</label>
                <input
                  aria-label="Minutos"
                  type="number"
                  value={logMin}
                  onChange={(e) => setLogMin(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              {!loggingMixed && (
                <>
              <div>
                <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Questões</label>
                <input
                  aria-label="Questões"
                  type="number"
                  placeholder="0"
                  value={logQDone}
                  onChange={(e) => setLogQDone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Acertos</label>
                <input
                  aria-label="Acertos"
                  type="number"
                  placeholder="0"
                  value={logQRight}
                  onChange={(e) => setLogQRight(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
                </>
              )}
            </div>

            {loggingMixed && (
              <div className="mt-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <div className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-x-2 gap-y-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                  <span className="font-bold">Resultado por disciplina</span>
                  <span>Questões</span>
                  <span>Acertos</span>
                  {scoreRows.map(({ id, row }) => (
                    <Fragment key={id}>
                      <span>{SUBJECTS[id].shortName}</span>
                      {(['done', 'right'] as const).map((field) => (
                        <input
                          key={field}
                          type="number"
                          min={0}
                          aria-label={`${SUBJECTS[id].shortName}: ${field === 'done' ? 'questões' : 'acertos'}`}
                          value={row[field]}
                          onChange={(e) =>
                            setLogBySubject((prev) => ({ ...prev, [id]: { ...row, [field]: e.target.value } }))
                          }
                          className="w-full rounded-md border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                        />
                      ))}
                    </Fragment>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                  Se errou todas, digite 0. Matéria sem acertos preenchidos não entra nas métricas.
                </p>
              </div>
            )}
            {scoreError && <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400">{scoreError}</p>}

            {loggingBlock.topicIds.length > 0 && (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    Atualizar tópicos no Edital para:
                  </label>
                  <select
                    aria-label="Atualizar tópicos no Edital para:"
                    value={logTopicUpdate}
                    onChange={(e) => setLogTopicUpdate(e.target.value as TopicStatus | 'manter')}
                    className="rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold dark:border-slate-600 dark:bg-slate-900"
                  >
                    <option value="manter">Manter atual</option>
                    <option value="teoria">Teoria / Lei</option>
                    <option value="questoes">Questões</option>
                    <option value="dominado">Dominado</option>
                  </select>
                </div>
                <div className="mt-2 max-h-28 space-y-1 overflow-y-auto">
                  {loggingBlock.topicIds.map((tid) => (
                    <label key={tid} className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={selectedTopicIds.includes(tid)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTopicIds((prev) => [...prev, tid]);
                          } else {
                            setSelectedTopicIds((prev) => prev.filter((x) => x !== tid));
                          }
                        }}
                        className="mt-0.5 rounded accent-emerald-500"
                      />
                      <span>
                        <strong className="font-mono text-sky-600 dark:text-sky-400">{tid}</strong> —{' '}
                        {topicMap.get(tid) ?? tid}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3">
              <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                Anotação rápida / onde parei (opcional)
              </label>
              <textarea
                aria-label="Anotação rápida / onde parei (opcional)"
                rows={2}
                value={logNotes}
                onChange={(e) => setLogNotes(e.target.value)}
                placeholder="Ex.: Parei no art. 25 do CDC. Conferir exceção de culpa exclusiva."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeLogModal}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmLogBlock}
                className="rounded-lg bg-emerald-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                Salvar conclusão
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
