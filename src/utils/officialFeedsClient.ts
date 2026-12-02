// Shared client-side fetch coalescing for official Nepal feeds (NRB, FENEGOSIDA, Kalimati)
// Prevents duplicate concurrent HTTP calls when multiple homepage sections mount simultaneously.

import { apiFetch } from './apiClient';

const CLIENT_TTL_MS = 60_000;

interface CachedEntry<T> {
  fetchedAt: number;
  data: T | null;
  inFlight: Promise<T | null> | null;
}

const cache: Record<string, CachedEntry<any>> = {};

interface NrbOpenApiPayload {
  data?: {
    payload?: Array<{
      date?: string;
      published_on?: string;
      rates?: Array<{
        currency?: { iso3?: string; name?: string; unit?: number };
        buy?: string | number;
        sell?: string | number;
      }>;
    }>;
  };
}

export function parseNrbOpenApiToFeed(json: NrbOpenApiPayload | null | undefined) {
  const latest = json?.data?.payload?.[0];
  if (!latest || !Array.isArray(latest.rates) || latest.rates.length === 0) {
    return null;
  }

  const rates: Record<string, { unit: number; buy: number; sell: number; mid: number; name?: string }> = {};
  for (const row of latest.rates) {
    const code = row.currency?.iso3?.toUpperCase();
    if (!code) continue;
    const unit = Number(row.currency?.unit || 1) || 1;
    const buy = Number(row.buy || 0) / unit;
    const sell = Number(row.sell || 0) / unit;
    if (buy > 0 || sell > 0) {
      rates[code] = {
        unit: 1,
        buy: Number(buy.toFixed(2)),
        sell: Number(sell.toFixed(2)),
        mid: Number(((buy + sell) / 2).toFixed(2)),
        name: row.currency?.name,
      };
    }
  }

  if (!rates.USD) return null;

  return {
    live: true,
    isLive: true,
    source: 'Nepal Rastra Bank Open API',
    publishedAt: latest.date || new Date().toISOString().slice(0, 10),
    rates,
  };
}

export async function fetchNrbOpenApiDirect(): Promise<any | null> {
  try {
    const toDate = new Date().toISOString().slice(0, 10);
    const fromDate = new Date(Date.now() - 5 * 86_400_000).toISOString().slice(0, 10);
    const resp = await fetch(
      `https://www.nrb.org.np/api/forex/v1/rates?page=1&per_page=1&from=${fromDate}&to=${toDate}`
    );
    if (!resp.ok) return null;
    const json = (await resp.json()) as NrbOpenApiPayload;
    return parseNrbOpenApiToFeed(json);
  } catch {
    return null;
  }
}

export async function fetchSharedJson<T = any>(url: string): Promise<T | null> {
  const now = Date.now();
  const entry = cache[url];

  if (entry?.data && now - entry.fetchedAt < CLIENT_TTL_MS) {
    return entry.data as T;
  }

  if (entry?.inFlight) {
    return entry.inFlight as Promise<T | null>;
  }

  const promise = apiFetch(url)
    .then(async (res) => {
      const contentType = res.headers.get('content-type') || '';
      const text = await res.text();
      const isHtml = text.trim().startsWith('<') || contentType.toLowerCase().includes('text/html');

      if (!res.ok || isHtml) {
        if (url.startsWith('/api/forex/nrb')) {
          const openNrb = await fetchNrbOpenApiDirect();
          if (openNrb) {
            cache[url] = { fetchedAt: Date.now(), data: openNrb, inFlight: null };
            return openNrb as T;
          }
        }
        return null;
      }

      const json = JSON.parse(text) as T;
      cache[url] = { fetchedAt: Date.now(), data: json, inFlight: null };
      return json;
    })
    .catch(async () => {
      if (url.startsWith('/api/forex/nrb')) {
        const openNrb = await fetchNrbOpenApiDirect();
        if (openNrb) {
          cache[url] = { fetchedAt: Date.now(), data: openNrb, inFlight: null };
          return openNrb as T;
        }
      }
      if (cache[url]) {
        cache[url].inFlight = null;
      }
      return null;
    });

  cache[url] = {
    fetchedAt: entry?.fetchedAt ?? 0,
    data: entry?.data ?? null,
    inFlight: promise,
  };

  return promise;
}
