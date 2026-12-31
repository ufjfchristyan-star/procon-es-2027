import { useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  RefreshCw,
} from 'lucide-react';
import { AI_TOOLS, buildBlockPrompt } from '../data/aiGuides';
import { EXAM_INFO } from '../data/driveLinks';
import { SUBJECTS } from '../data/syllabus';
import { BlockStatus, StudyBlock, StudyState } from '../types';
import { weekOfDate } from '../data/schedule';
import { blockToolUrl } from '../utils/exam';
import { formatFullBR, formatMinutes, formatShortBR, getTodayISO, parseISODate } from '../utils/dates';
import { CopyButton } from './CopyButton';

interface CalendarViewProps {
  state: StudyState;
  onSetBlockStatus: (blockId: string, status: BlockStatus) => void;
  onRescheduleBlock: (blockId: string, newDate: string) => void;
  onLogBlock: (blockId: string) => void;
  onStartBlock: (blockId: string) => void;
}

export function CalendarView({ state, onSetBlockStatus, onRescheduleBlock, onLogBlock, onStartBlock }: CalendarViewProps) {
  const [selectedWeek, setSelectedWeek] = useState(() => weekOfDate(getTodayISO()));
  const [mode, setMode] = useState<'semana' | 'mes'>('semana');
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [moveDate, setMoveDate] = useState('');
  const today = getTodayISO();

  const topicMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of state.topics) map.set(t.id, t.title);
    return map;
  }, [state.topics]);

  const weekBlocks = useMemo(
    () =>
      state.blocks
        .filter((b) => b.week === selectedWeek)
        .sort((a, b) => (a.date === b.date ? a.startTime.localeCompare(b.startTime) : a.date.localeCompare(b.date))),
    [state.blocks, selectedWeek],
  );

  const groupedByDate = useMemo(() => {
    const map = new Map<string, StudyBlock[]>();
    for (const b of weekBlocks) {
      const list = map.get(b.date) ?? [];
      list.push(b);
      map.set(b.date, list);
    }
    return Array.from(map.entries());
  }, [weekBlocks]);

  const monthGroups = useMemo(() => {
    const months = [
      { key: '2027-01', label: 'Janeiro 2027' },
      { key: '2027-02', label: 'Fevereiro 2027' },
      { key: '2027-03', label: 'Março 2027 (Prova dia 14!)' },
    ];
    return months.map((m) => {
      const items = state.blocks.filter((b) => b.date.startsWith(m.key));
      const days = new Map<string, StudyBlock[]>();
      for (const b of items) {
        days.set(b.date, [...(days.get(b.date) ?? []), b]);
      }
      return { ...m, days: Array.from(days.entries()).sort((a, b) => a[0].localeCompare(b[0])) };
    });
  }, [state.blocks]);

  const selectedBlock = state.blocks.find((b) => b.id === selectedBlockId) ?? null;

  const weekDone = weekBlocks.filter((b) => b.status === 'concluido').length;
  const weekPhase = weekBlocks[0]?.phase ?? 1;
  const phaseLabels = {
    1: 'Fase 1 — Base & Construção',
    2: 'Fase 2 — Consolidação & Discursiva Intensa',
    3: 'Fase 3 — Reta Final & Simulados',
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <CalendarIcon className="h-5 w-5 text-sky-500" />
            Calendário Próprio — 70 Dias (Sem Google Calendar)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Seg–Sex: 05:15–08:00 e 19:00–20:15 • Sáb–Dom: 07:00–09:30 (depois praia livre!) • Conteúdo fecha em 19/02
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('semana')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              mode === 'semana'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Semana
          </button>
          <button
            type="button"
            onClick={() => setMode('mes')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              mode === 'mes'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Visão Geral (3 meses)
          </button>
        </div>
      </div>

      {mode === 'semana' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              disabled={selectedWeek <= 1}
              onClick={() => setSelectedWeek((w) => Math.max(1, w - 1))}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-35 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>

            <div className="text-center">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Semana {selectedWeek} / 10 — {phaseLabels[weekPhase]}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {weekBlocks[0] ? formatShortBR(weekBlocks[0].date) : ''} a{' '}
                {weekBlocks[weekBlocks.length - 1] ? formatShortBR(weekBlocks[weekBlocks.length - 1].date) : ''} •{' '}
                {weekDone}/{weekBlocks.length} blocos concluídos
              </div>
            </div>

            <button
              type="button"
              disabled={selectedWeek >= 10}
              onClick={() => setSelectedWeek((w) => Math.min(10, w + 1))}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-35 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Próxima
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {groupedByDate.map(([date, blocks]) => {
              const isToday = date === today;
              const isExamDay = date === EXAM_INFO.examDate;
              const isIsencao = date >= EXAM_INFO.isencaoStart && date <= EXAM_INFO.isencaoEnd;
              const isInscricaoStart = date === EXAM_INFO.inscricaoStart;
              const isInscricaoEnd = date === EXAM_INFO.inscricaoEnd;
              const isCartao = date === EXAM_INFO.cartaoInfoDate;
              const dow = parseISODate(date).getDay();
              const isWeekend = dow === 0 || dow === 6;

              return (
                <div
                  key={date}
                  className={`rounded-2xl border p-3.5 ${
                    isExamDay
                      ? 'border-amber-500 bg-amber-500/10'
                      : isToday
                        ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/25'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold capitalize text-slate-900 dark:text-white">
                      {formatFullBR(date)}
                    </span>
                    {isExamDay && (
                      <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                        PROVA!
                      </span>
                    )}
                    {isWeekend && !isExamDay && (
                      <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                        Praia 09h30+
                      </span>
                    )}
                  </div>

                  {(isIsencao || isInscricaoStart || isInscricaoEnd || isCartao) && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {isIsencao && (
                        <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                          Isenção (até 19h dia 20)
                        </span>
                      )}
                      {isInscricaoStart && (
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                          Abre Inscrições
                        </span>
                      )}
                      {isInscricaoEnd && (
                        <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                          Último dia inscrição
                        </span>
                      )}
                      {isCartao && (
                        <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                          Cartão Info (Local)
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-2.5 space-y-2">
                    {blocks.map((b) => {
                      const subj = SUBJECTS[b.subjectId];
                      const tool = AI_TOOLS[b.aiTool];
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            setSelectedBlockId(b.id);
                            setMoveDate(b.date);
                          }}
                          className={`w-full rounded-xl border p-2.5 text-left transition hover:border-sky-500/60 ${
                            b.status === 'concluido'
                              ? 'border-emerald-500/40 bg-emerald-500/10'
                              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                              {b.startTime}–{b.endTime}
                            </span>
                            {b.status === 'concluido' && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            )}
                          </div>
                          <div className="mt-1 flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: subj.hex }} />
                            <span className="text-[11px] font-bold text-slate-900 dark:text-white">
                              {subj.shortName}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600 dark:text-slate-300">
                            {b.focusTitle}
                          </p>
                          <div className="mt-1.5 text-[10px] font-medium text-sky-700 dark:text-sky-400">
                            {b.aiTool === 'nenhuma' ? 'Checklist / Descanso' : `IA: ${tool.shortName}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="space-y-5">
          {monthGroups.map((m) => (
            <div
              key={m.key}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">{m.label}</h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7">
                {m.days.map(([date, blocks]) => {
                  const allDone = blocks.every((b) => b.status === 'concluido');
                  const someDone = blocks.some((b) => b.status === 'concluido');
                  const isExam = date === EXAM_INFO.examDate;
                  return (
                    <button
                      key={date}
                      type="button"
                      onClick={() => {
                        setSelectedWeek(blocks[0].week);
                        setMode('semana');
                      }}
                      className={`rounded-xl border p-2 text-left transition hover:border-sky-500 ${
                        isExam
                          ? 'border-amber-500 bg-amber-500/20'
                          : allDone
                            ? 'border-emerald-500/50 bg-emerald-500/10'
                            : someDone
                              ? 'border-sky-500/40 bg-sky-500/10'
                              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          {formatShortBR(date)}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">S{blocks[0].week}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {blocks.map((b) => (
                          <span
                            key={b.id}
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: SUBJECTS[b.subjectId].hex }}
                            title={`${b.startTime} ${SUBJECTS[b.subjectId].shortName}: ${b.focusTitle}`}
                          />
                        ))}
                      </div>
                      <div className="mt-1 truncate text-[10px] text-slate-600 dark:text-slate-400">
                        {isExam ? 'DIA DA PROVA' : `${formatMinutes(blocks.reduce((s, x) => s + x.durationMin, 0))}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selected block detail modal */}
      {selectedBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className="inline-block rounded-md px-2 py-0.5 text-[11px] font-bold text-white"
                  style={{ backgroundColor: SUBJECTS[selectedBlock.subjectId].hex }}
                >
                  {SUBJECTS[selectedBlock.subjectId].name}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                  {selectedBlock.focusTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatFullBR(selectedBlock.date)} • {selectedBlock.startTime}–{selectedBlock.endTime} •{' '}
                  {selectedBlock.topicHint}
                </p>
              </div>
            </div>

            {selectedBlock.topicIds && selectedBlock.topicIds.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedBlock.topicIds.map((tid) => (
                  <span
                    key={tid}
                    title={topicMap.get(tid) ?? tid}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <strong className="font-mono text-sky-600 dark:text-sky-400">{tid}</strong>{' '}
                    {topicMap.get(tid)?.slice(0, 38) ?? ''}
                  </span>
                ))}
              </div>
            )}

            {selectedBlock.aiTool === 'nenhuma' ? (
              <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-50/70 p-3 dark:bg-emerald-950/25">
                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  Logística / Descanso Estratégico — Sem IA
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {selectedBlock.methodSteps.map((st, idx) => (
                    <li key={idx}>• {st}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-sky-500/25 bg-sky-50/70 p-3 dark:bg-sky-950/25">
                <div className="text-xs font-bold text-sky-800 dark:text-sky-300">
                  IA recomendada: {AI_TOOLS[selectedBlock.aiTool].name}
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  {AI_TOOLS[selectedBlock.aiTool].stepsTip}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <CopyButton
                    text={buildBlockPrompt(
                      SUBJECTS[selectedBlock.subjectId].name,
                      selectedBlock,
                      state.settings.wordsPerLine,
                    )}
                  />
                  {blockToolUrl(selectedBlock, state.customLinks) && (
                    <a
                      href={blockToolUrl(selectedBlock, state.customLinks)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      Abrir ferramenta <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-end gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="flex-1">
                <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Reagendar este bloco para outra data
                </label>
                <input
                  aria-label="Reagendar este bloco para outra data"
                  type="date"
                  value={moveDate}
                  min={EXAM_INFO.startDate}
                  max={EXAM_INFO.examDate}
                  onChange={(e) => setMoveDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <button
                type="button"
                disabled={!(moveDate >= EXAM_INFO.startDate && moveDate <= EXAM_INFO.examDate)}
                onClick={() => {
                  if (moveDate) {
                    onRescheduleBlock(selectedBlock.id, moveDate);
                    setSelectedBlockId(null);
                  }
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-700 disabled:opacity-35 dark:text-sky-300"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Mover
              </button>
            </div>

            <div className="mt-4 flex flex-wrap justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onStartBlock(selectedBlock.id);
                    setSelectedBlockId(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
                >
                  <Play className="h-3.5 w-3.5" />
                  Abrir Sala de Estudo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    // Concluir passa pelo registro: é ele que lança acertos e agenda as revisões
                    if (selectedBlock.status === 'concluido') onSetBlockStatus(selectedBlock.id, 'pendente');
                    else onLogBlock(selectedBlock.id);
                    setSelectedBlockId(null);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                    selectedBlock.status === 'concluido'
                      ? 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
                      : 'bg-emerald-500 text-slate-950'
                  }`}
                >
                  {selectedBlock.status === 'concluido' ? 'Marcar como pendente' : 'Marcar concluído'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlockId(null)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
