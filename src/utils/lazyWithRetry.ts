import React, { ComponentType, lazy, LazyExoticComponent } from 'react';

const RELOAD_STORAGE_KEY = 'nepalai_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 12_000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isChunkLoadError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = `${err.name} ${err.message}`.toLowerCase();
  return (
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('importing a module script failed') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('loading chunk') ||
    msg.includes('chunkloaderror') ||
    msg.includes('outdated optimize dep')
  );
}

/**
 * Wraps React.lazy dynamic imports with automatic exponential-backoff retries
 * for transient Vite dev-server restarts / network hiccups and a loop-guarded
 * single reload if a stale chunk URL is encountered after deployment.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
  _label?: string
): LazyExoticComponent<T> {
  return lazy(async () => {
    const delays = [350, 800, 1500];
    let lastError: unknown;

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        return await importer();
      } catch (err) {
        lastError = err;
        if (attempt < delays.length && isChunkLoadError(err)) {
          await sleep(delays[attempt]);
          continue;
        }
        break;
      }
    }

    if (typeof window !== 'undefined' && isChunkLoadError(lastError)) {
      try {
        const lastReloadRaw = window.sessionStorage.getItem(RELOAD_STORAGE_KEY);
        const lastReloadAt = lastReloadRaw ? Number(lastReloadRaw) : 0;
        const now = Date.now();
        if (!Number.isFinite(lastReloadAt) || now - lastReloadAt > RELOAD_COOLDOWN_MS) {
          window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
          window.location.reload();
          // Keep pending while the browser navigates to the fresh document
          return await new Promise<{ default: T }>(() => {});
        }
      } catch {
        // sessionStorage unavailable; fall through to RouteErrorBoundary
      }
    }

    throw lastError;
  });
}

/**
 * Safely prefetches a dynamic route in the background without ever emitting an
 * unhandled promise rejection during dev-server restarts or offline transitions.
 */
export function prefetchModule(importer: () => Promise<unknown>): void {
  try {
    void importer().catch(() => {
      // Intentionally ignored for background idle prefetch
    });
  } catch {
    // Intentionally ignored
  }
}
