import QRCode from 'qrcode';
import { Language } from '../types';

export interface CertificateInstructor {
  name: string;
  roleEn: string;
  roleNe: string;
  organization: string;
  isPlatformOwner: boolean;
}

export interface CertificateInputParams {
  certificateId: string;
  recipientName?: string | null;
  fallbackName?: string | null;
  courseTitle: string;
  courseSubtitle?: string;
  examScore: number;
  totalModules: number;
  issuedAt: string;
  totalXp?: number;
  verifyUrl?: string;
  isSample?: boolean;
  language?: Language;
  instructorName?: string;
  instructorRoleEn?: string;
  instructorRoleNe?: string;
  instructorOrganization?: string;
}

export interface ResolvedCertificateData {
  certificateId: string;
  recipientName: string;
  courseTitle: string;
  courseSubtitle: string;
  examScore: number;
  gradeLabelEn: string;
  gradeLabelNe: string;
  totalModules: number;
  issuedAtIso: string;
  formattedDateEn: string;
  formattedDateNe: string;
  verifyUrl: string;
  isSample: boolean;
  totalXp?: number;
  instructor: CertificateInstructor;
  nameFontSizePx: number;
}

/**
 * Default signatory for every NepalAI Academy credential.
 * Course/cohort records can override via instructorName / instructorRoleEn,
 * while falling back cleanly to Platform Owner Prakash Suvedi.
 */
export const PLATFORM_OWNER_INSTRUCTOR: CertificateInstructor = {
  name: 'Prakash Suvedi',
  roleEn: 'Platform Owner · NepalAI Academy',
  roleNe: 'संस्थापक तथा मुख्य प्रशिक्षक · नेपालएआई एकेडेमी',
  organization: 'NepalAI Academy',
  isPlatformOwner: true,
};

export function resolveCertificateInstructor(params?: {
  instructorName?: string;
  instructorRoleEn?: string;
  instructorRoleNe?: string;
  instructorOrganization?: string;
}): CertificateInstructor {
  const customName = params?.instructorName?.trim();
  if (!customName) {
    return PLATFORM_OWNER_INSTRUCTOR;
  }
  const org = params?.instructorOrganization?.trim() || 'NepalAI Academy';
  return {
    name: customName,
    roleEn: params?.instructorRoleEn?.trim() || `Lead Instructor · ${org}`,
    roleNe: params?.instructorRoleNe?.trim() || `मुख्य प्रशिक्षक · ${org}`,
    organization: org,
    isPlatformOwner: customName.toLowerCase() === 'prakash suvedi',
  };
}

export function resolveLearnerDisplayName(
  primary?: string | null,
  fallback?: string | null
): string {
  const candidate = (primary || fallback || '').trim();
  if (candidate.length >= 2) return candidate.slice(0, 80);
  return 'NepalAI Learner';
}

export function formatCertificateDate(isoString: string, lang: Language = 'en'): string {
  const date = new Date(isoString);
  const validDate = Number.isNaN(date.getTime()) ? new Date() : date;
  try {
    return validDate.toLocaleDateString(lang === 'ne' ? 'ne-NP' : 'en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  } catch {
    return validDate.toISOString().split('T')[0];
  }
}

export function getCertificateGradeBand(score: number): {
  labelEn: string;
  labelNe: string;
} {
  const rounded = Math.round(score);
  if (rounded >= 90) {
    return { labelEn: 'Distinction', labelNe: 'विशिष्ट श्रेणी' };
  }
  if (rounded >= 80) {
    return { labelEn: 'Merit', labelNe: 'उत्कृष्ट' };
  }
  if (rounded >= 70) {
    return { labelEn: 'Pass', labelNe: 'उत्तीर्ण' };
  }
  return { labelEn: 'Candidate', labelNe: 'सहभागी' };
}

export function computeNameFontSizePx(name: string): number {
  const len = name.trim().length;
  if (len <= 16) return 54;
  if (len <= 22) return 46;
  if (len <= 28) return 38;
  if (len <= 36) return 32;
  return 26;
}

export function buildCertificateData(params: CertificateInputParams): ResolvedCertificateData {
  const safeId = (params.certificateId || 'NAI-SAMPLE-PREVIEW').trim();
  const recipientName = resolveLearnerDisplayName(params.recipientName, params.fallbackName);
  const examScore = Math.max(0, Math.min(100, Math.round(Number(params.examScore) || 0)));
  const grade = getCertificateGradeBand(examScore);
  const verifyUrl = params.verifyUrl?.trim()
    ? params.verifyUrl.trim()
    : `https://nepalai.tech/learn?cert=${encodeURIComponent(safeId)}`;

  const courseSubtitle =
    params.courseSubtitle?.trim() ||
    `(${params.totalModules} Modules · ${examScore}% ${grade.labelEn})`;

  return {
    certificateId: safeId,
    recipientName,
    courseTitle: params.courseTitle || 'Complete Sovereign AI Mastery (Nepal)',
    courseSubtitle,
    examScore,
    gradeLabelEn: grade.labelEn,
    gradeLabelNe: grade.labelNe,
    totalModules: params.totalModules || 12,
    issuedAtIso: params.issuedAt || new Date().toISOString(),
    formattedDateEn: formatCertificateDate(params.issuedAt, 'en'),
    formattedDateNe: formatCertificateDate(params.issuedAt, 'ne'),
    verifyUrl,
    isSample: Boolean(params.isSample),
    totalXp: params.totalXp,
    instructor: resolveCertificateInstructor(params),
    nameFontSizePx: computeNameFontSizePx(recipientName),
  };
}

/**
 * Generates a real scannable QR code data URL encoding the certificate verification URL.
 */
export async function generateCertificateQrDataUrl(verifyUrl: string): Promise<string> {
  try {
    return await QRCode.toDataURL(verifyUrl, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0A1E3E',
        light: '#FFFFFF',
      },
    });
  } catch {
    return '';
  }
}

/** Elegant calligraphic signature SVG path for Prakash Suvedi (royal-navy ink) */
export const PRAKASH_SUVEDI_SIGNATURE_SVG = `<svg viewBox="0 0 240 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M18 46C24 28 32 10 42 10C49 10 50 22 42 29C35 35 26 36 22 36C31 35 45 30 52 29C55 28 53 38 56 38C60 38 64 26 69 27C72 28 69 38 73 38C78 38 83 22 86 16C84 26 81 39 85 39C90 39 95 27 99 28C102 29 99 38 104 38C109 38 114 29 117 29C120 29 118 39 124 38C130 37 137 19 144 15C148 13 151 17 146 25C141 33 131 41 135 44C140 48 153 39 158 31C161 27 160 37 164 38C168 39 173 29 177 29C180 29 178 38 183 38C188 38 193 26 196 20C195 29 194 38 198 38C203 38 209 30 214 31C218 32 217 37 222 35" stroke="#0B2E6E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M22 50C72 44 148 41 218 45" stroke="#0B2E6E" stroke-width="1.35" stroke-linecap="round" opacity="0.72"/>
  <circle cx="177" cy="21" r="1.7" fill="#0B2E6E"/>
</svg>`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates the complete standalone A4 Landscape (297mm x 210mm) certificate HTML
 * matching the official NepalAI Completion Certificate layout.
 */
export function buildCertificateHtml(
  data: ResolvedCertificateData,
  qrDataUrl: string,
  lang: Language = 'en',
  originBase = ''
): string {
  const isNe = lang === 'ne';
  const base =
    originBase || (typeof window !== 'undefined' ? window.location.origin : 'https://nepalai.tech');
  const logoSrc = `${base}/nepalai-logo-light.png`;
  const markSrc = `${base}/nepalai-mark.png`;

  const motto = isNe
    ? 'सिक्नुहोस् &bull; बढ्नुहोस् &bull; हासिल गर्नुहोस्'
    : 'Learn &bull; Grow &bull; Achieve';
  const heading = isNe ? 'समापन प्रमाणपत्र' : 'Certificate of Completion';
  const certifyLead = isNe ? 'यो प्रमाणित गरिन्छ कि' : 'This is to certify that';
  const completedLead = isNe ? 'ले सफलतापूर्वक पूरा गर्नुभएको छ' : 'has successfully completed the';
  const subtitle = isNe
    ? `(${data.totalModules} अध्याय &bull; प्राप्तांक ${data.examScore}% &bull; ${escapeHtml(data.gradeLabelNe)})`
    : `(${data.totalModules} Modules &bull; Score ${data.examScore}% &bull; ${escapeHtml(data.gradeLabelEn)})`;
  const recognitionLine1 = isNe
    ? 'उहाँको लगनशीलता, अभ्यास र उत्कृष्ट प्रदर्शनको कदरस्वरूप।'
    : 'in recognition of their dedication and hard work.';
  const recognitionLine2 = isNe
    ? 'नेपालएआईसँगै निरन्तर सिक्नुहोस् र अझ ठूला सफलता हासिल गर्नुहोस्!'
    : 'Keep learning and achieving more with NepalAI!';
  const dateLabel = isNe ? 'सम्पन्न मिति' : 'Completion Date';
  const dateValue = isNe ? data.formattedDateNe : data.formattedDateEn;
  const idLabel = isNe ? 'प्रमाणपत्र आईडी' : 'Certificate ID';
  const verifyLabel = isNe ? 'प्रमाणपत्र प्रमाणित गर्नुहोस्' : 'Verify Certificate';
  const instructorRole = isNe ? data.instructor.roleNe : data.instructor.roleEn;
  const rightTagline = isNe
    ? 'स्मार्ट र जोडिएको<br/>संसारका लागि<br/>गुणस्तरीय शिक्षा'
    : 'Education for a<br/>Smarter, More<br/>Connected World';
  const sampleBanner = data.isSample
    ? `<div class="sample-stamp">${isNe ? 'नमूना प्रतिलिपि' : 'SAMPLE PREVIEW'}</div>`
    : '';

  const qrBlock = qrDataUrl
    ? `<img src="${qrDataUrl}" alt="Verify ${escapeHtml(data.certificateId)}" class="qr-img" />`
    : `<div class="qr-fallback">${escapeHtml(data.certificateId)}</div>`;

  return `<!DOCTYPE html>
<html lang="${isNe ? 'ne' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <title>NepalAI_Certificate_${escapeHtml(data.certificateId)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Manrope:wght@400;500;600;700&family=Mukta:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Outfit:wght@700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,500&display=swap" rel="stylesheet" />
  <style>
    @page { size: A4 landscape; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body {
      margin: 0;
      padding: 0;
      background: #e8f1fb;
      font-family: 'Manrope', 'Mukta', 'Noto Sans Devanagari', system-ui, sans-serif;
    }
    .page-wrap {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .cert {
      position: relative;
      width: 297mm;
      height: 210mm;
      background: #ffffff;
      border: 3px solid #60a9f8;
      border-radius: 18px;
      overflow: hidden;
      padding: 12mm 16mm 11mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 20px 55px rgba(10, 53, 114, 0.16);
    }
    @media print {
      html, body { background: #ffffff; }
      .page-wrap { padding: 0; min-height: auto; display: block; }
      .cert { border-radius: 14px; box-shadow: none; width: 297mm; height: 210mm; margin: 0; }
    }
    .wave-tl {
      position: absolute;
      top: 0; left: 0;
      width: 92mm; height: 64mm;
      pointer-events: none;
      z-index: 1;
    }
    .wave-br {
      position: absolute;
      bottom: 0; right: 0;
      width: 78mm; height: 42mm;
      pointer-events: none;
      z-index: 1;
    }
    .mtn-left {
      position: absolute;
      left: 0; bottom: 26mm;
      width: 112mm;
      opacity: 0.24;
      pointer-events: none;
      z-index: 1;
    }
    .mtn-right {
      position: absolute;
      right: 0; bottom: 22mm;
      width: 102mm;
      opacity: 0.22;
      pointer-events: none;
      z-index: 1;
    }
    .sample-stamp {
      position: absolute;
      top: 14mm;
      left: 16mm;
      z-index: 10;
      padding: 4px 10px;
      border-radius: 6px;
      border: 1.5px solid #0e63e5;
      background: rgba(235, 244, 255, 0.92);
      color: #0a3572;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.14em;
    }
    .top-bar {
      position: relative;
      z-index: 3;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: start;
      gap: 12px;
    }
    .brand-center {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 7px;
      padding-top: 2mm;
    }
    .brand-logo {
      height: 19mm;
      width: auto;
      object-fit: contain;
    }
    .motto-row {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #06357a;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.1em;
    }
    .motto-line {
      width: 22mm;
      height: 1.2px;
      background: #68adf8;
    }
    .top-tagline {
      text-align: right;
      font-family: 'Playfair Display', 'Noto Sans Devanagari', Georgia, serif;
      font-style: italic;
      font-size: 15px;
      line-height: 1.3;
      color: #06357a;
      padding-top: 2mm;
    }
    .tagline-swoosh {
      width: 34mm;
      height: 5mm;
      margin-left: auto;
      margin-top: 2px;
      display: block;
    }
    .body-center {
      position: relative;
      z-index: 3;
      text-align: center;
      margin-top: -1mm;
    }
    .cert-title {
      font-family: 'Playfair Display', 'Noto Sans Devanagari', Georgia, serif;
      font-size: 40px;
      font-weight: 700;
      color: #05337a;
      margin: 0 0 8px;
      letter-spacing: -0.01em;
      line-height: 1.1;
    }
    .cert-lead {
      font-size: 16.5px;
      color: #243b5a;
      font-weight: 500;
      margin: 0 0 5px;
    }
    .learner-name {
      font-family: 'Great Vibes', 'Playfair Display', 'Noto Sans Devanagari', Georgia, serif;
      font-size: ${data.nameFontSizePx}px;
      font-weight: 400;
      color: #05337a;
      line-height: 1.18;
      margin: 2px 0 4px;
      padding: 0 12px;
    }
    .diamond-rule {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 68%;
      margin: 4px auto 12px;
    }
    .diamond-line {
      flex: 1;
      height: 1.2px;
      background: linear-gradient(90deg, rgba(14,99,229,0.08), #2d84ec);
    }
    .diamond-line.right {
      background: linear-gradient(90deg, #2d84ec, rgba(14,99,229,0.08));
    }
    .diamond {
      width: 8px;
      height: 8px;
      background: #0e63e5;
      transform: rotate(45deg);
      flex-shrink: 0;
    }
    .course-title {
      font-family: 'Playfair Display', 'Noto Sans Devanagari', Georgia, serif;
      font-size: 27px;
      font-weight: 700;
      color: #05337a;
      margin: 6px 0 4px;
      line-height: 1.2;
    }
    .course-sub {
      font-size: 16px;
      color: #0e3f86;
      font-weight: 600;
      margin: 0 0 11px;
    }
    .recognition {
      font-size: 13.5px;
      line-height: 1.5;
      color: #274060;
      margin: 0 auto;
      max-width: 170mm;
    }
    .bottom-bar {
      position: relative;
      z-index: 3;
      display: grid;
      grid-template-columns: 44mm 1fr auto 1fr auto 1fr 56mm;
      align-items: center;
      gap: 8px;
      padding-top: 2mm;
    }
    .seal-wrap {
      width: 40mm;
      height: 44mm;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .meta-col {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
    }
    .meta-icon {
      width: 24px;
      height: 24px;
      color: #0e63e5;
      margin-bottom: 2px;
    }
    .meta-label {
      font-size: 11px;
      color: #3a5172;
      font-weight: 600;
    }
    .meta-val {
      font-size: 13px;
      color: #0a254e;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .v-divider {
      width: 1.2px;
      height: 24mm;
      background: #7db9fa;
    }
    .qr-img {
      width: 24mm;
      height: 24mm;
      border-radius: 6px;
      border: 1px solid #d2e4fa;
      padding: 2px;
      background: #ffffff;
    }
    .qr-fallback {
      width: 24mm;
      height: 24mm;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      font-size: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #0a254e;
    }
    .sig-col {
      text-align: center;
      padding: 0 4px;
    }
    .sig-svg-wrap {
      height: 15mm;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
    .sig-svg-wrap svg {
      height: 14mm;
      width: auto;
    }
    .sig-line {
      height: 1.4px;
      background: #173461;
      margin: 3px 0 6px;
    }
    .sig-name {
      font-size: 14px;
      font-weight: 800;
      color: #05337a;
      line-height: 1.2;
    }
    .sig-role {
      font-size: 10px;
      color: #385173;
      font-weight: 600;
      margin-top: 2px;
      line-height: 1.25;
    }
  </style>
</head>
<body>
  <div class="page-wrap">
    <div class="cert">
      ${sampleBanner}

      <!-- Top-left layered blue wave -->
      <svg class="wave-tl" viewBox="0 0 360 250" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M0 0H210C120 42 52 108 0 212V0Z" fill="#DCEEFF"/>
        <path d="M0 0H172C94 34 38 90 0 176V0Z" fill="#9BC9FB"/>
        <path d="M0 0H134C68 28 24 72 0 138V0Z" fill="#2A84EE"/>
        <path d="M0 0H92C44 20 14 54 0 98V0Z" fill="#0B54B8"/>
      </svg>

      <!-- Bottom-right layered blue wave -->
      <svg class="wave-br" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M300 160H18C136 142 228 92 300 0V160Z" fill="#D5E8FE"/>
        <path d="M300 160H96C190 140 252 96 300 28V160Z" fill="#63ACF8"/>
        <path d="M300 160H168C228 142 268 106 300 58V160Z" fill="#0E63E5"/>
      </svg>

      <!-- Subtle Himalayan peaks watermark left -->
      <svg class="mtn-left" viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 200L110 62L168 134L228 84L335 200H0Z" fill="#90C2F7"/>
        <path d="M110 62L138 112L116 105L96 126L82 110L110 62Z" fill="#FFFFFF"/>
        <path d="M0 200L68 122L126 178L192 128L280 200H0Z" fill="#C4E0FC" opacity="0.72"/>
      </svg>

      <!-- Subtle Himalayan peaks watermark right -->
      <svg class="mtn-right" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 200L165 92L232 146L298 48L400 165V200H40Z" fill="#90C2F7"/>
        <path d="M298 48L326 98L302 92L284 114L270 96L298 48Z" fill="#FFFFFF"/>
        <path d="M120 200L215 124L272 174L345 110L400 170V200H120Z" fill="#C4E0FC" opacity="0.72"/>
      </svg>

      <!-- Top Header -->
      <div class="top-bar">
        <div></div>
        <div class="brand-center">
          <img src="${logoSrc}" alt="NepalAI" class="brand-logo" />
          <div class="motto-row">
            <span class="motto-line"></span>
            <span>${motto}</span>
            <span class="motto-line"></span>
          </div>
        </div>
        <div class="top-tagline">
          <div>${rightTagline}</div>
          <svg class="tagline-swoosh" viewBox="0 0 140 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 16C44 2 96 2 136 12C94 6 46 8 4 16Z" fill="#59A5F8"/>
          </svg>
        </div>
      </div>

      <!-- Main Certificate Body -->
      <div class="body-center">
        <h1 class="cert-title">${heading}</h1>
        <p class="cert-lead">${certifyLead}</p>
        <div class="learner-name">${escapeHtml(data.recipientName)}</div>
        <div class="diamond-rule">
          <span class="diamond-line"></span>
          <span class="diamond"></span>
          <span class="diamond-line right"></span>
        </div>
        <p class="cert-lead" style="margin-bottom:2px;">${completedLead}</p>
        <h2 class="course-title">${escapeHtml(data.courseTitle)}</h2>
        <p class="course-sub">${subtitle}</p>
        <p class="recognition">${recognitionLine1}<br/>${recognitionLine2}</p>
      </div>

      <!-- Bottom Row: Seal, Date, ID, QR Code, Signature -->
      <div class="bottom-bar">
        <!-- Scalloped Blue Rosette Seal -->
        <div class="seal-wrap">
          <svg viewBox="0 0 160 176" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
            <path d="M52 120L36 170L60 156L72 172L82 124Z" fill="#1C73E8"/>
            <path d="M108 120L124 170L100 156L88 172L78 124Z" fill="#0F5ED0"/>
            <path d="M80 14L91 22L105 18L113 30L127 31L130 45L143 52L141 66L151 77L144 89L150 103L138 112L139 126L125 130L120 143L106 142L96 152L82 146L69 152L59 142L45 143L40 130L26 126L27 112L15 103L21 89L14 77L24 66L22 52L35 45L38 31L52 30L60 18L74 22L80 14Z" fill="#1670E8" stroke="#0B4BA8" stroke-width="1.5"/>
            <circle cx="80" cy="83" r="51" fill="#FFFFFF" stroke="#B7D6FA" stroke-width="3"/>
            <circle cx="80" cy="83" r="44" fill="none" stroke="#1E74E8" stroke-width="1.4" stroke-dasharray="2.5 2.5"/>
            <path d="M46 105C38 92 38 74 48 61M114 105C122 92 122 74 112 61" stroke="#6F7F95" stroke-width="2" stroke-linecap="round"/>
            <path d="M48 61L52 67M44 70L49 74M41 80L47 82M42 91L48 90M46 101L51 98" stroke="#6F7F95" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M112 61L108 67M116 70L111 74M119 80L113 82M118 91L112 90M114 101L109 98" stroke="#6F7F95" stroke-width="1.8" stroke-linecap="round"/>
            <image href="${markSrc}" x="52" y="54" width="56" height="32" preserveAspectRatio="xMidYMid meet" />
            <text x="80" y="101" text-anchor="middle" font-family="Outfit, sans-serif" font-size="13.5" font-weight="800" fill="#05337A">Nepal<tspan fill="#0E63E5">AI</tspan></text>
          </svg>
        </div>

        <div class="meta-col">
          <svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <div class="meta-label">${dateLabel}</div>
          <div class="meta-val">${escapeHtml(dateValue)}</div>
        </div>

        <div class="v-divider"></div>

        <div class="meta-col">
          <svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"/>
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
            <path d="m9.5 8 1.5 1.5L14.5 6"/>
          </svg>
          <div class="meta-label">${idLabel}</div>
          <div class="meta-val" style="font-family:ui-monospace,monospace;font-size:11.5px;">${escapeHtml(data.certificateId)}</div>
        </div>

        <div class="v-divider"></div>

        <div class="meta-col">
          ${qrBlock}
          <div class="meta-label" style="font-size:10px;color:#0a254e;font-weight:700;">${verifyLabel}</div>
        </div>

        <div class="sig-col">
          <div class="sig-svg-wrap">${PRAKASH_SUVEDI_SIGNATURE_SVG}</div>
          <div class="sig-line"></div>
          <div class="sig-name">${escapeHtml(data.instructor.name)}</div>
          <div class="sig-role">${escapeHtml(instructorRole)}</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}
