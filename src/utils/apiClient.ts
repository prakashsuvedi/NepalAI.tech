/**
 * Centralized API URL resolver & fetch wrapper.
 *
 * Ensures that when the frontend is served from static hosting (e.g. cPanel on nepalai.tech)
 * with VITE_API_BASE_URL pointing at the live Node/Cloud Run backend, all `/api/*` requests
 * route to the live backend rather than hitting Apache SPA HTML rewrites.
 */

const RAW_ENV_BASE =
  ((import.meta as any)?.env?.VITE_API_BASE_URL as string | undefined) || '';

function getRuntimeApiBase(): string {
  const envBase = RAW_ENV_BASE.trim().replace(/\/+$/, '');
  if (envBase) return envBase;

  if (typeof window !== 'undefined') {
    try {
      const override = window.localStorage.getItem('nepalai_api_base');
      if (override && /^https?:\/\//i.test(override.trim())) {
        return override.trim().replace(/\/+$/, '');
      }
      const meta = document
        .querySelector('meta[name="nepalai-api-base"]')
        ?.getAttribute('content');
      if (meta && /^https?:\/\//i.test(meta.trim())) {
        return meta.trim().replace(/\/+$/, '');
      }
    } catch {
      // ignore DOM/storage errors
    }
  }

  return '';
}

export function resolveApiUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = getRuntimeApiBase();
  return base ? `${base}${path}` : path;
}

export function hasExternalApiBase(): boolean {
  return Boolean(getRuntimeApiBase());
}

/**
 * Drop-in replacement for `window.fetch` for `/api/*` endpoints.
 * Automatically resolves relative `/api/*` paths against `VITE_API_BASE_URL` when configured.
 */
export function apiFetch(input: string, init?: RequestInit): Promise<Response> {
  return fetch(resolveApiUrl(input), init);
}

/**
 * Safely fetches JSON from an API endpoint.
 * Returns `isHtmlFallback: true` instead of throwing `Unexpected token '<', "<!doctype "... is not valid JSON`
 * when static hosting (e.g. cPanel Apache) serves HTML for missing `/api/*` routes.
 */
export async function safeFetchJson<T = any>(
  url: string,
  init?: RequestInit
): Promise<{ ok: boolean; status: number; data: T | null; isHtmlFallback: boolean }> {
  try {
    const resp = await apiFetch(url, init);
    const contentType = resp.headers.get('content-type') || '';
    const text = await resp.text();
    const trimmed = text.trim();

    if (trimmed.startsWith('<') || contentType.toLowerCase().includes('text/html')) {
      return { ok: false, status: resp.status, data: null, isHtmlFallback: true };
    }

    if (!trimmed) {
      return { ok: resp.ok, status: resp.status, data: null, isHtmlFallback: false };
    }

    const parsed = JSON.parse(trimmed) as T;
    return { ok: resp.ok, status: resp.status, data: parsed, isHtmlFallback: false };
  } catch {
    return { ok: false, status: 0, data: null, isHtmlFallback: false };
  }
}
