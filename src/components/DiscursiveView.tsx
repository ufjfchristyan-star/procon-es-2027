import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FileEdit, Pause, Play, RotateCcw, Save, Trash2 } from 'lucide-react';
import { DRIVE_LINKS } from '../data/driveLinks';
import { DiscursiveAttempt, StudyState } from '../types';
import { formatShortBR, getTodayISO } from '../utils/dates';
import { CopyButton } from './CopyButton';

interface DiscursiveViewProps {
  state: StudyState;
  onAddDiscursive: (attempt: Omit<DiscursiveAttempt, 'id'>) => void;
  onDeleteDiscursive: (id: string) => void;
}

const CASE_TEMAS = [
  'Fato vs Vício do produto e responsabilidade solidária (CDC arts. 12–25)',
  'Práticas abusivas, publicidade enganosa e cobrança indevida (CDC arts. 30–44)',
  'Contratos de adesão, cláusulas abusivas e arrependimento (CDC arts. 46–54)',
  'Comércio eletrônico e obrigação de informação clara (Decreto 7.962/2013)',
  'Superendividamento, crédito responsável e mínimo existencial (Lei 14.181/2021)',
  'Poder de polícia, auto de infração e sanções administrativas (Dec. 2.181/97 + CDC art. 56)',
];

// Roughly estimate handwritten lines (~70 chars per line in standard Brazilian exam sheet)
function estimateLines(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed
    .split(/\r?\n/)
    .reduce((acc, p) => acc + Math.max(1, Math.ceil(p.length / 72)), 0);
}

export function DiscursiveView({ state, onAddDiscursive, onDeleteDiscursive }: DiscursiveViewProps) {
  const [title, setTitle] = useState('');
  const [subjectFocus, setSubjectFocus] = useState(CASE_TEMAS[0]);
  const [casePrompt, setCasePrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [manualLines, setManualLines] = useState<string>('');
  const [scoreTech, setScoreTech] = useState('');
  const [scoreApp, setScoreApp] = useState('');
  const [scoreLang, setScoreLang] = useState('');
  const [feedback, setFeedback] = useState('');

  // 40-min stopwatch per case
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const estimated = useMemo(() => estimateLines(answer), [answer]);
  const effectiveLines = manualLines ? Number(manualLines) || 0 : estimated;
  const lineStatus =
    effectiveLines === 0
      ? 'idle'
      : effectiveLines >= 15 && effectiveLines <= 20
        ? 'ok'
        : effectiveLines < 15
          ? 'short'
          : 'long';

  const generateCasePrompt = `Gere 1 Estudo de Caso INÉDITO no padrão do Instituto Avalia para o cargo de Agente em Defesa do Consumidor (Área Direito) do PROCON-ES sobre: "${subjectFocus}". Exija resposta objetiva de 15 a 20 linhas valendo 20 pontos (12 técnico/legal + 4 aplicação prática + 4 clareza/norma culta). Divida em 3 itens (a, b, c) para eu responder. NÃO mostre a resposta agora — aguarde eu enviar meu texto!`;

  const gradingPrompt = `Corrija minha resposta do Estudo de Caso abaixo como examinador rigoroso do Instituto Avalia (PROCON-ES — Direito). Limite obrigatório: 15 a 20 linhas (informei ${effectiveLines} linhas). Valor total: 20 pontos.

TEMA: ${subjectFocus}
ENUNCIADO: ${casePrompt || '(ver caso anterior desta conversa)'}

MINHA RESPOSTA:
"""
${answer || '(cole sua resposta aqui)'}
"""

Entregue: (1) nota em Conhecimento Técnico/Legal (/12), Aplicação Prática (/4) e Norma Culta/Estrutura (/4); (2) Nota Final /20; (3) os 3 erros mais graves; (4) uma versão modelo ideal com exatamente 18 linhas.`;

  const avgScore = useMemo(() => {
    const scored = state.discursives.filter((d) => typeof d.totalScore === 'number');
    if (scored.length === 0) return null;
    return (scored.reduce((a, b) => a + (b.totalScore ?? 0), 0) / scored.length).toFixed(1);
  }, [state.discursives]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() && !title.trim()) return;
    const t = scoreTech !== '' ? Number(scoreTech) : undefined;
    const a = scoreApp !== '' ? Number(scoreApp) : undefined;
    const l = scoreLang !== '' ? Number(scoreLang) : undefined;
    const total = t !== undefined || a !== undefined || l !== undefined ? (t ?? 0) + (a ?? 0) + (l ?? 0) : undefined;

    onAddDiscursive({
      date: getTodayISO(),
      title: title.trim() || `Caso — ${subjectFocus.slice(0, 38)}`,
      subjectFocus,
      casePrompt: casePrompt.trim(),
      answer: answer.trim(),
      lineCount: effectiveLines,
      durationMin: Math.max(1, Math.round(seconds / 60)),
      scoreTech: t,
      scoreApp: a,
      scoreLang: l,
      totalScore: total,
      feedback: feedback.trim() || undefined,
    });
    setTitle('');
    setCasePrompt('');
    setAnswer('');
    setManualLines('');
    setScoreTech('');
    setScoreApp('');
    setScoreLang('');
    setFeedback('');
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-amber-500/30 bg-white p-4 shadow-sm dark:bg-slate-900 dark:bg-gradient-to-br dark:from-slate-900 dark:to-amber-950/35">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <FileEdit className="h-5 w-5 text-amber-500" />
              Treinador de Discursivas — 3 Estudos de Caso (60 pontos!)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Quase metade da prova (<strong>46,2% da nota</strong>)! Meta obrigatória: <strong>15 a 20 linhas</strong> por caso, máx. 40 min cada.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-center">
              <div className="font-mono text-lg font-extrabold text-amber-700 dark:text-amber-300">
                {avgScore ?? '—'}
              </div>
              <div className="text-[10px] text-slate-600 dark:text-slate-300">média /20</div>
            </div>
            <a
              href={state.customLinks.claudeCorretorUrl || 'https://claude.ai'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
            >
              Abrir Claude Corretor <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid gap-5 lg:grid-cols-3">
        {/* Main editor */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Tema do Estudo de Caso</label>
              <select
                value={subjectFocus}
                onChange={(e) => setSubjectFocus(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                {CASE_TEMAS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Título curto (opcional)</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Simulado #1 — Caso 1 (Vício geladeira)"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <CopyButton text={generateCasePrompt} label="1. Copiar prompt p/ gerar caso inédito" />
            <a
              href={DRIVE_LINKS.folders.discursivas.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
            >
              Pasta Discursivas (Drive) <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Enunciado do caso (cole o que o Claude gerou)
            </label>
            <textarea
              rows={3}
              value={casePrompt}
              onChange={(e) => setCasePrompt(e.target.value)}
              placeholder="Cole aqui o caso prático para manter salvo no seu histórico..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800/70"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-900 dark:text-white">
                Sua resposta (Alvo: 15 a 20 linhas!)
              </label>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                    lineStatus === 'ok'
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : lineStatus === 'short'
                        ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        : lineStatus === 'long'
                          ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                          : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {effectiveLines} linhas{' '}
                  {lineStatus === 'ok'
                    ? '✓ Ideal'
                    : lineStatus === 'short'
                      ? '(curto — faltam)'
                      : lineStatus === 'long'
                        ? '(passou de 20!)'
                        : ''}
                </span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  value={manualLines}
                  onChange={(e) => setManualLines(e.target.value)}
                  placeholder="Papel"
                  title="Se escreveu à mão na folha pautada, digite aqui o nº real de linhas"
                  className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-0.5 text-center font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
            <textarea
              rows={10}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Escreva em tom técnico e direto: (1) responda o ponto jurídico com o artigo exato do CDC/decreto; (2) aplique ao caso concreto; (3) conclua com a providência do PROCON..."
              className="lined-textarea mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
            />
          </div>

          <CopyButton
            text={gradingPrompt}
            label="2. Copiar prompt de CORREÇÃO RIGOROSA (/20) p/ Claude Pro"
            size="md"
            className="w-full"
          />
        </div>

        {/* Right sidebar: stopwatch + score logging */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cronômetro do Caso</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Meta ideal: até 40 min por estudo de caso</p>
            <div className="mt-2 text-center font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
              {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
            </div>
            <div className="mt-3 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-4 py-1.5 text-xs font-bold text-slate-950"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Pausar' : 'Iniciar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSeconds(0);
                }}
                className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">3. Lançar Nota do Claude</h3>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-medium text-slate-500">Técnico /12</label>
                <input
                  type="number"
                  min={0}
                  max={12}
                  step="0.5"
                  value={scoreTech}
                  onChange={(e) => setScoreTech(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500">Aplicação /4</label>
                <input
                  type="number"
                  min={0}
                  max={4}
                  step="0.5"
                  value={scoreApp}
                  onChange={(e) => setScoreApp(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500">Escrita /4</label>
                <input
                  type="number"
                  min={0}
                  max={4}
                  step="0.5"
                  value={scoreLang}
                  onChange={(e) => setScoreLang(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-500">Resumo do feedback / o que melhorar</label>
              <textarea
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Ex.: Esqueci de citar art. 18 §1º do CDC e passei 1 linha."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              <Save className="h-3.5 w-3.5" />
              Salvar no histórico
            </button>
          </div>
        </div>
      </form>

      {/* History */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Histórico de Estudos de Caso ({state.discursives.length})
        </h3>
        {state.discursives.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Nenhum estudo de caso salvo ainda. Faça seu 1º treino na sexta-feira da Semana 1 (ou quando quiser!) para ver sua evolução rumo aos 16+/20.
          </p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {state.discursives.map((d) => (
              <div
                key={d.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500">{formatShortBR(d.date)}</span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{d.title}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] dark:bg-slate-800">
                      {d.lineCount} linhas • {d.durationMin}min
                    </span>
                  </div>
                  {d.feedback && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{d.feedback}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {typeof d.totalScore === 'number' && (
                    <span
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold ${
                        d.totalScore >= 16
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : d.totalScore >= 10
                            ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {d.totalScore}/20
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onDeleteDiscursive(d.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
