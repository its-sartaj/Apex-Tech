import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const mountApp = () => {
  const rootEl = document.getElementById('root');
  if (rootEl) {
    createRoot(rootEl).render(
      <StrictMode>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <App />
        </BrowserRouter>
      </StrictMode>
    );
  }
};

if (typeof window !== 'undefined') {
  const rootEl = document.getElementById('root');
  const hasPrerenderedHero = Boolean(rootEl && rootEl.querySelector('#hero-section'));
  if (hasPrerenderedHero && 'requestIdleCallback' in window) {
    requestIdleCallback(mountApp, { timeout: 1200 });
  } else {
    mountApp();
  }
} else {
  mountApp();
}
