import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register service worker in production builds for offline-ready mobile installation and auto-updates
if (import.meta.env.PROD) {
  try {
    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        updateSW(true);
      },
      onOfflineReady() {
        // App shell and calculators are cached for offline mobile usage
      },
    });
  } catch {
    // Ignore registration errors in restricted iframe sandboxes
  }
} else if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  // Clean up any stale dev service worker registered before devOptions was disabled
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
    .catch(() => {
      // Ignore cleanup errors in restricted iframe sandboxes
    });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
