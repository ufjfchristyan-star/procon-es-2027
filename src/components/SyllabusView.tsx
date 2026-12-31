import { useMemo, useState } from 'react';
import { BookOpenCheck, Plus, Star, Trash2, Upload } from 'lucide-react';
import { SUBJECT_ORDER, SUBJECTS } from '../data/syllabus';
import { StudyState, SubjectId, Topic, TopicStatus } from '../types';
import { formatShortBR } from '../utils/dates';

interface SyllabusViewProps {
  state: StudyState;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
  onUpdateTopic: (topicId: string, patch: Partial<Topic>) => void;
  onMarkReviewDone: (topicId: string, kind: 'd1' | 'd7' | 'd30', done: boolean) => void;
  onAddTopic: (subjectId: SubjectId, title: string, highYield: boolean, defaultLaw?: string) => void;
  onImportBulk: (subjectId: SubjectId, rawText: string) => number;
  onDeleteTopic: (topicId: string) => void;
}

const STATUS_LABELS: Record<TopicStatus, string> = {
  nao_iniciado: 'Não iniciado',
  teoria: 'Teoria / Lei',
  questoes: 'Questões',
  dominado: 'Dominado',
};

const STATUS_STYLES: Record<TopicStatus, string> = {
  nao_iniciado: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  teoria: 'bg-sky-500/20 text-sky-800 dark:text-sky-300',
  questoes: 'bg-amber-500/20 text-amber-800 dark:text-amber-300',
  dominado: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300',
};

export function SyllabusView({
  state,
  onSetStatus,
  onUpdateTopic,
  onMarkReviewDone,
  onAddTopic,
  onImportBulk,
  onDeleteTopic,
}: SyllabusViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('consumidor');
  const [onlyHighYield, setOnlyHighYield] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLaw, setNewLaw] = useState('');
  const [newHighYield, setNewHighYield] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState('');

  const filtered = useMemo(() => {
    return state.topics.filter((t) => {
      if (selectedSubject !== 'all' && t.subjectId !== selectedSubject) return false;
      if (onlyHighYield && !t.highYield) return false;
      return true;
    });
  }, [state.topics, selectedSubject, onlyHighYield]);

  const totalTopics = state.topics.length;
  const startedTopics = state.topics.filter((t) => t.status !== 'nao_iniciado').length;
  const masteredTopics = state.topics.filter((t) => t.status === 'dominado').length;

  const targetSubjectForAdd: SubjectId = selectedSubject === 'all' ? 'consumidor' : selectedSubject;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <BookOpenCheck className="h-5 w-5 text-emerald-500" />
              Edital Verticalizado — PROCON-ES (Direito)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Corte global: <strong>35/70</strong> (não zerar Port./Cons.) • Barreira Discursiva: <strong>top 462 AC</strong> • Ao iniciar um tópico, <strong>D+1, D+7 e D+30</strong> são agendadas.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {masteredTopics}/{totalTopics} dominados
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {startedTopics} iniciados ({Math.round((startedTopics / Math.max(1, totalTopics)) * 100)}%)
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowImport((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Upload className="h-3.5 w-3.5" />
              Importar do Anexo II
            </button>
          </div>
        </div>

        {/* Subject filter chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSubject('all')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              selectedSubject === 'all'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Todas ({state.topics.length})
          </button>
          {SUBJECT_ORDER.map((id) => {
            const s = SUBJECTS[id];
            const count = state.topics.filter((t) => t.subjectId === id).length;
            const done = state.topics.filter((t) => t.subjectId === id && t.status === 'dominado').length;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedSubject(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  selectedSubject === id
                    ? 'text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
                style={selectedSubject === id ? { backgroundColor: s.hex } : undefined}
              >
                {s.shortName}
                <span className="opacity-75">
                  {done}/{count}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setOnlyHighYield((v) => !v)}
            className={`ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              onlyHighYield
                ? 'bg-amber-500/20 text-amber-800 ring-1 ring-amber-500/40 dark:text-amber-300'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            Só Pareto 80/20
          </button>
        </div>

        {/* Bulk import */}
        {showImport && (
          <div className="mt-4 rounded-xl border border-sky-500/30 bg-sky-50/60 p-3.5 dark:bg-sky-950/25">
            <div className="text-xs font-bold text-sky-800 dark:text-sky-300">
              Colar subitens oficiais do PDF Anexo II (1 tópico por linha) → adicionados em{' '}
              <span className="underline">{SUBJECTS[targetSubjectForAdd].shortName}</span>
            </div>
            <textarea
              rows={4}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={'Cole aqui os itens do Anexo II, um por linha.\nEx.: Direitos básicos do consumidor\nDecreto nº 7.962/2013'}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            />
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-xs text-emerald-700 dark:text-emerald-300">{importFeedback}</span>
              <button
                type="button"
                onClick={() => {
                  const n = onImportBulk(targetSubjectForAdd, importText);
                  setImportFeedback(n > 0 ? `${n} tópico(s) importado(s)!` : 'Cole ao menos 1 linha válida.');
                  if (n > 0) setImportText('');
                }}
                className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
              >
                Importar agora
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Topic list */}
      <div className="space-y-2.5">
        {filtered.map((t) => {
          const subj = SUBJECTS[t.subjectId];
          const acc = t.questionsDone > 0 ? Math.round((t.questionsRight / t.questionsDone) * 100) : null;
          return (
            <div
              key={t.id}
              className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: subj.hex }}
                    />
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {subj.shortName}
                    </span>
                    {t.highYield && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                        <Star className="h-2.5 w-2.5 fill-current" />
                        ALTO PESO
                      </span>
                    )}
                    {t.defaultLaw && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {t.defaultLaw}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{t.title}</p>

                  {/* Spaced review chips */}
                  {(t.reviews.d1 || t.reviews.d7 || t.reviews.d30) && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(['d1', 'd7', 'd30'] as const).map((k) => {
                        const rev = t.reviews[k];
                        if (!rev) return null;
                        return (
                          <button
                            key={k}
                            type="button"
                            onClick={() => onMarkReviewDone(t.id, k, !rev.done)}
                            className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                              rev.done
                                ? 'bg-emerald-500/20 text-emerald-700 line-through dark:text-emerald-300'
                                : 'bg-slate-100 text-slate-700 hover:bg-amber-500/20 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {k.toUpperCase()} ({formatShortBR(rev.due)}) {rev.done ? '✓' : ''}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Questions mini counters */}
                  <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Q:</span>
                    <input
                      type="number"
                      min={0}
                      value={t.questionsRight}
                      onChange={(e) =>
                        onUpdateTopic(t.id, { questionsRight: Math.max(0, Number(e.target.value) || 0) })
                      }
                      title="Acertos"
                      aria-label={`Acertos em ${t.title}`}
                      className="w-10 rounded bg-white px-1 text-center font-mono text-xs dark:bg-slate-900"
                    />
                    <span>/</span>
                    <input
                      type="number"
                      min={0}
                      value={t.questionsDone}
                      onChange={(e) =>
                        onUpdateTopic(t.id, { questionsDone: Math.max(0, Number(e.target.value) || 0) })
                      }
                      title="Total feitas"
                      aria-label={`Questões feitas em ${t.title}`}
                      className="w-10 rounded bg-white px-1 text-center font-mono text-xs dark:bg-slate-900"
                    />
                    {acc !== null && (
                      <span
                        className={`ml-1 font-mono font-bold ${
                          acc >= 75
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : acc >= 55
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {acc}%
                      </span>
                    )}
                  </div>

                  {/* Status selector */}
                  <select
                    aria-label={`Situação de ${t.title}`}
                    value={t.status}
                    onChange={(e) => onSetStatus(t.id, e.target.value as TopicStatus)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none ${STATUS_STYLES[t.status]}`}
                  >
                    {(Object.keys(STATUS_LABELS) as TopicStatus[]).map((st) => (
                      <option key={st} value={st} className="bg-slate-900 text-white">
                        {STATUS_LABELS[st]}
                      </option>
                    ))}
                  </select>

                  {t.custom && (
                    <button
                      type="button"
                      onClick={() => window.confirm('Remover este tópico?') && onDeleteTopic(t.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-500"
                      title="Remover tópico personalizado"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add single topic */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!newTitle.trim()) return;
          onAddTopic(targetSubjectForAdd, newTitle, newHighYield, newLaw);
          setNewTitle('');
          setNewLaw('');
          setNewHighYield(false);
        }}
        className="flex flex-col gap-2 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/60 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Adicionar novo tópico em {SUBJECTS[targetSubjectForAdd].shortName}
          </label>
          <input
            aria-label={`Adicionar novo tópico em ${SUBJECTS[targetSubjectForAdd].shortName}`}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Ex.: Lei estadual específica do Anexo II"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <div className="sm:w-44">
          <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Lei / Ref.</label>
          <input
            aria-label="Lei / Ref."
            value={newLaw}
            onChange={(e) => setNewLaw(e.target.value)}
            placeholder="Ex.: CDC art. 55"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 sm:pb-2">
          <input
            type="checkbox"
            checked={newHighYield}
            onChange={(e) => setNewHighYield(e.target.checked)}
            className="rounded accent-amber-500"
          />
          Alto peso
        </label>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
        >
          <Plus className="h-3.5 w-3.5" />
          Adicionar
        </button>
      </form>
    </div>
  );
}
