import { useEffect, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  BookOpenCheck,
  Calendar,
  FileEdit,
  Home,
  Moon,
  Scale,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useStudyStore } from './store/useStudyStore';
import { ActiveSessionBar } from './components/ActiveSessionBar';
import { TodayView } from './components/TodayView';
import { CalendarView } from './components/CalendarView';
import { SyllabusView } from './components/SyllabusView';
import { DiscursiveView } from './components/DiscursiveView';
import { ErrorsView } from './components/ErrorsView';
import { AiHubView } from './components/AiHubView';
import { PocketGuideModal } from './components/PocketGuideModal';
import { StudyWorkstation } from './components/StudyWorkstation';
import { SubjectId } from './types';
import { getTodayISO } from './utils/dates';
import { loadActiveBlockId, saveActiveBlockId, WorkstationTab } from './utils/useBlockWorkspace';

type TabId = 'hoje' | 'calendario' | 'edital' | 'discursiva' | 'erros' | 'ias';

const NAV_ITEMS: { id: TabId; label: string; short: string; icon: typeof Home }[] = [
  { id: 'hoje', label: 'Hoje (Guiado)', short: 'Hoje', icon: Home },
  { id: 'calendario', label: 'Calendário 70d', short: 'Agenda', icon: Calendar },
  { id: 'edital', label: 'Edital Verticalizado', short: 'Edital', icon: BookOpenCheck },
  { id: 'discursiva', label: 'Discursiva (60 pts)', short: 'Casos', icon: FileEdit },
  { id: 'erros', label: 'Erros & Métricas', short: 'Erros', icon: BarChart3 },
  { id: 'ias', label: 'Guia de IAs & Drive', short: 'IAs', icon: Sparkles },
];

export default function App() {
  const [tab, setTab] = useState<TabId>('hoje');
  const store = useStudyStore();
  const [logBlockId, setLogBlockId] = useState<string | null>(null);
  const [logRequestSeq, setLogRequestSeq] = useState(0);
  const [logReturnTab, setLogReturnTab] = useState<'hoje' | 'calendario'>('hoje');
  const [activeBlockId, setActiveBlockId] = useState<string | null>(() => loadActiveBlockId());
  const [workstationOpen, setWorkstationOpen] = useState(false);
  const [workstationTab, setWorkstationTab] = useState<WorkstationTab | undefined>(undefined);
  const [pocketOpen, setPocketOpen] = useState(false);
  const [pocketSubject, setPocketSubject] = useState<SubjectId>('portugues');

  const activeBlock = activeBlockId ? store.state.blocks.find((b) => b.id === activeBlockId) ?? null : null;

  const startBlock = (blockId: string, initialTab?: WorkstationTab) => {
    setActiveBlockId(blockId);
    saveActiveBlockId(blockId);
    setWorkstationTab(initialTab);
    setWorkstationOpen(true);
  };

  const openPocketGuide = (subjectId: SubjectId = 'portugues') => {
    setPocketSubject(subjectId);
    setPocketOpen(true);
  };

  const finishActiveBlock = (blockId: string) => {
    setWorkstationOpen(false);
    setLogReturnTab('hoje');
    setLogBlockId(blockId);
    setLogRequestSeq((n) => n + 1);
    setTab('hoje');
  };

  // Painel aberto de um dia para o outro: redesenha quando a data muda
  const [, setDay] = useState(getTodayISO);
  useEffect(() => {
    const check = () => setDay(getTodayISO());
    const id = window.setInterval(check, 60_000);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  const isDark = store.state.theme === 'dark';

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 dark:border-slate-800/80 dark:bg-slate-900/70 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
          <div className="flex items-center gap-2.5 px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-slate-950 shadow-sm">
              <Scale className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                PROCON-ES 2027
              </div>
              <div className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Agente • Direito
              </div>
            </div>
          </div>

          <nav className="mt-5 flex-1 space-y-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = !workstationOpen && tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setWorkstationOpen(false);
                    setTab(id);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                    active
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => openPocketGuide('portugues')}
              className="mt-2 flex w-full items-center gap-2.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-left text-xs font-bold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
            >
              <BookMarked className="h-4 w-4 shrink-0" />
              <span className="truncate">Guia de Bolso (PT & Leis)</span>
            </button>
          </nav>

          <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={store.toggleTheme}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-sky-500" />}
              {isDark ? 'Modo Claro' : 'Modo Escuro (05h15)'}
            </button>
            <div className="px-2 text-center text-[10px] text-slate-500 dark:text-slate-400">
              Prova: 14/03/2027 • Sem alertas no Google Calendar
            </div>
          </div>
        </aside>

        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 text-slate-950">
              <Scale className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold leading-tight">PROCON-ES 2027</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Direito • Instituto Avalia</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openPocketGuide('portugues')}
              className="inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 px-2.5 py-2 text-[11px] font-bold text-violet-700 dark:text-violet-300"
              title="Guia de Bolso (PT & Leis)"
            >
              <BookMarked className="h-3.5 w-3.5" />
              Guia
            </button>
            <button
              type="button"
              onClick={store.toggleTheme}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300"
              title="Alternar tema"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-sky-500" />}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 pb-24 pt-5 sm:px-6 lg:pb-10 lg:pt-6">
          {store.saveFailed && (
            <div role="alert" className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/15 p-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
              O navegador não conseguiu salvar as últimas alterações.{' '}
              <button type="button" onClick={store.exportBackup} className="underline">
                Exporte o backup agora
              </button>{' '}
              antes de fechar esta página.
            </div>
          )}
          {activeBlock && !workstationOpen && (
            <ActiveSessionBar
              block={activeBlock}
              onResumeView={() => setWorkstationOpen(true)}
              onFinishBlock={() => finishActiveBlock(activeBlock.id)}
            />
          )}
          {workstationOpen && activeBlock ? (
            <StudyWorkstation
              block={activeBlock}
              state={store.state}
              initialTab={workstationTab}
              onMinimize={() => setWorkstationOpen(false)}
              onFinishBlock={() => finishActiveBlock(activeBlock.id)}
              onAddError={store.addError}
              onAddDiscursive={store.addDiscursive}
            />
          ) : (
            <>
              {tab === 'hoje' && (
                <TodayView
                  state={store.state}
                  lastExport={store.lastExport}
                  onExport={store.exportBackup}
                  logBlockId={logBlockId}
                  logRequestSeq={logRequestSeq}
                  logReturnTab={logReturnTab}
                  onLogClosed={() => {
                    if (!logBlockId) return;
                    if (activeBlockId === logBlockId) {
                      const doneBlock = store.state.blocks.find((b) => b.id === logBlockId);
                      if (doneBlock?.status === 'concluido') {
                        setActiveBlockId(null);
                        saveActiveBlockId(null);
                      }
                    }
                    const nextTab = logReturnTab;
                    setLogBlockId(null);
                    setTab(nextTab);
                  }}
                  activeBlockId={activeBlockId}
                  onStartBlock={startBlock}
                  onOpenPocketGuide={openPocketGuide}
                  onSetBlockStatus={(id, status, extras) => {
                    store.setBlockStatus(id, status, extras);
                    if (status === 'concluido' && activeBlockId === id) {
                      setActiveBlockId(null);
                      saveActiveBlockId(null);
                    }
                  }}
                  onSetTopicsStatusBulk={store.setTopicsStatusBulk}
                  onMarkReviewDone={store.markReviewDone}
                  onToggleSetup={store.toggleSetupItem}
                  onNavigate={(next) => setTab(next)}
                />
              )}
              {tab === 'calendario' && (
                <CalendarView
                  state={store.state}
                  onSetBlockStatus={store.setBlockStatus}
                  onRescheduleBlock={store.rescheduleBlockToDate}
                  onLogBlock={(id) => {
                    setLogReturnTab('calendario');
                    setLogBlockId(id);
                    setLogRequestSeq((n) => n + 1);
                    setTab('hoje');
                  }}
                  onStartBlock={(id) => startBlock(id)}
                />
              )}
              {tab === 'edital' && (
                <SyllabusView
                  state={store.state}
                  onSetStatus={store.setTopicStatus}
                  onUpdateTopic={store.updateTopic}
                  onMarkReviewDone={store.markReviewDone}
                  onAddTopic={store.addTopic}
                  onImportBulk={store.importTopicsBulk}
                  onDeleteTopic={store.deleteTopic}
                />
              )}
              {tab === 'discursiva' && (
                <DiscursiveView
                  state={store.state}
                  onAddDiscursive={store.addDiscursive}
                  onDeleteDiscursive={store.deleteDiscursive}
                  onUpdateSettings={store.updateSettings}
                />
              )}
              {tab === 'erros' && (
                <ErrorsView
                  state={store.state}
                  onAddError={store.addError}
                  onToggleReviewed={store.toggleErrorReviewed}
                  onDeleteError={store.deleteError}
                />
              )}
              {tab === 'ias' && (
                <AiHubView
                  state={store.state}
                  onToggleSetup={store.toggleSetupItem}
                  onUpdateLinks={store.updateCustomLinks}
                  onExport={store.exportBackup}
                  onImport={store.importBackup}
                  onResetAll={store.resetAll}
                  lastExport={store.lastExport}
                  hasPrevious={store.hasPrevious}
                  onRestorePrevious={store.restorePrevious}
                />
              )}
            </>
          )}
        </main>

        <PocketGuideModal open={pocketOpen} initialSubject={pocketSubject} onClose={() => setPocketOpen(false)} />

        {/* Mobile Bottom Navigation */}
        <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-slate-200 bg-white/95 px-1 pt-1.5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">
          {NAV_ITEMS.map(({ id, short, icon: Icon }) => {
            const active = !workstationOpen && tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setWorkstationOpen(false);
                  setTab(id);
                }}
                className={`flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-semibold transition ${
                  active ? 'text-sky-600 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{short}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
