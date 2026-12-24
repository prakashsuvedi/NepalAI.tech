/**
 * Exact Bikram Sambat (BS) <-> Gregorian (AD) Calendar Engine (2000 BS – 2090 BS)
 * Also computes Nepal Fiscal Year (Shrawan–Ashadh), IRD tax filing countdowns,
 * and age / date differences in Nepal Standard Time (UTC+05:45).
 */

export const NEPALI_MONTHS_EN = [
  'Baisakh',
  'Jestha',
  'Ashadh',
  'Shrawan',
  'Bhadra',
  'Ashwin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
] as const;

export const NEPALI_MONTHS_NE = [
  'वैशाख',
  'जेठ',
  'असार',
  'साउन',
  'भदौ',
  'असोज',
  'कार्तिक',
  'मंसिर',
  'पुस',
  'माघ',
  'फागुन',
  'चैत',
] as const;

export const NEPALI_WEEKDAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const NEPALI_WEEKDAYS_NE = [
  'आइतबार',
  'सोमबार',
  'मंगलबार',
  'बुधबार',
  'बिहीबार',
  'शुक्रबार',
  'शनिबार',
] as const;

const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;

export function toNepaliDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)] ?? d);
}

/**
 * Standard Nepal Panchanga Bikram Sambat month lengths (2000 BS to 2090 BS).
 * Anchor: 2000-01-01 BS == 1943-04-14 AD (UTC epoch day count).
 */
export const BS_MONTH_DAYS: Record<number, readonly number[]> = {
  2000: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2001: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2002: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2003: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2004: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2005: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2006: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2007: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2008: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2009: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2010: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2011: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2012: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2013: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2014: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2015: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2016: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2017: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2018: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2019: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2020: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2021: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2022: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2023: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2024: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2025: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2026: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2027: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2028: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2029: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2030: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2031: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2032: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2033: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2034: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2035: [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2036: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2037: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2038: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2039: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2040: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2041: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2042: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2043: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2044: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2045: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2046: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2047: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2048: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2049: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2050: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2051: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2052: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2053: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2054: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2055: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2056: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2057: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2058: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2059: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2060: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2061: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2062: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  2063: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2064: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2065: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2066: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2067: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2068: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2069: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 31, 32, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 29, 31],
  2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2085: [31, 32, 31, 32, 30, 31, 30, 29, 30, 29, 30, 30],
  2086: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2087: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2088: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2089: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2090: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
};

const MIN_BS_YEAR = 2000;
const MAX_BS_YEAR = 2090;
// 2000-01-01 BS == 1943-04-14 AD
const BS_EPOCH_UTC_MS = Date.UTC(1943, 3, 14);
const MS_PER_DAY = 86_400_000;

export interface ConvertedNepaliDate {
  bsYear: number;
  bsMonth: number; // 1-12
  bsDay: number;
  bsMonthName: string;
  bsMonthNe: string;
  adYear: number;
  adMonth: number; // 1-12
  adDay: number;
  adIso: string; // YYYY-MM-DD
  bsIso: string; // YYYY-MM-DD
  weekdayIndex: number; // 0=Sun..6=Sat
  weekdayEn: string;
  weekdayNe: string;
  formattedBs: string; // e.g. २०८३ पुस ९ गते, बिहीबार
  formattedBsShortEn: string; // e.g. Poush 9, 2083 BS
  formattedAd: string; // e.g. Dec 24, 2026
  fiscalYearLabel: string; // e.g. FY 2083/84
  fiscalQuarter: string; // e.g. Q2 (Kartik–Poush)
}

export function getNepalTodayAdParts(nowInput: Date = new Date()): {
  adYear: number;
  adMonth: number;
  adDay: number;
  adIso: string;
} {
  // Nepal Standard Time = UTC+05:45 (20,700,000 ms)
  const npt = new Date(nowInput.getTime() + (5 * 60 + 45) * 60_000);
  const adYear = npt.getUTCFullYear();
  const adMonth = npt.getUTCMonth() + 1;
  const adDay = npt.getUTCDate();
  const adIso = `${adYear}-${String(adMonth).padStart(2, '0')}-${String(adDay).padStart(2, '0')}`;
  return { adYear, adMonth, adDay, adIso };
}

function buildFiscalMeta(bsYear: number, bsMonth: number): {
  fiscalYearLabel: string;
  fiscalQuarter: string;
} {
  // Nepal Fiscal Year begins on Shrawan 1 (month 4)
  const fyStart = bsMonth >= 4 ? bsYear : bsYear - 1;
  const fyEndShort = String((fyStart + 1) % 100).padStart(2, '0');
  const fiscalYearLabel = `FY ${fyStart}/${fyEndShort}`;

  let fiscalQuarter = 'Q4 (Baisakh–Ashadh)';
  if (bsMonth >= 4 && bsMonth <= 6) {
    fiscalQuarter = 'Q1 (Shrawan–Ashwin)';
  } else if (bsMonth >= 7 && bsMonth <= 9) {
    fiscalQuarter = 'Q2 (Kartik–Poush)';
  } else if (bsMonth >= 10 && bsMonth <= 12) {
    fiscalQuarter = 'Q3 (Magh–Chaitra)';
  }

  return { fiscalYearLabel, fiscalQuarter };
}

function formatAdHuman(adYear: number, adMonth: number, adDay: number): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[adMonth - 1] || 'Jan'} ${adDay}, ${adYear}`;
}

export function convertAdToBs(adYear: number, adMonth: number, adDay: number): ConvertedNepaliDate {
  const targetUtc = Date.UTC(adYear, adMonth - 1, adDay);
  const d = new Date(targetUtc);
  if (
    Number.isNaN(targetUtc) ||
    d.getUTCFullYear() !== adYear ||
    d.getUTCMonth() + 1 !== adMonth ||
    d.getUTCDate() !== adDay
  ) {
    throw new Error('Invalid Gregorian (AD) date.');
  }

  let remainingDays = Math.round((targetUtc - BS_EPOCH_UTC_MS) / MS_PER_DAY);
  if (remainingDays < 0) {
    throw new Error('Date is earlier than supported range (1943-04-14 AD / 2000-01-01 BS).');
  }

  let bsYear = MIN_BS_YEAR;
  let bsMonth = 1;
  let bsDay = 1;
  let resolved = false;

  for (let y = MIN_BS_YEAR; y <= MAX_BS_YEAR; y += 1) {
    const months = BS_MONTH_DAYS[y];
    const yearDays = months.reduce((sum, n) => sum + n, 0);
    if (remainingDays < yearDays) {
      bsYear = y;
      for (let m = 0; m < 12; m += 1) {
        if (remainingDays < months[m]) {
          bsMonth = m + 1;
          bsDay = remainingDays + 1;
          resolved = true;
          break;
        }
        remainingDays -= months[m];
      }
      break;
    }
    remainingDays -= yearDays;
  }

  if (!resolved) {
    throw new Error('Date exceeds supported range (up to 2090 BS).');
  }

  const weekdayIndex = d.getUTCDay();
  const bsMonthName = NEPALI_MONTHS_EN[bsMonth - 1];
  const bsMonthNe = NEPALI_MONTHS_NE[bsMonth - 1];
  const weekdayEn = NEPALI_WEEKDAYS_EN[weekdayIndex];
  const weekdayNe = NEPALI_WEEKDAYS_NE[weekdayIndex];
  const { fiscalYearLabel, fiscalQuarter } = buildFiscalMeta(bsYear, bsMonth);

  return {
    bsYear,
    bsMonth,
    bsDay,
    bsMonthName,
    bsMonthNe,
    adYear,
    adMonth,
    adDay,
    adIso: `${adYear}-${String(adMonth).padStart(2, '0')}-${String(adDay).padStart(2, '0')}`,
    bsIso: `${bsYear}-${String(bsMonth).padStart(2, '0')}-${String(bsDay).padStart(2, '0')}`,
    weekdayIndex,
    weekdayEn,
    weekdayNe,
    formattedBs: `${toNepaliDigits(bsYear)} ${bsMonthNe} ${toNepaliDigits(bsDay)} गते`,
    formattedBsShortEn: `${bsMonthName} ${bsDay}, ${bsYear} BS`,
    formattedAd: formatAdHuman(adYear, adMonth, adDay),
    fiscalYearLabel,
    fiscalQuarter,
  };
}

export function convertBsToAd(bsYear: number, bsMonth: number, bsDay: number): ConvertedNepaliDate {
  const months = BS_MONTH_DAYS[bsYear];
  if (!months) {
    throw new Error(`Unsupported BS year ${bsYear}. Supported range is ${MIN_BS_YEAR}–${MAX_BS_YEAR} BS.`);
  }
  if (bsMonth < 1 || bsMonth > 12) {
    throw new Error('BS month must be between 1 and 12.');
  }
  const maxDaysInMonth = months[bsMonth - 1];
  if (bsDay < 1 || bsDay > maxDaysInMonth) {
    throw new Error(`${NEPALI_MONTHS_EN[bsMonth - 1]} ${bsYear} BS only has ${maxDaysInMonth} days.`);
  }

  let totalDays = 0;
  for (let y = MIN_BS_YEAR; y < bsYear; y += 1) {
    totalDays += BS_MONTH_DAYS[y].reduce((sum, n) => sum + n, 0);
  }
  for (let m = 0; m < bsMonth - 1; m += 1) {
    totalDays += months[m];
  }
  totalDays += bsDay - 1;

  const targetDate = new Date(BS_EPOCH_UTC_MS + totalDays * MS_PER_DAY);
  return convertAdToBs(
    targetDate.getUTCFullYear(),
    targetDate.getUTCMonth() + 1,
    targetDate.getUTCDate()
  );
}

export function getTodayNepaliDate(nowInput: Date = new Date()): ConvertedNepaliDate {
  const { adYear, adMonth, adDay } = getNepalTodayAdParts(nowInput);
  return convertAdToBs(adYear, adMonth, adDay);
}

export interface ExactAgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  nextBirthdayAdIso: string;
  daysUntilNextBirthday: number;
}

export function calculateAgeAndSpan(fromAdIso: string, toAdIso?: string): ExactAgeBreakdown | null {
  const parseIso = (iso: string): { y: number; m: number; d: number } | null => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
    if (!match) return null;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    const utc = Date.UTC(y, m - 1, d);
    const dt = new Date(utc);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() + 1 !== m || dt.getUTCDate() !== d) return null;
    return { y, m, d };
  };

  const start = parseIso(fromAdIso);
  const endParts = toAdIso ? parseIso(toAdIso) : (() => {
    const t = getNepalTodayAdParts();
    return { y: t.adYear, m: t.adMonth, d: t.adDay };
  })();

  if (!start || !endParts) return null;

  const startMs = Date.UTC(start.y, start.m - 1, start.d);
  const endMs = Date.UTC(endParts.y, endParts.m - 1, endParts.d);
  if (endMs < startMs) return null;

  let years = endParts.y - start.y;
  let months = endParts.m - start.m;
  let days = endParts.d - start.d;

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(Date.UTC(endParts.y, endParts.m - 1, 0)).getUTCDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Next birthday from endParts
  let nextBdayYear = endParts.y;
  let nextBdayMs = Date.UTC(nextBdayYear, start.m - 1, start.d);
  if (nextBdayMs < endMs) {
    nextBdayYear += 1;
    nextBdayMs = Date.UTC(nextBdayYear, start.m - 1, start.d);
  }
  const nextBdayDate = new Date(nextBdayMs);
  const nextBirthdayAdIso = `${nextBdayDate.getUTCFullYear()}-${String(nextBdayDate.getUTCMonth() + 1).padStart(2, '0')}-${String(nextBdayDate.getUTCDate()).padStart(2, '0')}`;

  return {
    years,
    months,
    days,
    totalDays: Math.round((endMs - startMs) / MS_PER_DAY),
    nextBirthdayAdIso,
    daysUntilNextBirthday: Math.round((nextBdayMs - endMs) / MS_PER_DAY),
  };
}

export interface NepalTaxDeadlineItem {
  id: string;
  titleEn: string;
  titleNe: string;
  bsDateLabel: string;
  adDateIso: string;
  daysLeft: number;
  urgency: 'soon' | 'upcoming' | 'later';
  category: 'Monthly VAT & TDS' | 'Advance Tax Installment' | 'Annual Return';
}

/**
 * Computes upcoming IRD Nepal statutory filing & TDS deadlines relative to today's BS date.
 */
export function getUpcomingNepalTaxDeadlines(nowInput: Date = new Date()): NepalTaxDeadlineItem[] {
  const today = getTodayNepaliDate(nowInput);
  const todayMs = Date.UTC(today.adYear, today.adMonth - 1, today.adDay);

  const items: Array<{
    id: string;
    bsYear: number;
    bsMonth: number;
    bsDay: number;
    titleEn: string;
    titleNe: string;
    category: NepalTaxDeadlineItem['category'];
  }> = [];

  // 1. Monthly VAT & Withholding TDS deadline (25th of next BS month, or 25th of current if <= 25)
  const vatMonth = today.bsDay <= 25 ? today.bsMonth : today.bsMonth === 12 ? 1 : today.bsMonth + 1;
  const vatYear = today.bsDay <= 25 ? today.bsYear : today.bsMonth === 12 ? today.bsYear + 1 : today.bsYear;
  const prevMonthIdx = vatMonth === 1 ? 11 : vatMonth - 2;
  items.push({
    id: 'monthly-vat-tds',
    bsYear: vatYear,
    bsMonth: vatMonth,
    bsDay: 25,
    titleEn: `${NEPALI_MONTHS_EN[prevMonthIdx]} Monthly VAT & e-TDS Filing`,
    titleNe: `${NEPALI_MONTHS_NE[prevMonthIdx]} महिनाको मासिक भ्याट र e-TDS दाखिला`,
    category: 'Monthly VAT & TDS',
  });

  // 2. Fiscal Year Advance Tax Installments & Annual Return
  const fyStart = today.bsMonth >= 4 ? today.bsYear : today.bsYear - 1;
  const statutoryEvents: Array<{
    id: string;
    bsYear: number;
    bsMonth: number;
    bsDay: number;
    titleEn: string;
    titleNe: string;
    category: NepalTaxDeadlineItem['category'];
  }> = [
    {
      id: 'annual-ird-return',
      bsYear: fyStart,
      bsMonth: 6, // Ashwin 30 (D-01 / D-03 deadline)
      bsDay: BS_MONTH_DAYS[fyStart]?.[5] || 30,
      titleEn: `Annual Income Tax Return (D-01 / D-03) for FY ${fyStart - 1}/${String(fyStart % 100).padStart(2, '0')}`,
      titleNe: `आ.व. ${toNepaliDigits(fyStart - 1)}/${toNepaliDigits(fyStart % 100)} को वार्षिक आयकर विवरण`,
      category: 'Annual Return',
    },
    {
      id: 'installment-1-poush',
      bsYear: fyStart,
      bsMonth: 9, // Poush End (40% Advance Tax Installment)
      bsDay: BS_MONTH_DAYS[fyStart]?.[8] || 29,
      titleEn: 'First Advance Tax Installment (40% by Poush End)',
      titleNe: 'पहिलो किस्ता अग्रिम आयकर (पुस मसान्तभित्र ४०%)',
      category: 'Advance Tax Installment',
    },
    {
      id: 'installment-2-chaitra',
      bsYear: fyStart + 1,
      bsMonth: 12, // Chaitra End (actually belongs to same FY year = fyStart, month 12!)
      bsDay: 30,
      titleEn: 'Placeholder',
      titleNe: 'Placeholder',
      category: 'Advance Tax Installment',
    },
  ];
  // Fix Chaitra (month 12 of fyStart) and Ashadh (month 3 of fyStart + 1)
  statutoryEvents[2] = {
    id: 'installment-2-chaitra',
    bsYear: fyStart,
    bsMonth: 12,
    bsDay: BS_MONTH_DAYS[fyStart]?.[11] || 30,
    titleEn: 'Second Advance Tax Installment (70% by Chaitra End)',
    titleNe: 'दोस्रो किस्ता अग्रिम आयकर (चैत मसान्तभित्र ७०%)',
    category: 'Advance Tax Installment',
  };
  statutoryEvents.push({
    id: 'installment-3-ashadh',
    bsYear: fyStart + 1,
    bsMonth: 3,
    bsDay: BS_MONTH_DAYS[fyStart + 1]?.[2] || 31,
    titleEn: 'Third Advance Tax Installment (100% by Ashadh End)',
    titleNe: 'अन्तिम किस्ता अग्रिम आयकर (असार मसान्तभित्र १००%)',
    category: 'Advance Tax Installment',
  });

  // Also include next FY Ashwin & Poush in case we're late in the current FY
  statutoryEvents.push({
    id: 'next-fy-annual-return',
    bsYear: fyStart + 1,
    bsMonth: 6,
    bsDay: BS_MONTH_DAYS[fyStart + 1]?.[5] || 30,
    titleEn: `Next FY Annual Tax Return (Ashwin End ${fyStart + 1})`,
    titleNe: `आगामी वार्षिक आयकर विवरण दाखिला (${toNepaliDigits(fyStart + 1)} असोज मसान्त)`,
    category: 'Annual Return',
  });

  for (const ev of statutoryEvents) {
    if (BS_MONTH_DAYS[ev.bsYear]) {
      items.push(ev);
    }
  }

  const resolved: NepalTaxDeadlineItem[] = [];
  for (const item of items) {
    try {
      const conv = convertBsToAd(item.bsYear, item.bsMonth, item.bsDay);
      const evMs = Date.UTC(conv.adYear, conv.adMonth - 1, conv.adDay);
      const daysLeft = Math.round((evMs - todayMs) / MS_PER_DAY);
      if (daysLeft < 0) continue;
      resolved.push({
        id: item.id,
        titleEn: item.titleEn,
        titleNe: item.titleNe,
        bsDateLabel: `${conv.bsMonthName} ${conv.bsDay}, ${conv.bsYear} BS`,
        adDateIso: conv.adIso,
        daysLeft,
        urgency: daysLeft <= 10 ? 'soon' : daysLeft <= 35 ? 'upcoming' : 'later',
        category: item.category,
      });
    } catch {
      // Skip unsupported overflow dates
    }
  }

  return resolved.sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 4);
}
