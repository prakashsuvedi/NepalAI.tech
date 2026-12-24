import QRCode from 'qrcode';

export type ShareCardFormat = 'story' | 'landscape';

export interface ShareCardMetricRow {
  label: string;
  value: string;
  accent?: 'primary' | 'positive' | 'warning' | 'muted';
}

export interface ViralSharePayload {
  toolSlug: string;
  kicker: string;
  title: string;
  subtitle: string;
  heroLabel: string;
  heroValue: string;
  heroBadge?: string;
  metrics: ShareCardMetricRow[];
  footnote: string;
  shareUrl: string;
  fileNameBase: string;
  captionEn: string;
  captionNe: string;
  embedTitle: string;
  accentHex?: string;
}

const DEFAULT_ORIGIN = 'https://nepalai.tech';

export const getPublicOrigin = (): string => {
  if (typeof window !== 'undefined' && window.location?.origin) {
    // Use canonical production domain in share URLs if running locally on loopback,
    // otherwise keep current origin so previews and live nepalai.tech both work.
    const origin = window.location.origin;
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
      return origin;
    }
    return origin;
  }
  return DEFAULT_ORIGIN;
};

export const buildToolShareUrl = (
  toolSlug: string,
  params: Record<string, string | number | boolean | undefined | null>,
  originOverride?: string
): string => {
  const cleanOrigin = (originOverride || getPublicOrigin()).replace(/\/+$/, '');
  const cleanSlug = toolSlug.replace(/^\/+/, '');
  const basePath =
    cleanSlug === 'guides' ||
    cleanSlug.startsWith('guides/') ||
    cleanSlug.startsWith('learn') ||
    cleanSlug.startsWith('tools/')
      ? `/${cleanSlug}`
      : `/tools/${cleanSlug}`;

  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val === undefined || val === null || val === '') return;
    if (typeof val === 'boolean') {
      search.set(key, val ? '1' : '0');
    } else {
      search.set(key, String(val));
    }
  });

  const qs = search.toString();
  return qs ? `${cleanOrigin}${basePath}?${qs}` : `${cleanOrigin}${basePath}`;
};

export const readShareSearchParams = (searchString?: string): URLSearchParams => {
  const raw =
    searchString !== undefined
      ? searchString
      : typeof window !== 'undefined'
        ? window.location.search
        : '';
  return new URLSearchParams(raw);
};

export const readNumberParam = (
  params: URLSearchParams,
  key: string,
  fallback: number,
  min?: number,
  max?: number
): number => {
  const raw = params.get(key);
  if (raw === null || raw.trim() === '') return fallback;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return fallback;
  let out = parsed;
  if (typeof min === 'number') out = Math.max(min, out);
  if (typeof max === 'number') out = Math.min(max, out);
  return out;
};

export const readBoolParam = (params: URLSearchParams, key: string, fallback: boolean): boolean => {
  const raw = params.get(key);
  if (raw === null) return fallback;
  if (raw === '1' || raw.toLowerCase() === 'true') return true;
  if (raw === '0' || raw.toLowerCase() === 'false') return false;
  return fallback;
};

export const readEnumParam = <T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
  fallback: T
): T => {
  const raw = params.get(key);
  if (!raw) return fallback;
  return (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
};

export const buildEmbedBacklinkHtml = (payload: ViralSharePayload): string => {
  const cleanUrl = payload.shareUrl.replace(/"/g, '&quot;');
  const cleanTitle = payload.embedTitle.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<a href="${cleanUrl}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:10px;background:#0A3572;color:#ffffff;font-family:system-ui,-apple-system,sans-serif;font-size:13px;font-weight:700;text-decoration:none;">Calculate on NepalAI: ${cleanTitle} →</a>`;
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const wrapCanvasText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] => {
  const words = text.trim().split(/\s+/);
  if (!words.length) return [''];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
};

const loadImageElement = (src: string): Promise<HTMLImageElement | null> =>
  new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export const renderViralShareCardDataUrl = async (
  payload: ViralSharePayload,
  format: ShareCardFormat = 'story'
): Promise<string> => {
  if (typeof document === 'undefined') {
    throw new Error('Share card rendering requires a browser document context.');
  }

  const width = format === 'story' ? 1080 : 1200;
  const height = format === 'story' ? 1350 : 630;
  const accent = payload.accentHex || '#0E63E5';

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable.');
  }

  // 1. Clean Sovereign Navy-to-Blue Gradient Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#07142B');
  bgGrad.addColorStop(0.55, '#0B1E3E');
  bgGrad.addColorStop(1, '#08152C');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid & ambient glow
  ctx.save();
  const radial = ctx.createRadialGradient(
    width * 0.85,
    height * 0.14,
    20,
    width * 0.85,
    height * 0.14,
    width * 0.55
  );
  radial.addColorStop(0, 'rgba(14, 99, 229, 0.28)');
  radial.addColorStop(1, 'rgba(14, 99, 229, 0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // Subtle Himalayan geometric silhouette at bottom
  ctx.save();
  ctx.fillStyle = 'rgba(96, 165, 250, 0.06)';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(width * 0.18, height - (format === 'story' ? 190 : 110));
  ctx.lineTo(width * 0.34, height - (format === 'story' ? 95 : 55));
  ctx.lineTo(width * 0.54, height - (format === 'story' ? 235 : 135));
  ctx.lineTo(width * 0.72, height - (format === 'story' ? 115 : 65));
  ctx.lineTo(width * 0.88, height - (format === 'story' ? 185 : 100));
  ctx.lineTo(width, height - (format === 'story' ? 85 : 40));
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Outer Editorial Frame
  const pad = format === 'story' ? 56 : 44;
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.24)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, pad / 2, pad / 2, width - pad, height - pad, 28);
  ctx.stroke();

  // Generate QR code pointing straight to payload.shareUrl
  let qrImg: HTMLImageElement | null = null;
  try {
    const qrDataUrl = await QRCode.toDataURL(payload.shareUrl, {
      width: 240,
      margin: 1,
      color: { dark: '#07142B', light: '#FFFFFF' },
    });
    qrImg = await loadImageElement(qrDataUrl);
  } catch {
    qrImg = null;
  }

  if (format === 'story') {
    // ===== STORY FORMAT (1080 x 1350) =====
    let y = 92;

    // Header Row: Brand + Kicker
    ctx.fillStyle = '#60A5FA';
    ctx.font = '700 24px "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.kicker.toUpperCase(), 80, y);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '800 28px "Outfit", system-ui, sans-serif';
    ctx.fillText('nepalai.tech', width - 80, y);
    ctx.textAlign = 'left';

    y += 58;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 46px "Outfit", "Noto Sans Devanagari", system-ui, sans-serif';
    const titleLines = wrapCanvasText(ctx, payload.title, width - 160).slice(0, 2);
    titleLines.forEach((line) => {
      ctx.fillText(line, 80, y);
      y += 56;
    });

    ctx.fillStyle = '#93C5FD';
    ctx.font = '500 24px "Manrope", "Noto Sans Devanagari", system-ui, sans-serif';
    const subLines = wrapCanvasText(ctx, payload.subtitle, width - 160).slice(0, 2);
    subLines.forEach((line) => {
      ctx.fillText(line, 80, y);
      y += 34;
    });

    y += 28;

    // Hero KPI Card
    const heroBoxH = 240;
    ctx.fillStyle = 'rgba(15, 34, 68, 0.92)';
    drawRoundedRect(ctx, 80, y, width - 160, heroBoxH, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#7DD3FC';
    ctx.font = '700 22px "Manrope", "Noto Sans Devanagari", system-ui, sans-serif';
    ctx.fillText(payload.heroLabel, 116, y + 54);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 64px "Outfit", "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.heroValue, 116, y + 142, width - 240);

    if (payload.heroBadge) {
      ctx.fillStyle = '#BAE6FD';
      ctx.font = '600 24px "Manrope", "Noto Sans Devanagari", system-ui, sans-serif';
      ctx.fillText(payload.heroBadge, 116, y + 196, width - 240);
    }

    y += heroBoxH + 34;

    // Metrics Table Rows
    const rows = payload.metrics.slice(0, 5);
    const rowBoxH = rows.length * 88 + 36;
    ctx.fillStyle = 'rgba(9, 22, 46, 0.85)';
    drawRoundedRect(ctx, 80, y, width - 160, rowBoxH, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    rows.forEach((row, idx) => {
      const rowY = y + 66 + idx * 88;
      if (idx > 0) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(116, rowY - 48);
        ctx.lineTo(width - 116, rowY - 48);
        ctx.stroke();
      }

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 24px "Manrope", "Noto Sans Devanagari", system-ui, sans-serif';
      ctx.fillText(row.label, 116, rowY, width * 0.52);

      ctx.textAlign = 'right';
      ctx.fillStyle =
        row.accent === 'positive'
          ? '#67E8F9'
          : row.accent === 'warning'
            ? '#FCD34D'
            : '#FFFFFF';
      ctx.font = '700 28px "Outfit", "Manrope", system-ui, sans-serif';
      ctx.fillText(row.value, width - 116, rowY, width * 0.36);
      ctx.textAlign = 'left';
    });

    // Footer Bar with QR Code
    const footerY = height - 220;
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(80, footerY);
    ctx.lineTo(width - 80, footerY);
    ctx.stroke();

    if (qrImg) {
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, width - 226, footerY + 26, 146, 146, 14);
      ctx.fill();
      ctx.drawImage(qrImg, width - 218, footerY + 34, 130, 130);
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 25px "Manrope", system-ui, sans-serif';
    ctx.fillText('Run or verify this calculation live:', 80, footerY + 62);

    ctx.fillStyle = '#60A5FA';
    ctx.font = '600 21px "IBM Plex Mono", monospace';
    const shortDisplayUrl = payload.shareUrl.replace(/^https?:\/\//, '').slice(0, 56);
    ctx.fillText(shortDisplayUrl, 80, footerY + 102, width - 340);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 20px "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.footnote, 80, footerY + 148, width - 340);
  } else {
    // ===== LANDSCAPE FORMAT (1200 x 630) =====
    ctx.fillStyle = '#60A5FA';
    ctx.font = '700 18px "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.kicker.toUpperCase(), 64, 76);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '800 22px "Outfit", system-ui, sans-serif';
    ctx.fillText('nepalai.tech', width - 64, 76);
    ctx.textAlign = 'left';

    // Left column: Title + Hero KPI
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px "Outfit", "Noto Sans Devanagari", system-ui, sans-serif';
    const titleLines = wrapCanvasText(ctx, payload.title, 620).slice(0, 2);
    let leftY = 126;
    titleLines.forEach((line) => {
      ctx.fillText(line, 64, leftY);
      leftY += 44;
    });

    ctx.fillStyle = '#93C5FD';
    ctx.font = '500 19px "Manrope", "Noto Sans Devanagari", system-ui, sans-serif';
    ctx.fillText(payload.subtitle, 64, leftY + 4, 620);

    // Hero KPI box on bottom-left
    const heroY = 250;
    ctx.fillStyle = 'rgba(15, 34, 68, 0.92)';
    drawRoundedRect(ctx, 64, heroY, 610, 200, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#7DD3FC';
    ctx.font = '700 18px "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.heroLabel, 92, heroY + 46);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 50px "Outfit", "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.heroValue, 92, heroY + 118, 550);

    if (payload.heroBadge) {
      ctx.fillStyle = '#BAE6FD';
      ctx.font = '600 19px "Manrope", system-ui, sans-serif';
      ctx.fillText(payload.heroBadge, 92, heroY + 162, 550);
    }

    // Right column: Metrics card
    const rightX = 706;
    const rightW = width - rightX - 64;
    const rows = payload.metrics.slice(0, 4);
    ctx.fillStyle = 'rgba(9, 22, 46, 0.88)';
    drawRoundedRect(ctx, rightX, 118, rightW, 332, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    rows.forEach((row, idx) => {
      const ry = 176 + idx * 78;
      if (idx > 0) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rightX + 24, ry - 42);
        ctx.lineTo(rightX + rightW - 24, ry - 42);
        ctx.stroke();
      }
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 16px "Manrope", system-ui, sans-serif';
      ctx.fillText(row.label, rightX + 24, ry - 14, rightW - 48);

      ctx.fillStyle =
        row.accent === 'positive'
          ? '#67E8F9'
          : row.accent === 'warning'
            ? '#FCD34D'
            : '#FFFFFF';
      ctx.font = '700 22px "Outfit", "Manrope", system-ui, sans-serif';
      ctx.fillText(row.value, rightX + 24, ry + 16, rightW - 48);
    });

    // Footer bar with QR
    const footerY = height - 134;
    if (qrImg) {
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, width - 166, footerY - 6, 102, 102, 10);
      ctx.fill();
      ctx.drawImage(qrImg, width - 160, footerY, 90, 90);
    }

    ctx.fillStyle = accent === '#0E63E5' ? '#60A5FA' : accent;
    ctx.font = '700 18px "IBM Plex Mono", monospace';
    ctx.fillText(
      payload.shareUrl.replace(/^https?:\/\//, '').slice(0, 68),
      64,
      footerY + 34,
      width - 260
    );

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 17px "Manrope", system-ui, sans-serif';
    ctx.fillText(payload.footnote, 64, footerY + 68, width - 260);
  }

  return canvas.toDataURL('image/png');
};
