import { useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { EXERCISE_RULES_BLOCK, SOURCE_RULES_BLOCK } from '../data/aiGuides';
import { SUBJECT_ORDER, SUBJECTS } from '../data/syllabus';
import { ErrorEntry, ErrorType, StudyState, SubjectId } from '../types';
import { formatMinutes, formatShortBR, getTodayISO } from '../utils/dates';
import { examVerdict, isMixedExam } from '../utils/exam';
import { useDraft } from '../utils/useDraft';
import { CopyButton } from './CopyButton';

interface ErrorsViewProps {
  state: StudyState;
  onAddError: (entry: Omit<ErrorEntry, 'id' | 'reviewed'>) => void;
  onToggleReviewed: (id: string) => void;
  onDeleteError: (id: string) => void;
}

const ERROR_TYPE_LABELS: Record<ErrorType, string> = {
  lei_seca: 'Lei seca / prazo',
  pegadinha: 'Pegadinha da banca',
  falta_base: 'Falta de base',
  desatencao: 'Desatenção',
  tempo: 'Tempo / pressa',
};

export function ErrorsView({ state, onAddError, onToggleReviewed, onDeleteError }: ErrorsViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>('consumidor');
  const [topic, setTopic] = useDraft<string>('erro-topic', '');
  const [errorType, setErrorType] = useState<ErrorType>('pegadinha');
  const [mistake, setMistake] = useDraft<string>('erro-mistake', '');
  const [correction, setCorrection] = useDraft<string>('erro-correction', '');
  const [mnemonic, setMnemonic] = useDraft<string>('erro-mnemonic', '');
  const [filterSubj, setFilterSubj] = useState<SubjectId | 'all'>('all');

  const statsBySubject = useMemo(() => {
    return SUBJECT_ORDER.filter((id) => id !== 'discursiva').map((id) => {
      const sTopics = state.topics.filter((t) => t.subjectId === id);
      const qDoneTopics = sTopics.reduce((a, t) => a + t.questionsDone, 0);
      const qRightTopics = sTopics.reduce((a, t) => a + t.questionsRight, 0);
      // Bloco misto entra pelo placar de cada disciplina, nunca inteiro na matéria do bloco
      const doneBlocks = state.blocks.filter((b) => b.status === 'concluido');
      const sBlocks = doneBlocks.filter((b) => b.subjectId === id && !isMixedExam(b));
      const mixedScores = doneBlocks.filter(isMixedExam).map((b) => b.bySubject?.[id]);
      const qDoneBlocks =
        sBlocks.reduce((a, b) => a + (b.questionsDone ?? 0), 0) + mixedScores.reduce((a, s) => a + (s?.done ?? 0), 0);
      const qRightBlocks =
        sBlocks.reduce((a, b) => a + (b.questionsRight ?? 0), 0) + mixedScores.reduce((a, s) => a + (s?.right ?? 0), 0);
      const totalDone = Math.max(qDoneTopics, qDoneBlocks);
      const totalRight = qDoneTopics >= qDoneBlocks ? qRightTopics : qRightBlocks;
      const pct = totalDone > 0 ? Math.round((totalRight / totalDone) * 100) : null;
      const minutes = sBlocks.reduce((a, b) => a + (b.actualMinutes ?? b.durationMin), 0);
      return { meta: SUBJECTS[id], totalDone, totalRight, pct, minutes };
    });
  }, [state.topics, state.blocks]);

  const mixedExams = useMemo(
    () =>
      state.blocks
        .filter((b) => b.status === 'concluido' && isMixedExam(b))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [state.blocks],
  );

  const totalMinutes = useMemo(
    () =>
      state.blocks
        .filter((b) => b.status === 'concluido')
        .reduce((a, b) => a + (b.actualMinutes ?? b.durationMin), 0),
    [state.blocks],
  );

  const filteredErrors = useMemo(
    () => state.errors.filter((e) => filterSubj === 'all' || e.subjectId === filterSubj),
    [state.errors, filterSubj],
  );

  const quizFromErrorsPrompt = useMemo(() => {
    const sample = filteredErrors.slice(0, 12);
    if (sample.length === 0) {
      return 'Adicione erros no Caderno de Erros para gerar automaticamente um quiz cirúrgico com seus pontos fracos.';
    }
    const list = sample
      .map((e, i) => `${i + 1}. [${SUBJECTS[e.subjectId].shortName} — ${e.topic}] Erro: ${e.mistake} | Regra correta: ${e.correction}`)
      .join('\n');
    const hasLaw = sample.some((e) => !['rlm', 'portugues', 'informatica'].includes(e.subjectId));
    const hasExercise = sample.some((e) => ['rlm', 'portugues', 'informatica'].includes(e.subjectId));
    const rules = [
      hasLaw && `${hasExercise ? 'Para as questões de Direito e Ética:\n' : ''}${SOURCE_RULES_BLOCK}`,
      hasExercise && `${hasLaw ? 'Para Português, Raciocínio Lógico e Informática:\n' : ''}${EXERCISE_RULES_BLOCK}`,
    ]
      .filter(Boolean)
      .join('\n\n');
    return `Crie um quiz de 10 questões objetivas (A–E) para o PROCON-ES (cargo 404 — Direito) atacando os erros que já cometi, listados abaixo. A "regra correta" é anotação minha: confira antes de usar e avise se estiver errada. Não mostre o gabarito antes de eu responder.\n\n${list}\n\n${rules}`;
  }, [filteredErrors]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mistake.trim() || !correction.trim()) return;
    onAddError({
      date: getTodayISO(),
      subjectId,
      topic: topic.trim() || 'Geral',
      errorType,
      mistake: mistake.trim(),
      correction: correction.trim(),
      mnemonic: mnemonic.trim() || undefined,
    });
    setTopic('');
    setMistake('');
    setCorrection('');
    setMnemonic('');
  };

  return (
    <div className="space-y-5">
      {/* Metrics overview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <BarChart3 className="h-5 w-5 text-sky-500" />
            Métricas & Evolução
          </h2>
          <span className="rounded-lg bg-sky-500/15 px-3 py-1 font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
            Total estudado: {formatMinutes(totalMinutes)} / ~250h
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {statsBySubject.map(({ meta, totalDone, totalRight, pct, minutes }) => (
            <div
              key={meta.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: meta.hex }} />
                  {meta.shortName}
                </span>
                {meta.zeroElimina && (
                  <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-rose-700 dark:text-rose-300">
                    Não zerar
                  </span>
                )}
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span
                  className={`font-mono text-xl font-extrabold ${
                    pct === null
                      ? 'text-slate-400'
                      : pct >= 75
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : pct >= 55
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {pct === null ? '—' : `${pct}%`}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {totalRight}/{totalDone}q • {formatMinutes(minutes)}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct ?? 0}%`, backgroundColor: meta.hex }}
                />
              </div>
            </div>
          ))}
        </div>

        {mixedExams.length > 0 && (
          <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Simulados e baterias mistas</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              O tempo destes blocos entra só no total estudado. Os acertos vão para cada matéria.
            </p>
            <ul className="mt-2 space-y-1.5">
              {mixedExams.map((b) => {
                const verdict = examVerdict(b);
                return (
                  <li key={b.id} className="flex flex-wrap items-baseline gap-x-2 text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-mono">{formatShortBR(b.date)}</span>
                    <span className="font-semibold">{b.focusTitle}</span>
                    {b.questionsDone ? <span>{b.questionsRight ?? 0}/{b.questionsDone}</span> : null}
                    {verdict ? (
                      <span className={verdict.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                        {verdict.text}
                      </span>
                    ) : (
                      !b.bySubject && <span className="text-slate-500">sem resultado por disciplina</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Add Error Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Caderno de Erros Inteligente
          </h3>
          <CopyButton text={quizFromErrorsPrompt} label="Gerar quiz dos meus erros (IA)" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Não copie teoria inteira! Anote apenas <strong>onde você caiu</strong>, a <strong>regra correta</strong> e um mnemônico curto.
        </p>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <select
            aria-label="Matéria do erro"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value as SubjectId)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {SUBJECT_ORDER.map((id) => (
              <option key={id} value={id}>
                {SUBJECTS[id].shortName}
              </option>
            ))}
          </select>
          <input
            aria-label="Tópico"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Tópico (ex.: Decadência art. 26)"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <select
            aria-label="Tipo de erro"
            value={errorType}
            onChange={(e) => setErrorType(e.target.value as ErrorType)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {(Object.keys(ERROR_TYPE_LABELS) as ErrorType[]).map((k) => (
              <option key={k} value={k}>
                {ERROR_TYPE_LABELS[k]}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <textarea
            rows={2}
            aria-label="O que errei"
            value={mistake}
            onChange={(e) => setMistake(e.target.value)}
            placeholder="O que eu errei / confundi? (Ex.: Achei que o prazo de vício aparente durável era 30 dias.)"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <textarea
            rows={2}
            aria-label="Regra correta"
            value={correction}
            onChange={(e) => setCorrection(e.target.value)}
            placeholder="Regra correta (Ex.: CDC art. 26: 30 dias NÃO durável, 90 dias DURÁVEL.)"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            aria-label="Mnemônico (opcional)"
            value={mnemonic}
            onChange={(e) => setMnemonic(e.target.value)}
            placeholder="Mnemônico / gatilho mental (opcional)"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Registrar erro
          </button>
        </div>
      </form>

      {/* Error list */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Erros registrados ({filteredErrors.length})
          </h3>
          <select
            aria-label="Filtrar erros por matéria"
            value={filterSubj}
            onChange={(e) => setFilterSubj(e.target.value as SubjectId | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">Todas as matérias</option>
            {SUBJECT_ORDER.map((id) => (
              <option key={id} value={id}>
                {SUBJECTS[id].shortName}
              </option>
            ))}
          </select>
        </div>

        {filteredErrors.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Nenhum erro registrado neste filtro ainda. Esse caderno é o ouro da sua revisão nas Semanas 8–10!
          </p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {filteredErrors.map((e) => (
              <div
                key={e.id}
                className={`rounded-xl border p-3 ${
                  e.reviewed
                    ? 'border-emerald-500/30 bg-emerald-500/5 opacity-80'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: SUBJECTS[e.subjectId].hex }}
                    >
                      {SUBJECTS[e.subjectId].shortName}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{e.topic}</span>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                      {ERROR_TYPE_LABELS[e.errorType]}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{formatShortBR(e.date)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleReviewed(e.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold ${
                        e.reviewed
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {e.reviewed ? 'Revisado' : 'Marcar revisado'}
                    </button>
                    <button
                      type="button"
                      aria-label="Excluir erro"
                      onClick={() => window.confirm('Excluir este erro do caderno?') && onDeleteError(e.id)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-rose-500/15 hover:text-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 grid gap-2 text-xs sm:grid-cols-2">
                  <div>
                    <span className="font-bold text-rose-600 dark:text-rose-400">Erro: </span>
                    <span className="text-slate-700 dark:text-slate-300">{e.mistake}</span>
                  </div>
                  <div>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Certo: </span>
                    <span className="text-slate-700 dark:text-slate-300">{e.correction}</span>
                  </div>
                </div>
                {e.mnemonic && (
                  <div className="mt-1.5 rounded bg-amber-500/10 px-2 py-1 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                    Gatilho: {e.mnemonic}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
