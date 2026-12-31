import { useEffect, useState } from 'react';

const PREFIX = 'procon-es-2027-rascunho-';

/** Como useState, mas o valor sobrevive à troca de aba, ao recarregar e ao fechar o navegador. */
export function useDraft<T extends string | boolean>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      const saved: unknown = raw === null ? initial : JSON.parse(raw);
      return typeof saved === typeof initial ? (saved as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      if (value === initial) localStorage.removeItem(PREFIX + key);
      else localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // sem espaço: segue só em memória
    }
  }, [key, value, initial]);

  return [value, setValue] as const;
}
