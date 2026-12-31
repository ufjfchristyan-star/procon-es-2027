import { useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  HardDrive,
  RotateCcw,
  Sparkles,
  Upload,
} from 'lucide-react';
import { AI_TOOLS, MASTER_SYSTEM_PROMPTS } from '../data/aiGuides';
import { DRIVE_INVENTORY, DRIVE_LINKS } from '../data/driveLinks';
import { SUBJECT_ORDER, SUBJECTS } from '../data/syllabus';
import { StudyState, SubjectId } from '../types';
import { isValidLink } from '../utils/exam';
import { CopyButton } from './CopyButton';

interface AiHubViewProps {
  state: StudyState;
  onToggleSetup: (id: string) => void;
  onUpdateLinks: (patch: Partial<StudyState['customLinks']>) => void;
  onExport: () => void;
  onImport: (file: File) => Promise<boolean>;
  onResetAll: () => void;
  lastExport: string | null;
  hasPrevious: boolean;
  onRestorePrevious: () => boolean;
}

export function AiHubView({
  state,
  onToggleSetup,
  onUpdateLinks,
  onExport,
  onImport,
  onResetAll,
  lastExport,
  hasPrevious,
  onRestorePrevious,
}: AiHubViewProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (window.confirm('Importar substitui todo o progresso deste navegador pelo do arquivo. Continuar?')) {
      const ok = await onImport(f);
      setImportMsg({
        ok,
        text: ok ? 'Backup restaurado com sucesso!' : 'Arquivo inválido — use um JSON exportado por este painel.',
      });
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      {/* Decision Matrix */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-sky-500" />
          Mapa de Decisão: Google AI Pro 5TB vs Claude Pro
        </h2>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Cada ferramenta tem um papel exato. Lembrete do Edital 001/2026: apenas legislação vigente até 29–30/12/2026 cai (salvo retificação).
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(AI_TOOLS)
            .filter((t) => t.id !== 'nenhuma')
            .map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div>
                  <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${t.badgeClass}`}>
                    {t.provider}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{t.name}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{t.whenToUse}</p>
                </div>
                {t.url && (
                  <a
                    href={t.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    Abrir ferramenta <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
        </div>
      </div>

      {/* Real Google Drive 5TB Structure */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <HardDrive className="h-5 w-5 text-emerald-500" />
              Suas Pastas Reais no Google Drive 5TB (Pré-Alimentadas!)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Leis secas consolidadas (sem trechos revogados), Edital 001/2026 consolidado e guias de RLM/Info/Redação Oficial já estão prontos nas subpastas.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={DRIVE_LINKS.guiaDoc.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
            >
              Guia dos cadernos <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={DRIVE_LINKS.playbookDoc.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              Abrir Playbook Doc <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={DRIVE_LINKS.root.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Pasta Raiz <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(DRIVE_LINKS.folders).map((f) => (
            <a
              key={f.url}
              href={f.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-500/60 hover:bg-emerald-50/40 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-emerald-950/20"
            >
              <FolderOpen className="h-4 w-4 shrink-0 text-emerald-500" />
              <span className="truncate">{f.name}</span>
              <ExternalLink className="ml-auto h-3 w-3 shrink-0 opacity-50" />
            </a>
          ))}
        </div>

        <div className="mt-3 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Subpastas por Disciplina (02_Disciplinas/)
        </div>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(DRIVE_LINKS.disciplinas).map((d) => (
            <a
              key={d.url}
              href={d.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-2 text-[11px] font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <FolderOpen className="h-3.5 w-3.5 shrink-0 text-sky-500" />
              <span className="truncate">{d.name}</span>
            </a>
          ))}
        </div>

        <details className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-50/40 p-3 dark:bg-emerald-950/15">
          <summary className="cursor-pointer text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Inventário Completo Já Salvo no Seu Drive 5TB (Limpo & Auditado)
          </summary>
          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            Todas as duplicatas foram para a lixeira. Os 5 PDFs do Edital 001/2026, 7 provas reais + gabaritos definitivos Avalia, 3 apostilas de Português + Acordo Ortográfico, Decreto ES 3.956-R e cadernos de Direito Público, Privado, RLM e Informática já estão organizados.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {DRIVE_INVENTORY.map((grp) => (
              <div
                key={grp.id}
                className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-bold text-slate-900 dark:text-white">{grp.title}</span>
                  <a
                    href={grp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    Abrir <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">{grp.summary}</p>
                <ul className="mt-1.5 space-y-0.5 text-[11px] text-slate-700 dark:text-slate-300">
                  {grp.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>

      {/* Custom direct URLs to user's Notebooks & Claude Projects */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Seus Links Diretos (abrem o caderno certo em 1 clique na aba Hoje)
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Abra cada caderno e Project, copie o endereço da barra do navegador e cole aqui. Sem isso, os botões levam só à página inicial da ferramenta.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Claude Project — Estrategista</label>
            <input
              aria-label="Claude Project — Estrategista"
              value={state.customLinks.claudeEstrategistaUrl}
              onChange={(e) => onUpdateLinks({ claudeEstrategistaUrl: e.target.value })}
              placeholder="https://claude.ai/project/..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            {state.customLinks.claudeEstrategistaUrl && !isValidLink(state.customLinks.claudeEstrategistaUrl) && (
              <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">Link inválido: cole o endereço completo, começando com https://</p>
            )}
          </div>
          <div>
            <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Claude Project — Corretor de Discursivas (10/5/5)</label>
            <input
              aria-label="Claude Project — Corretor de Discursivas (10/5/5)"
              value={state.customLinks.claudeCorretorUrl}
              onChange={(e) => onUpdateLinks({ claudeCorretorUrl: e.target.value })}
              placeholder="https://claude.ai/project/..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            {state.customLinks.claudeCorretorUrl && !isValidLink(state.customLinks.claudeCorretorUrl) && (
              <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">Link inválido: cole o endereço completo, começando com https://</p>
            )}
          </div>
          {SUBJECT_ORDER.filter((id) => id !== 'discursiva').map((id: SubjectId) => (
            <div key={id}>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Gemini Notebook — {SUBJECTS[id].shortName}
              </label>
              <input
                aria-label={`Gemini Notebook — ${SUBJECTS[id].shortName}`}
                value={state.customLinks.notebookUrls[id] ?? ''}
                onChange={(e) => onUpdateLinks({ notebookUrls: { [id]: e.target.value } })}
                placeholder="https://notebooklm.google.com/notebook/..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
              {state.customLinks.notebookUrls[id] && !isValidLink(state.customLinks.notebookUrls[id]) && (
                <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">Link inválido: cole o endereço completo, começando com https://</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Master System Prompts */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          System Instructions & Prompts-Mestre v2 (Auditados e Blindados)
        </h3>
        {MASTER_SYSTEM_PROMPTS.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{p.tool}</p>
              </div>
              <CopyButton text={p.content} label="Copiar instruções" />
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-100 p-3 font-sans text-xs leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              {p.content}
            </pre>
          </div>
        ))}
      </div>

      {/* Official Law Links */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Fontes Oficiais Gratuitas — Lei Seca & Manuais (Anexo II)
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECT_ORDER.filter((id) => id !== 'discursiva').flatMap((id) =>
            SUBJECTS[id].officialLaws.map((law) => (
              <a
                key={`${id}-${law.label}`}
                href={law.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs hover:border-sky-500/60 dark:border-slate-800"
              >
                <span className="truncate font-medium text-slate-800 dark:text-slate-200">{law.label}</span>
                <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
              </a>
            )),
          )}
        </div>

        <h4 className="mt-4 flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
          <FileText className="h-4 w-4 text-amber-500" />
          Bancos de Provas Reais (Separados de Lei Seca)
        </h4>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="https://www.avalia.org.br"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs font-medium text-slate-800 hover:border-amber-500 dark:text-slate-200"
          >
            <span>Instituto Avalia — Editais e Provas</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-amber-500" />
          </a>
          <a
            href="https://www.institutoaocp.org.br"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs font-medium text-slate-800 hover:border-amber-500 dark:text-slate-200"
          >
            <span>Instituto AOCP — Provas Complementares</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-amber-500" />
          </a>
        </div>
      </div>

      {/* Setup Checklist */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Checklist de Setup & Prazos (s1–s9)</h3>
        <ul className="mt-3 space-y-2.5">
          {state.setupChecklist.map((item) => (
            <li key={item.id} className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <input
                type="checkbox"
                aria-label={item.label}
                checked={item.done}
                onChange={() => onToggleSetup(item.id)}
                className="mt-0.5 h-4 w-4 rounded accent-emerald-500"
              />
              <div className="min-w-0 flex-1">
                <div
                  className={`text-xs font-bold ${
                    item.done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {item.label}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.detail}</p>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-lg border border-slate-300 px-2 py-1 text-[10px] font-semibold dark:border-slate-700"
                >
                  Abrir
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Backup & Sync */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Backup & Sincronização PC ↔ Celular
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Seus dados ficam 100% privados neste navegador (versão de esquema v{state.version}). Exporte o arquivo <code>.json</code> para o seu Drive 5TB sempre que quiser sincronizar com o celular.{' '}
          <strong>Último backup: {lastExport ? lastExport.split('-').reverse().join('/') : 'nenhum'}.</strong>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar Backup (.json)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5" />
            Importar Backup (.json)
          </button>
          <input ref={fileRef} type="file" accept=".json,application/json" onChange={handleFile} className="hidden" />
          {hasPrevious && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Voltar ao progresso de antes da última importação ou reset?')) {
                  const ok = onRestorePrevious();
                  setImportMsg({ ok, text: ok ? 'Cópia anterior restaurada.' : 'Não foi possível ler a cópia anterior.' });
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
            >
              Desfazer importação/reset
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Tem certeza? Isso apagará seu progresso local e restaurará o plano original v2.')) {
                onResetAll();
              }
            }}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Resetar dados
          </button>
        </div>
        {importMsg && (
          <p className={`mt-2 text-xs font-medium ${importMsg.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {importMsg.text}
          </p>
        )}
      </div>
    </div>
  );
}
