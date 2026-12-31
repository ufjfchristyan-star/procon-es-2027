import { useCallback, useEffect, useState } from 'react';

interface Saved {
  acc: number; // ms acumulados antes do trecho atual
  startedAt: number | null; // epoch ms, null = pausado
}

const MAX_RUN_MS = 6 * 60 * 60 * 1000; // esquecido ligado por mais de 6h: descarta

function load(key: string): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? 'null') as Saved | null;
    if (s && typeof s.acc === 'number' && (s.startedAt === null || Date.now() - s.startedAt < MAX_RUN_MS)) return s;
  } catch {
    // estado ilegível: recomeça
  }
  return { acc: 0, startedAt: null };
}

/**
 * Cronômetro baseado no relógio, não na contagem de ticks: continua certo com a tela
 * bloqueada, a aba em segundo plano, a troca de aba do painel ou o recarregamento.
 */
export function useStopwatch(storageKey: string) {
  const [saved, setSaved] = useState<Saved>(() => load(storageKey));
  const [now, setNow] = useState(() => Date.now());
  const running = saved.startedAt !== null;

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // sem espaço: segue só em memória
    }
  }, [saved, storageKey]);

  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 500);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);

  const toggle = useCallback(() => {
    const t = Date.now();
    setNow(t);
    setSaved((s) =>
      s.startedAt === null ? { ...s, startedAt: t } : { acc: s.acc + (t - s.startedAt), startedAt: null },
    );
  }, []);

  const reset = useCallback(() => setSaved({ acc: 0, startedAt: null }), []);

  const elapsedMs = saved.acc + (saved.startedAt === null ? 0 : Math.max(0, now - saved.startedAt));
  return { seconds: Math.floor(elapsedMs / 1000), running, toggle, reset };
}
