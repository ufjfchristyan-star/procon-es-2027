import { ArrowUpRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { SUBJECTS } from '../data/syllabus';
import { StudyBlock } from '../types';
import { loadWorkspace } from '../utils/useBlockWorkspace';
import { useStopwatch } from '../utils/useStopwatch';

interface ActiveSessionBarProps {
  block: StudyBlock;
  onResumeView: () => void;
  onFinishBlock: () => void;
}

function fmtClock(sec: number): string {
  const s = Math.max(0, sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function ActiveSessionBar({ block, onResumeView, onFinishBlock }: ActiveSessionBarProps) {
  const { seconds, running, toggle } = useStopwatch(`procon-es-2027-block-timer-${block.id}`);
  const subj = SUBJECTS[block.subjectId];
  const ws = loadWorkspace(block.id);
  const totalSteps = block.methodSteps.length;
  const doneSteps = ws.doneSteps.length;
  const currentStep = Math.min(totalSteps, doneSteps + 1);
  const remaining = Math.max(0, block.durationMin * 60 - seconds);

  return (
    <div className="sticky top-[61px] z-20 mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-50/95 px-3.5 py-2.5 shadow-sm backdrop-blur dark:bg-emerald-950/90 lg:top-2">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
            running ? 'animate-pulse bg-emerald-500' : 'bg-amber-500'
          }`}
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            <span>{running ? 'EM ESTUDO' : 'PAUSADO'}</span>
            <span>•</span>
            <span>{subj.shortName}</span>
            <span>•</span>
            <span>
              Etapa {currentStep}/{totalSteps}
            </span>
          </div>
          <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
            {block.focusTitle}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-white/80 px-2.5 py-1 font-mono text-xs font-extrabold text-slate-900 dark:bg-slate-900/80 dark:text-emerald-300">
          Restam {fmtClock(remaining)} <span className="font-normal text-slate-500">• {Math.floor(seconds / 60)}m feitos</span>
        </span>
        <button
          type="button"
          onClick={toggle}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? 'Pausar' : 'Retomar'}
        </button>
        <button
          type="button"
          onClick={onResumeView}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 hover:bg-emerald-400"
        >
          Voltar p/ Sala <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onFinishBlock}
          className="inline-flex items-center gap-1 rounded-lg border border-emerald-600/40 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-500/20 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          Concluir
        </button>
      </div>
    </div>
  );
}
