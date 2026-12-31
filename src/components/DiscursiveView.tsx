import { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, FileEdit, Pause, Play, RotateCcw, Save, Trash2 } from 'lucide-react';
import { SOURCE_RULES_BLOCK } from '../data/aiGuides';
import { DRIVE_LINKS } from '../data/driveLinks';
import { DiscursiveAttempt, StudyState } from '../types';
import { formatShortBR, getTodayISO } from '../utils/dates';
import { useDraft } from '../utils/useDraft';
import { useStopwatch } from '../utils/useStopwatch';
import { isValidLink } from '../utils/exam';
import { CopyButton } from './CopyButton';

interface DiscursiveViewProps {
  state: StudyState;
  onAddDiscursive: (attempt: Omit<DiscursiveAttempt, 'id'>) => void;
  onDeleteDiscursive: (id: string) => void;
  onUpdateSettings: (patch: Partial<StudyState['settings']>) => void;
}

const CASE_TEMAS = [
  '[Consumidor] Fato vs Vício do produto e responsabilidade solidária (CDC arts. 12–25)',
  '[Consumidor] Práticas abusivas, publicidade enganosa e cobrança indevida (CDC arts. 30–44)',
  '[Consumidor] Contratos de adesão, cláusulas abusivas, arrependimento e Dec. 7.962/13',
  '[Consumidor] Superendividamento, crédito responsável e mínimo existencial (Lei 14.181/21 + Dec. 11.150)',
  '[Consumidor] Poder de polícia, auto de infração e sanções (Dec. 2.181/97 + CDC art. 56–57)',
  '[Dir. Público] Ato administrativo, anulação/revogação/convalidação e poder de polícia',
  '[Dir. Público] Serviços públicos, concessão/permissão e direitos dos usuários (Leis 8.987/95 e 13.460/17)',
  '[Dir. Público] Licitações/contratos (Lei 14.133/21) e responsabilidade civil do Estado (CF art. 37 §6º)',
  '[Dir. Privado] LINDB (arts. 20–30), contratos, mora/juros (Lei 14.905/24) e resp. civil',
  '[Dir. Privado] Empresarial, desconsideração (art. 50 CC vs 28 CDC), títulos e contratos bancários',
];

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function DiscursiveView({
  state,
  onAddDiscursive,
  onDeleteDiscursive,
  onUpdateSettings,
}: DiscursiveViewProps) {
  const [title, setTitle] = useDraft<string>('disc-title', '');
  const [subjectFocus, setSubjectFocus] = useDraft<string>('disc-tema', CASE_TEMAS[0]);
  const [casePrompt, setCasePrompt] = useDraft<string>('disc-casePrompt', '');
  const [answer, setAnswer] = useDraft<string>('disc-answer', '');
  const [manualLines, setManualLines] = useDraft<string>('disc-linhas', '');
  const [handwritten, setHandwritten] = useDraft<boolean>('disc-a-mao', false);
  const [wplDraft, setWplDraft] = useState<string | null>(null);
  const [scoreTech, setScoreTech] = useDraft<string>('disc-scoreTech', '');
  const [scoreArg, setScoreArg] = useDraft<string>('disc-scoreArg', '');
  const [scoreLang, setScoreLang] = useDraft<string>('disc-scoreLang', '');
  const [feedback, setFeedback] = useDraft<string>('disc-feedback', '');

  // 35-min stopwatch per case (3 × 35 = 105 min within 5h exam)
  const { seconds, running, toggle: toggleTimer, reset: resetTimer } = useStopwatch('procon-es-2027-timer-discursiva');

  const wordsPerLine = state.settings.wordsPerLine || 9;
  const wordCount = useMemo(() => countWords(answer), [answer]);
  const estimated = useMemo(() => (wordCount === 0 ? 0 : Math.ceil(wordCount / wordsPerLine)), [wordCount, wordsPerLine]);
  const effectiveLines = manualLines ? Number(manualLines) || 0 : estimated;
  const maxModelWords = wordsPerLine * 18;

  const lineStatus =
    effectiveLines === 0
      ? 'idle'
      : effectiveLines >= 15 && effectiveLines <= 20
        ? 'ok'
        : effectiveLines < 15
          ? 'short'
          : 'long';

  // Cascade rule from Tabela 14.2:
  // If scoreTech === 0 -> scoreArg = 0; if both 0 -> scoreLang = 0.
  const techVal = scoreTech !== '' ? Number(scoreTech) : undefined;
  const techIsZero = techVal === 0;
  const effectiveArgVal = techIsZero ? 0 : scoreArg !== '' ? Number(scoreArg) : undefined;
  const bothZero = techIsZero && (effectiveArgVal === 0 || effectiveArgVal === undefined);
  const effectiveLangVal = bothZero ? 0 : scoreLang !== '' ? Number(scoreLang) : undefined;

  const generateCasePrompt = `Gere 1 Estudo de Caso INÉDITO no padrão do Edital 001/2026 (PROCON-ES — Direito) sobre: "${subjectFocus}".
Exija resposta manuscrita de 15 a 20 linhas valendo 20 pontos na proporção da Tabela 14.2 (10 técnico-científico + 5 argumentação/senso crítico + 5 língua portuguesa). Divida em itens objetivos (a, b, c).
NÃO mostre a resposta agora — aguarde eu enviar meu texto!

${SOURCE_RULES_BLOCK}`;

  const gradingPrompt = `Você corrige Estudos de Caso do cargo 404 — Agente em Defesa do Consumidor — Direito, PROCON-ES, Edital 001/2026.
Nota por caso (20), na proporção da Tabela 14.2 (30/15/15 em 60):
- Conhecimento técnico-científico: 0 a 10.
- Clareza na argumentação e senso crítico: 0 a 5. Se o técnico for 0, este é 0.
- Língua Portuguesa (ortografia, pontuação, regência, concordância, parágrafos, margens e legibilidade): 0 a 5. Se os dois anteriores forem 0, este é 0.

Verifique primeiro as causas de nota zero do item 14.7 (fuga ao tema, tipologia errada, desestruturação acentuada, lápis/outra cor, ilegível, identificação).
A resposta deve ter de 15 a 20 linhas manuscritas (fora desses limites há perda de pontos — 14.7.1; texto fora do espaço da resposta é desconsiderado — 14.5).
${
  manualLines
    ? `Linhas reais, contadas no papel: ${effectiveLines}. Não estime.`
    : `Linhas ESTIMADAS pelo painel: ${effectiveLines} (${wordCount} palavras ÷ ${wordsPerLine} por linha). Não contei no papel; trate como aproximação.`
}
Confira cada artigo citado nas leis anexadas. Artigo que não puder conferir: marque "NÃO CONFERIDO".

TEMA: ${subjectFocus}
ENUNCIADO: ${casePrompt || '(ver caso anterior desta conversa)'}

MINHA RESPOSTA:
"""
${answer || '(cole sua resposta aqui)'}
"""

Entregue: (1) nota por critério com o trecho que a justifica + Nota Final (/20); (2) os 3 erros mais graves; (3) erros de português, um a um; (4) pontos que um espelho provavelmente exigiria e que omiti; (5) versão modelo com no máximo ${maxModelWords} palavras (${wordsPerLine} palavras/linha × 18). Não infle a nota. A nota é uma simulação, não a da banca.`;

  const avgScore = useMemo(() => {
    const scored = state.discursives.filter((d) => typeof d.totalScore === 'number');
    if (scored.length === 0) return null;
    return (scored.reduce((a, b) => a + (b.totalScore ?? 0), 0) / scored.length).toFixed(1);
  }, [state.discursives]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() && !title.trim()) return;
    const t = techVal;
    const a = effectiveArgVal;
    const l = effectiveLangVal;
    const total = t !== undefined || a !== undefined || l !== undefined ? (t ?? 0) + (a ?? 0) + (l ?? 0) : undefined;

    onAddDiscursive({
      date: getTodayISO(),
      title: title.trim() || `Caso — ${subjectFocus.slice(0, 42)}`,
      subjectFocus,
      casePrompt: casePrompt.trim(),
      answer: answer.trim(),
      lineCount: effectiveLines,
      wordCount,
      handwritten,
      durationMin: Math.max(1, Math.round(seconds / 60)),
      scoreTech: t,
      scoreArg: a,
      scoreLang: l,
      totalScore: total,
      feedback: feedback.trim() || undefined,
    });
    setTitle('');
    setCasePrompt('');
    setAnswer('');
    setManualLines('');
    setHandwritten(false);
    setScoreTech('');
    setScoreArg('');
    setScoreLang('');
    setFeedback('');
    resetTimer();
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-amber-500/30 bg-white p-4 shadow-sm dark:bg-slate-900 dark:bg-gradient-to-br dark:from-slate-900 dark:to-amber-950/35">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <FileEdit className="h-5 w-5 text-amber-500" />
              Treinador de Discursivas — 3 Estudos de Caso (60 pts)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Tabela 14.2 proporcional: <strong>10 Técnico / 5 Argumentação / 5 Português</strong> • Mínimo: <strong>30/60 no total</strong> • <strong>15–20 linhas à mão</strong> (35 min/caso).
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
              href={isValidLink(state.customLinks.claudeCorretorUrl) ? state.customLinks.claudeCorretorUrl : 'https://claude.ai'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
            >
              Abrir Claude Corretor <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Warning banner: Item 14.7 */}
      <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-900 dark:bg-rose-950/25 dark:text-rose-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
        <div>
          <strong>Causas de Nota Zero / Eliminação (Item 14.7):</strong> fuga ao tema, tipologia errada, desestruturação acentuada, lápis ou tinta diferente de azul/preta, letra ilegível, identificação do candidato. <strong>Efeito cascata:</strong> zero no técnico zera argumentação; zero em ambos zera português.
        </div>
      </div>

      <form onSubmit={handleSave} className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Tema (Consumidor, Dir. Público ou Dir. Privado)
              </label>
              <select
                aria-label="Tema (Consumidor, Dir. Público ou Dir. Privado)"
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
                aria-label="Título curto (opcional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Simulado #2 — Caso 2 (Licitação)"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CopyButton text={generateCasePrompt} label="1. Copiar prompt p/ gerar caso inédito" />
            <a
              href={DRIVE_LINKS.folders.discursivas.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
            >
              Pasta Discursivas (Drive) <ExternalLink className="h-3 w-3" />
            </a>
            <div className="ml-auto flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
              <span>Palavras/linha à mão:</span>
              <input
                type="number"
                min={5}
                max={16}
                aria-label="Palavras por linha à mão"
                value={wplDraft ?? wordsPerLine}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setWplDraft(e.target.value);
                  if (n >= 5 && n <= 16) onUpdateSettings({ wordsPerLine: n });
                }}
                onBlur={() => setWplDraft(null)}
                className="w-12 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 text-center font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Enunciado do caso (cole o que o Claude gerou)
            </label>
            <textarea
              aria-label="Enunciado do caso (cole o que o Claude gerou)"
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
                Sua resposta (Alvo: 15 a 20 linhas • máx. ~{wordsPerLine * 20} pal.)
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{wordCount} pal.</span>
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
                      ? '(curto — perde pts)'
                      : lineStatus === 'long'
                        ? '(excede 20!)'
                        : ''}
                </span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  aria-label="Número real de linhas no papel"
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
              aria-label="Sua resposta"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Escreva à mão no papel pautado e transcreva aqui (ou rascunhe aqui primeiro) para o Claude corrigir na Tabela 14.2 (10/5/5)..."
              className="lined-textarea mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
            />
            <label className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={handwritten}
                onChange={(e) => setHandwritten(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-500"
              />
              Confirmo que treinei à mão no papel pautado com caneta azul ou preta (item 14.5.1)
            </label>
          </div>

          <CopyButton
            text={gradingPrompt}
            label="2. Copiar prompt de CORREÇÃO TABELA 14.2 (10/5/5) p/ Claude"
            size="md"
            className="w-full"
          />
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cronômetro do Caso</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Meta ideal: 35 min/caso (105 min nos 3 casos)</p>
            <div className="mt-2 text-center font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
              {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
            </div>
            <div className="mt-3 flex justify-center gap-2">
              <button
                type="button"
                onClick={toggleTimer}
                className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-4 py-1.5 text-xs font-bold text-slate-950"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Pausar' : 'Iniciar'}
              </button>
              <button
                type="button"
                aria-label="Zerar cronômetro"
                onClick={resetTimer}
                className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">3. Lançar Nota (Tabela 14.2)</h3>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Técnico /10</label>
                <input
                  aria-label="Técnico /10"
                  type="number"
                  min={0}
                  max={10}
                  step="0.5"
                  value={scoreTech}
                  onChange={(e) => setScoreTech(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Argum. /5</label>
                <input
                  aria-label="Argum. /5"
                  type="number"
                  min={0}
                  max={5}
                  step="0.5"
                  disabled={techIsZero}
                  value={techIsZero ? '0' : scoreArg}
                  onChange={(e) => setScoreArg(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Port. /5</label>
                <input
                  aria-label="Port. /5"
                  type="number"
                  min={0}
                  max={5}
                  step="0.5"
                  disabled={bothZero}
                  value={bothZero ? '0' : scoreLang}
                  onChange={(e) => setScoreLang(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
            {techIsZero && (
              <p className="text-[10px] font-medium text-rose-600 dark:text-rose-400">
                Cascata ativa: nota 0 no técnico zera argumentação (e português se ambos 0).
              </p>
            )}
            <div>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Resumo do feedback / erros de português
              </label>
              <textarea
                aria-label="Resumo do feedback / erros de português"
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Ex.: Faltou citar art. 57 §2º do CDC (MP 1.393) e vírgula em adjunto adverbial."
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
            Nenhum estudo de caso salvo ainda. Comece na sexta-feira da Semana 1 (d1 + d2) e alterne entre Consumidor, Direito Público e Direito Privado!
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
                      {d.lineCount} linhas • {d.durationMin}min{d.handwritten ? ' • à mão' : ''}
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
                    aria-label="Excluir caso"
                    onClick={() => window.confirm('Excluir este caso do histórico?') && onDeleteDiscursive(d.id)}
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
