import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import 'katex/dist/katex.min.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { TimerProvider } from './context/TimerContext.jsx'
import { FeedbackProvider } from './context/FeedbackContext.jsx'
import { PlayerProvider } from './context/PlayerContext.jsx'
import ErrorBoundary from './components/shared/ErrorBoundary.jsx'

// Global window error listener for unhandled script errors
window.addEventListener('error', (event) => {
  console.error('GLOBAL WINDOW ERROR:', event.error || event.message);
  let box = document.getElementById('global-error-overlay');
  if (!box) {
    box = document.createElement('div');
    box.id = 'global-error-overlay';
    box.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#FFF0F0;color:#900;padding:24px;z-index:999999;font-family:monospace;border-bottom:2px solid #C00;box-shadow:0 4px 12px rgba(0,0,0,0.15);max-height:50vh;overflow:auto;';
    document.body.prepend(box);
  }
  box.innerHTML = `<strong>⚠️ Global Script Error:</strong><br/>${event.message}<br/><small>${event.filename}:${event.lineno}:${event.colno}</small><pre style="margin-top:8px;font-size:11px;background:#fff;padding:8px;">${event.error?.stack || ''}</pre>`;
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('UNHANDLED REJECTION:', event.reason);
  let box = document.getElementById('global-error-overlay');
  if (!box) {
    box = document.createElement('div');
    box.id = 'global-error-overlay';
    box.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#FFF0F0;color:#900;padding:24px;z-index:999999;font-family:monospace;border-bottom:2px solid #C00;box-shadow:0 4px 12px rgba(0,0,0,0.15);max-height:50vh;overflow:auto;';
    document.body.prepend(box);
  }
  box.innerHTML = `<strong>⚠️ Unhandled Promise Rejection:</strong><br/>${event.reason?.message || event.reason}<pre style="margin-top:8px;font-size:11px;background:#fff;padding:8px;">${event.reason?.stack || ''}</pre>`;
});

// Automatically reload open production tabs when a new build is deployed
if (import.meta.env.PROD) {
  let isCheckingUpdate = false;
  const checkForDeployedUpdate = async () => {
    if (isCheckingUpdate || document.visibilityState === 'hidden' || !navigator.onLine) return;
    const currentScript = document.querySelector('script[src*="/assets/index-"]');
    const currentSrc = currentScript?.getAttribute('src');
    if (!currentSrc) return;
    isCheckingUpdate = true;
    try {
      const res = await fetch(`/index.html?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const html = await res.text();
        const match = html.match(/\/assets\/index-[^"']+\.js/);
        if (match && match[0] && !currentSrc.endsWith(match[0])) {
          window.location.reload();
        }
      }
    } catch {
      // ignore offline or transient network errors
    } finally {
      isCheckingUpdate = false;
    }
  };
  window.addEventListener('focus', checkForDeployedUpdate);
  document.addEventListener('visibilitychange', checkForDeployedUpdate);
  setInterval(checkForDeployedUpdate, 20000);

  // Register offline Service Worker so ONE. opens even when Wi-Fi is off
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
    });
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider>
          <TimerProvider>
            <FeedbackProvider>
              <PlayerProvider>
                <App />
              </PlayerProvider>
            </FeedbackProvider>
          </TimerProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
