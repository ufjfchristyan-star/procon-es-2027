import { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { POCKET_GUIDES } from '../data/pocketGuides';
import { SUBJECT_ORDER, SUBJECTS } from '../data/syllabus';
import { SubjectId } from '../types';

interface PocketGuideModalProps {
  open: boolean;
  initialSubject?: SubjectId | 'all';
  onClose: () => void;
}

export function PocketGuideModal({ open, initialSubject = 'portugues', onClose }: PocketGuideModalProps) {
  const [filter, setFilter] = useState<SubjectId | 'all'>(initialSubject);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setFilter(initialSubject);
  }, [open, initialSubject]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const cards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POCKET_GUIDES.filter((c) => {
      if (filter !== 'all' && c.subjectId !== filter) return false;
      if (!q) return true;
      const hay = `${c.title} ${c.subtitle} ${c.tip ?? ''} ${c.rows.flat().join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [filter, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-violet-500" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Guia de Bolso — Português & Leis (Cola Rápida)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                8 tabelas completas de Língua Portuguesa + resumos-chave de todas as matérias.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Fechar Guia de Bolso"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="relative z-10 shrink-0 cursor-pointer rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <X className="pointer-events-none h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar regra, prazo ou palavra (ex.: crase, haver, 20 dias, R$ 600, PROCV...)"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                filter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Todas ({POCKET_GUIDES.length})
            </button>
            {SUBJECT_ORDER.map((id) => {
              const s = SUBJECTS[id];
              const count = POCKET_GUIDES.filter((c) => c.subjectId === id).length;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    filter === id
                      ? 'text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                  style={filter === id ? { backgroundColor: s.hex } : undefined}
                >
                  {s.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {cards.length === 0 ? (
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              Nenhum cartão encontrado para “{query}”. Tente limpar a busca ou mudar para “Todas”.
            </p>
          ) : (
            cards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{card.title}</h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{card.subtitle}</p>
                  </div>
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-bold text-white"
                    style={{ backgroundColor: SUBJECTS[card.subjectId].hex }}
                  >
                    {SUBJECTS[card.subjectId].shortName}
                  </span>
                </div>
                <div className="mt-2.5 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-300 dark:border-slate-700">
                        {card.headers.map((h) => (
                          <th key={h} className="px-2 py-1.5 font-bold text-slate-700 dark:text-slate-200">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {card.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-2 py-1.5 align-top ${
                                ci === 0
                                  ? 'font-semibold text-slate-900 dark:text-slate-100'
                                  : 'text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {card.tip && (
                  <p className="mt-2 rounded-lg bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-medium text-amber-900 dark:text-amber-300">
                    Pegadinha: {card.tip}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
