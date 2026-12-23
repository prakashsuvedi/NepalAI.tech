/**
 * Opt-in Google AdSense script initializer.
 * Activates ONLY when a real publisher ID (ca-pub-...) is set in VITE_ADSENSE_CLIENT.
 * Never loads fake or placeholder ad network IDs.
 */
export function getConfiguredAdSenseClient(): string | null {
  try {
    const raw = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_ADSENSE_CLIENT;
    const trimmed = String(raw || '').trim();
    if (/^ca-pub-\d{10,20}$/.test(trimmed)) {
      return trimmed;
    }
  } catch {
    // ignore missing env
  }
  return null;
}

export function loadAdSenseScriptIfConfigured(): void {
  if (typeof document === 'undefined') return;
  const client = getConfiguredAdSenseClient();
  if (!client) return;
  if (document.getElementById('nepalai-adsense-script')) return;

  const script = document.createElement('script');
  script.id = 'nepalai-adsense-script';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  document.head.appendChild(script);
}
