import { Component, ReactNode } from 'react';
import { STORAGE_KEY } from '../store/useStudyStore';

/** Evita a tela em branco: se algo quebrar, ainda dá para salvar os dados e recarregar. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { message: string | null }> {
  state = { message: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  download = () => {
    const url = URL.createObjectURL(new Blob([localStorage.getItem(STORAGE_KEY) ?? '{}'], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'procon-es-2027-recuperacao.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  render() {
    if (this.state.message === null) return this.props.children;
    return (
      <div className="mx-auto max-w-lg space-y-3 p-6 text-sm text-slate-100">
        <h1 className="text-lg font-bold">O painel encontrou um erro</h1>
        <p>Seu progresso continua salvo neste navegador. Baixe uma cópia antes de recarregar.</p>
        <p className="font-mono text-xs text-slate-400">{this.state.message}</p>
        <div className="flex gap-2">
          <button type="button" onClick={this.download} className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950">
            Baixar meus dados
          </button>
          <button type="button" onClick={() => location.reload()} className="rounded-lg border border-slate-600 px-4 py-2 text-xs font-bold">
            Recarregar
          </button>
        </div>
      </div>
    );
  }
}
