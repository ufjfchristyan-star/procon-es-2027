import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

// Abre sem internet (metrô, praia): guarda a página e os arquivos desta versão
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./sw.js');
      const { active } = await navigator.serviceWorker.ready;
      const files = [...document.querySelectorAll<HTMLScriptElement | HTMLLinkElement>('script[src], link[href]')]
        .map((el) => ('src' in el ? el.src : el.href))
        .filter((url) => url.startsWith(location.origin));
      active?.postMessage({ precache: [new URL('./', location.href).href, ...files] });
    } catch {
      // navegador sem suporte: o painel segue funcionando com internet
    }
  });
}
