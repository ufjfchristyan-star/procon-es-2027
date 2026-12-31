import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { AI_TOOLS, buildBlockPrompt } from '../data/aiGuides';
import { DRIVE_LINKS, EXAM_INFO } from '../data/driveLinks';
import { SUBJECTS } from '../data/syllabus';
import { BlockStatus, StudyBlock, StudyState } from '../types';
import { diffDays, formatFullBR, formatMinutes, getTodayISO } from '../utils/dates';
import { CopyButton } from './CopyButton';

interface TodayViewProps {
  state: StudyState;
  onSetBlockStatus: (
    blockId: string,
    status: BlockStatus,
    extras?: { actualMinutes?: number; questionsDone?: number; questionsRight?: number; notes?: string },
  ) => void;
  onMarkReviewDone: (topicId: string, kind: 'd1' | 'd7' | 'd30', done?: boolean) => void;
  onToggleSetup: (id: string) => void;
  onNavigate: (tab: 'calendario' | 'edital' | 'discursiva' | 'erros' | 'ias') => void;
}

const TIMER_PRESETS = [
  { id: 'p50', label: '50 min', seconds: 50 * 60 },
  { id: 'p40', label: '40 min', seconds: 40 * 60 },
  { id: 'p75', label: '75 min (Noite)', seconds: 75 * 60 },
  { id: 'p150', label: '150 min (FDS/Sim.)', seconds: 150 * 60 },
];

export function TodayView({
  state,
  onSetBlockStatus,
  onMarkReviewDone,
  onToggleSetup,
  onNavigate,
}: TodayViewProps) {
  const today = getTodayISO();
  const daysToExam = diffDays(today, EXAM_INFO.examDate);
  const daysToStart = diffDays(today, EXAM_INFO.startDate);

  // Pick today's blocks if present, else next upcoming date with blocks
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

  // Overdue pending blocks before today
  const overdueCount = useMemo(
    () => state.blocks.filter((b) => b.date < today && b.status === 'pendente').length,
    [state.blocks, today],
  );

  // Spaced reviews due today or overdue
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

  // Weekly metrics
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
  const [presetSeconds, setPresetSeconds] = useState(50 * 60);
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const timerDisplay = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
  const timerPct = presetSeconds > 0 ? Math.round(((presetSeconds - secondsLeft) / presetSeconds) * 100) : 0;

  // Quick complete modal state
  const [loggingBlock, setLoggingBlock] = useState<StudyBlock | null>(null);
  const [logMin, setLogMin] = useState('');
  const [logQDone, setLogQDone] = useState('');
  const [logQRight, setLogQRight] = useState('');
  const [logNotes, setLogNotes] = useState('');

  const openLogModal = (block: StudyBlock) => {
    setLoggingBlock(block);
    setLogMin(String(block.actualMinutes ?? block.durationMin));
    setLogQDone(String(block.questionsDone ?? ''));
    setLogQRight(String(block.questionsRight ?? ''));
    setLogNotes(block.notes ?? '');
  };

  const confirmLogBlock = () => {
    if (!loggingBlock) return;
    onSetBlockStatus(loggingBlock.id, 'concluido', {
      actualMinutes: Number(logMin) || loggingBlock.durationMin,
      questionsDone: logQDone ? Number(logQDone) : undefined,
      questionsRight: logQRight ? Number(logQRight) : undefined,
      notes: logNotes.trim() || undefined,
    });
    setLoggingBlock(null);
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
              PROCON-ES 2027 — <span className="text-sky-600 dark:text-sky-400">Direito</span>
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Edital nº 001/2026 • Instituto Avalia • 70 pts Objetiva + 60 pts Discursiva (3 casos, 15–20 linhas)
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

        {/* Critical milestone alerts */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
              isInIsencaoWindow
                ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/40'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Isenção: 18/01–20/01
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
              isInInscricaoWindow
                ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300 ring-1 ring-amber-500/40'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <CalendarClock className="h-3.5 w-3.5" />
            Inscrições: 18/01–18/02 (R$ 100)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Waves className="h-3.5 w-3.5 text-cyan-500" />
            Sáb/Dom: 07h–09h30 (depois praia livre!)
          </span>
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
        {/* Left 2 cols: Guided Blocks */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {activeDate === today ? 'Seu roteiro guiado de hoje' : `Próximo dia programado: ${formatFullBR(activeDate)}`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Cada bloco já indica exatamente qual IA abrir e o prompt pronto para copiar em 1 clique.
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
            const customNotebookUrl = state.customLinks.notebookUrls[block.subjectId];
            const toolUrl =
              block.aiTool === 'gemini-notebook' && customNotebookUrl
                ? customNotebookUrl
                : block.aiTool === 'claude-corretor'
                  ? state.customLinks.claudeCorretorUrl || tool.url
                  : block.aiTool === 'claude-estrategista'
                    ? state.customLinks.claudeEstrategistaUrl || tool.url
                    : tool.url;

            const prompt = buildBlockPrompt(subj.name, block.focusTitle, block.topicHint, block.aiTool, block.kind);
            const driveFolder = subj.driveKey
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
                {/* Header row */}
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
                    {subj.eliminatoria && (
                      <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                        Eliminatória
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

                {/* AI Directive Box */}
                <div className="mt-4 rounded-xl border border-sky-500/25 bg-sky-50/70 p-3.5 dark:border-sky-500/20 dark:bg-sky-950/25">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <span className="text-xs font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
                        Ferramenta ideal agora
                      </span>
                    </div>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tool.badgeClass}`}>
                      {tool.provider} • {tool.shortName}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {tool.stepsTip}
                    {secTool && (
                      <span className="text-slate-500 dark:text-slate-400">
                        {' '}• Apoio opcional: <strong>{secTool.shortName}</strong>.
                      </span>
                    )}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <CopyButton text={prompt} label="Copiar prompt deste bloco" />
                    <a
                      href={toolUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      Abrir {tool.shortName}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={driveFolder.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      Pasta no Drive
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    {block.kind === 'discursiva' && (
                      <button
                        type="button"
                        onClick={() => onNavigate('discursiva')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-500/30 dark:text-amber-300"
                      >
                        Abrir Treinador 15–20 linhas
                      </button>
                    )}
                  </div>
                </div>

                {/* Method Steps */}
                <div className="mt-3 space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Passo a passo do bloco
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

        {/* Right column: Timer + Spaced Reviews + Setup Checklist */}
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
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Pausar' : 'Iniciar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(presetSeconds);
                }}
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
                    setRunning(false);
                    setPresetSeconds(p.seconds);
                    setSecondsLeft(p.seconds);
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
                Nenhuma revisão vencida hoje. Conforme você marca tópicos como estudados na aba <strong>Edital</strong>, as revisões D+1, D+7 e D+30 aparecem aqui automaticamente.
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
                    <button
                      type="button"
                      onClick={() => onMarkReviewDone(r.topicId, r.kind, true)}
                      className="shrink-0 rounded-lg bg-emerald-500/15 px-2 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                    >
                      OK
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Setup Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Setup Inicial</h3>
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
              Abrir links do Drive 5TB & prompts mestres
            </button>
          </div>
        </div>
      </div>

      {/* Log Block Modal */}
      {loggingBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Registrar bloco concluído</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{loggingBlock.focusTitle}</p>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Minutos</label>
                <input
                  type="number"
                  value={logMin}
                  onChange={(e) => setLogMin(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Questões</label>
                <input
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
                  type="number"
                  placeholder="0"
                  value={logQRight}
                  onChange={(e) => setLogQRight(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                Anotação rápida / onde parei (opcional)
              </label>
              <textarea
                rows={2}
                value={logNotes}
                onChange={(e) => setLogNotes(e.target.value)}
                placeholder="Ex.: Parei no art. 25 do CDC. Errei prazo de vício aparente."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLoggingBlock(null)}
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
