import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  CalendarDays,
  Clock,
  Coins,
  Copy,
  Check,
  Landmark,
  Share2,
  Sprout,
  ArrowRight,
  Calculator,
  UserCheck,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  BS_MONTH_DAYS,
  calculateAgeAndSpan,
  convertAdToBs,
  convertBsToAd,
  ConvertedNepaliDate,
  getNepalTodayAdParts,
  getTodayNepaliDate,
  getUpcomingNepalTaxDeadlines,
  NEPALI_MONTHS_EN,
  NEPALI_MONTHS_NE,
  toNepaliDigits,
} from '../../utils/nepaliDateEngine';
import { fetchSharedJson } from '../../utils/officialFeedsClient';
import { ShareResultModal } from '../ui/ShareResultModal';
import {
  buildToolShareUrl,
  readEnumParam,
  readShareSearchParams,
  ViralSharePayload,
} from '../../utils/shareResultCards';

export interface NepaliDateCalendarTerminalProps {
  theme?: ThemeMode;
  language?: Language;
  onNavigateToolTab?: (tab: string) => void;
}

interface MorningRatesSnapshot {
  usdSell: number;
  usdBuy: number;
  eurMid: number;
  audMid: number;
  inrSell100: number;
  gold24kTola: number;
  gold22kTola: number;
  silverTola: number;
  tomatoPriceKg: number;
  potatoPriceKg: number;
  onionPriceKg: number;
  isLiveForex: boolean;
  isLiveBullion: boolean;
  isLiveKalimati: boolean;
}

const DEFAULT_SNAPSHOT: MorningRatesSnapshot = {
  usdSell: 135.9,
  usdBuy: 135.3,
  eurMid: 144.48,
  audMid: 88.98,
  inrSell100: 160.15,
  gold24kTola: 248100,
  gold22kTola: 247400,
  silverTola: 3180,
  tomatoPriceKg: 65,
  potatoPriceKg: 50,
  onionPriceKg: 85,
  isLiveForex: false,
  isLiveBullion: false,
  isLiveKalimati: false,
};

function parseBsIsoParts(raw: string | null): { y: number; m: number; d: number } | null {
  if (!raw) return null;
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(raw.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (!BS_MONTH_DAYS[year] || month < 1 || month > 12) return null;
  const maxDay = BS_MONTH_DAYS[year][month - 1];
  if (day < 1 || day > maxDay) return null;
  return { y: year, m: month, d: day };
}

function isValidAdIso(raw: string | null): raw is string {
  if (!raw) return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (y < 1944 || y > 2033) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() + 1 === m && dt.getUTCDate() === d;
}

export const NepaliDateCalendarTerminal: React.FC<NepaliDateCalendarTerminalProps> = ({
  theme = 'dark',
  language = 'ne',
  onNavigateToolTab,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const today = useMemo(() => getTodayNepaliDate(), []);
  const todayAdParts = useMemo(() => getNepalTodayAdParts(), []);
  const deadlines = useMemo(() => getUpcomingNepalTaxDeadlines(), []);

  const initialParams = useMemo(() => readShareSearchParams(), []);

  const [mode, setMode] = useState<'ad2bs' | 'bs2ad'>(() =>
    readEnumParam(initialParams, 'mode', ['ad2bs', 'bs2ad'] as const, 'ad2bs')
  );

  const [adInputIso, setAdInputIso] = useState<string>(() => {
    const adParam = initialParams.get('ad');
    return isValidAdIso(adParam) ? adParam : todayAdParts.adIso;
  });

  const initialBs = useMemo(() => {
    const parsed = parseBsIsoParts(initialParams.get('bs'));
    return parsed || { y: today.bsYear, m: today.bsMonth, d: today.bsDay };
  }, [initialParams, today.bsYear, today.bsMonth, today.bsDay]);

  const [bsYear, setBsYear] = useState<number>(initialBs.y);
  const [bsMonth, setBsMonth] = useState<number>(initialBs.m);
  const [bsDay, setBsDay] = useState<number>(initialBs.d);

  // Age calculator input (AD ISO)
  const [birthDateAd, setBirthDateAd] = useState<string>(() => {
    const dob = initialParams.get('dob');
    return isValidAdIso(dob) ? dob : '1998-05-15';
  });

  const [copiedKey, setCopiedKey] = useState<string>('');
  const [sharePayload, setSharePayload] = useState<ViralSharePayload | null>(null);
  const [snapshot, setSnapshot] = useState<MorningRatesSnapshot>(DEFAULT_SNAPSHOT);
  const [loadingFeeds, setLoadingFeeds] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    const loadFeeds = async () => {
      setLoadingFeeds(true);
      try {
        const [fxData, bullionData, marketData] = await Promise.all([
          fetchSharedJson<any>('/api/forex/nrb'),
          fetchSharedJson<any>('/api/bullion/fenegosida'),
          fetchSharedJson<any>('/api/market/kalimati'),
        ]);
        if (!active) return;

        setSnapshot((prev) => ({
          usdSell: Number(fxData?.rates?.USD?.sell) || prev.usdSell,
          usdBuy: Number(fxData?.rates?.USD?.buy) || prev.usdBuy,
          eurMid: Number(fxData?.rates?.EUR?.mid) || prev.eurMid,
          audMid: Number(fxData?.rates?.AUD?.mid) || prev.audMid,
          inrSell100: Number(fxData?.rates?.INR?.sell) || prev.inrSell100,
          gold24kTola: Number(bullionData?.rates?.chhapawalGoldPerTola) || prev.gold24kTola,
          gold22kTola: Number(bullionData?.rates?.tejabiGoldPerTola) || prev.gold22kTola,
          silverTola: Number(bullionData?.rates?.silverPerTola) || prev.silverTola,
          tomatoPriceKg: Number(marketData?.featuredRates?.tomato_big?.pricePerKg) || prev.tomatoPriceKg,
          potatoPriceKg: Number(marketData?.featuredRates?.potato_red?.pricePerKg) || prev.potatoPriceKg,
          onionPriceKg: Number(marketData?.featuredRates?.onion_dry?.pricePerKg) || prev.onionPriceKg,
          isLiveForex: Boolean(fxData?.live || fxData?.isLive),
          isLiveBullion: Boolean(bullionData?.live),
          isLiveKalimati: Boolean(marketData?.live),
        }));
      } finally {
        if (active) setLoadingFeeds(false);
      }
    };
    void loadFeeds();
    return () => {
      active = false;
    };
  }, []);

  const maxDaysForSelectedBsMonth = BS_MONTH_DAYS[bsYear]?.[bsMonth - 1] || 30;
  const clampedBsDay = Math.min(bsDay, maxDaysForSelectedBsMonth);

  const conversionResult: { data: ConvertedNepaliDate | null; error: string | null } = useMemo(() => {
    try {
      if (mode === 'ad2bs') {
        const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(adInputIso);
        if (!parts) return { data: null, error: isNe ? 'मान्य अंग्रेजी मिति छान्नुहोस्।' : 'Select a valid Gregorian date.' };
        const res = convertAdToBs(Number(parts[1]), Number(parts[2]), Number(parts[3]));
        return { data: res, error: null };
      }
      const res = convertBsToAd(bsYear, bsMonth, clampedBsDay);
      return { data: res, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : isNe ? 'मिति रूपान्तरण त्रुटि' : 'Conversion error',
      };
    }
  }, [mode, adInputIso, bsYear, bsMonth, clampedBsDay, isNe]);

  const birthBsResult = useMemo(() => {
    try {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDateAd);
      if (!m) return null;
      return convertAdToBs(Number(m[1]), Number(m[2]), Number(m[3]));
    } catch {
      return null;
    }
  }, [birthDateAd]);

  const ageBreakdown = useMemo(() => calculateAgeAndSpan(birthDateAd, todayAdParts.adIso), [birthDateAd, todayAdParts.adIso]);

  const handleCopyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleApplyToday = () => {
    setAdInputIso(todayAdParts.adIso);
    setBsYear(today.bsYear);
    setBsMonth(today.bsMonth);
    setBsDay(today.bsDay);
  };

  const handleApplyFyStart = () => {
    const fyStartYear = today.bsMonth >= 4 ? today.bsYear : today.bsYear - 1;
    const conv = convertBsToAd(fyStartYear, 4, 1);
    setMode('bs2ad');
    setBsYear(fyStartYear);
    setBsMonth(4);
    setBsDay(1);
    setAdInputIso(conv.adIso);
  };

  const handleApplyNewYear = () => {
    const nextBsYear = today.bsYear + 1;
    if (!BS_MONTH_DAYS[nextBsYear]) return;
    const conv = convertBsToAd(nextBsYear, 1, 1);
    setMode('bs2ad');
    setBsYear(nextBsYear);
    setBsMonth(1);
    setBsDay(1);
    setAdInputIso(conv.adIso);
  };

  const handleOpenShareCard = () => {
    const res = conversionResult.data || today;
    const url = buildToolShareUrl('nepali-date', {
      mode,
      ad: res.adIso,
      bs: res.bsIso,
    });
    setSharePayload({
      toolSlug: 'nepali-date',
      kicker: `Today in Nepal · ${res.fiscalYearLabel} · ${res.fiscalQuarter}`,
      title: `${res.formattedBs} (${res.weekdayNe})`,
      subtitle: `${res.formattedBsShortEn} · ${res.formattedAd} (${res.weekdayEn})`,
      heroLabel: mode === 'ad2bs' ? 'BIKRAM SAMBAT DATE' : 'GREGORIAN (AD) DATE',
      heroValue: mode === 'ad2bs' ? `${res.bsMonthName} ${res.bsDay}, ${res.bsYear} BS` : res.formattedAd,
      heroBadge: `USD Sell: रू ${snapshot.usdSell.toFixed(2)} · 24K Gold: रू ${snapshot.gold24kTola.toLocaleString('en-IN')}/Tola`,
      metrics: [
        { label: 'Bikram Sambat (नेपाली मिति)', value: res.formattedBs, accent: 'positive' },
        { label: 'Gregorian Date (अंग्रेजी मिति)', value: `${res.formattedAd} (${res.weekdayEn})` },
        { label: 'Nepal Fiscal Year', value: `${res.fiscalYearLabel} · ${res.fiscalQuarter}` },
        {
          label: 'Next IRD Deadline',
          value: deadlines[0] ? `${deadlines[0].daysLeft}d left (${deadlines[0].bsDateLabel})` : res.bsIso,
          accent: 'warning',
        },
      ],
      footnote: 'Exact Nepal Panchanga BS-AD Engine (2000–2090 BS) in UTC+05:45 NST',
      shareUrl: url,
      fileNameBase: `nepalai-date-${res.bsIso}`,
      embedTitle: 'Nepali Date Converter (BS to AD) & Today in Nepal',
      captionEn: `Today in Nepal: ${res.formattedBsShortEn} (${res.formattedAd}, ${res.weekdayEn}) · ${res.fiscalYearLabel}.\nUSD/NPR: ${snapshot.usdSell.toFixed(2)} | 24K Gold: NPR ${snapshot.gold24kTola.toLocaleString('en-IN')}/tola.\n\nConvert any BS-AD date (2000–2090 BS) & track IRD tax deadlines:\n${url}\n\n#NepaliDate #BikramSambat #NepalAI`,
      captionNe: `आजको नेपाली मिति: ${res.formattedBs} (${res.weekdayNe}) · ${res.fiscalYearLabel}\nअंग्रेजी मिति: ${res.formattedAd}\nडलर: रू ${snapshot.usdSell.toFixed(2)} | छापावाल सुन: रू ${snapshot.gold24kTola.toLocaleString('en-IN')}/तोला\n\nकुनै पनि वि.सं. र ई.सं. मिति रूपान्तरण र कर म्याद हेर्न:\n${url}\n\n#NepaliDate #NepalCalendar #NepalAI`,
    });
  };

  const bsYearOptions = useMemo(() => {
    const yrs: number[] = [];
    for (let y = 2090; y >= 2000; y -= 1) yrs.push(y);
    return yrs;
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Primary Banner: Today in Nepal (Hero Display Card) */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 ${
          isDark
            ? 'border-blue-300/[0.16] bg-[#0B172E] text-slate-100'
            : 'border-[#CFE1F9] bg-white text-[#0A254E] shadow-xs'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium ${isDark ? 'text-blue-200/80' : 'text-slate-600'}`}>
              <CalendarDays className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{isNe ? 'आजको नेपाल मिति र आर्थिक पात्रो' : 'Today in Nepal · Nepal Standard Time (UTC+05:45)'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{today.fiscalYearLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{today.fiscalQuarter}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
              {today.formattedBs}, {today.weekdayNe}
            </h3>

            <p className={`text-sm font-mono tabular-nums ${isDark ? 'text-blue-100/80' : 'text-slate-700'}`}>
              {today.formattedBsShortEn} ({today.bsIso}) <span aria-hidden="true">·</span> {today.formattedAd} ({today.weekdayEn})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleCopyText('hero', `${today.formattedBs}, ${today.weekdayNe} (${today.formattedAd})`)}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                isDark
                  ? 'border-blue-300/20 bg-white/[0.05] hover:bg-white/[0.1] text-white'
                  : 'border-[#CFE1F9] bg-[#F4F8FE] hover:bg-[#E7F0FD] text-[#0A3572]'
              }`}
            >
              {copiedKey === 'hero' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              <span>{copiedKey === 'hero' ? (isNe ? 'कपी भयो' : 'Copied') : isNe ? 'आजको मिति कपी' : 'Copy Date'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenShareCard}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <Share2 className="h-4 w-4" />
              <span>{isNe ? 'मिति कार्ड सेयर' : 'Share Date Card'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Bidirectional BS <-> AD Converter & Exact Age Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Bidirectional Date Converter */}
        <div
          className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-5 ${
            isDark
              ? 'border-white/[0.09] bg-[#0B1120] text-slate-100'
              : 'border-[#E4E2DC] bg-white text-slate-950'
          }`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base sm:text-lg font-bold font-display">
                  {isNe ? 'विक्रम संवत् ↔ ईश्वी संवत् रूपान्तरक' : 'Bikram Sambat (BS) ↔ Gregorian (AD) Converter'}
                </h4>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {isNe
                    ? 'वि.सं. २००० देखि २०९० (सन् १९४३–२०३४) सम्म शतप्रतिशत सटीक पात्रो'
                    : 'Exact Nepal Panchanga lookup covering 2000 BS – 2090 BS (1943 – 2034 AD)'}
                </p>
              </div>

              <div
                className={`flex items-center gap-1 p-1 rounded-xl border ${
                  isDark ? 'bg-[#070B15] border-white/[0.1]' : 'bg-stone-100 border-[#E4E2DC]'
                }`}
                role="tablist"
                aria-label="Conversion direction"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'ad2bs'}
                  onClick={() => setMode('ad2bs')}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                    mode === 'ad2bs'
                      ? 'bg-[#0E63E5] text-white'
                      : isDark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <span>AD → BS</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'bs2ad'}
                  onClick={() => setMode('bs2ad')}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                    mode === 'bs2ad'
                      ? 'bg-[#0E63E5] text-white'
                      : isDark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <span>BS → AD</span>
                </button>
              </div>
            </div>

            {mode === 'ad2bs' ? (
              <div className="space-y-2">
                <label
                  htmlFor="nepali-date-ad-input"
                  className={`block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}
                >
                  {isNe ? 'अंग्रेजी मिति छान्नुहोस् (ई.सं.):' : 'Select Gregorian Date (AD):'}
                </label>
                <input
                  id="nepali-date-ad-input"
                  type="date"
                  min="1943-04-14"
                  max="2034-04-13"
                  value={adInputIso}
                  onChange={(e) => setAdInputIso(e.target.value)}
                  className={`w-full min-h-[44px] rounded-xl border px-3.5 text-sm font-mono tabular-nums ${
                    isDark
                      ? 'border-white/15 bg-[#060A14] text-white'
                      : 'border-slate-300 bg-[#F8FAFC] text-slate-950'
                  }`}
                />
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="bs-year-select" className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {isNe ? 'साल (BS)' : 'Year (BS)'}
                  </label>
                  <select
                    id="bs-year-select"
                    value={bsYear}
                    onChange={(e) => setBsYear(Number(e.target.value))}
                    className={`w-full min-h-[44px] rounded-xl border px-3 text-sm font-mono tabular-nums ${
                      isDark
                        ? 'border-white/15 bg-[#060A14] text-white'
                        : 'border-slate-300 bg-[#F8FAFC] text-slate-950'
                    }`}
                  >
                    {bsYearOptions.map((y) => (
                      <option key={y} value={y}>
                        {isNe ? `${y} (${toNepaliDigits(y)})` : y}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="bs-month-select" className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {isNe ? 'महिना' : 'Month'}
                  </label>
                  <select
                    id="bs-month-select"
                    value={bsMonth}
                    onChange={(e) => setBsMonth(Number(e.target.value))}
                    className={`w-full min-h-[44px] rounded-xl border px-3 text-sm ${
                      isDark
                        ? 'border-white/15 bg-[#060A14] text-white'
                        : 'border-slate-300 bg-[#F8FAFC] text-slate-950'
                    }`}
                  >
                    {NEPALI_MONTHS_EN.map((mName, idx) => (
                      <option key={mName} value={idx + 1}>
                        {idx + 1}. {isNe ? `${NEPALI_MONTHS_NE[idx]} (${mName})` : mName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="bs-day-select" className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {isNe ? 'गते' : 'Day'}
                  </label>
                  <select
                    id="bs-day-select"
                    value={clampedBsDay}
                    onChange={(e) => setBsDay(Number(e.target.value))}
                    className={`w-full min-h-[44px] rounded-xl border px-3 text-sm font-mono tabular-nums ${
                      isDark
                        ? 'border-white/15 bg-[#060A14] text-white'
                        : 'border-slate-300 bg-[#F8FAFC] text-slate-950'
                    }`}
                  >
                    {Array.from({ length: maxDaysForSelectedBsMonth }, (_, idx) => idx + 1).map((d) => (
                      <option key={d} value={d}>
                        {isNe ? `${d} (${toNepaliDigits(d)} गते)` : d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleApplyToday}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200'
                    : 'border-slate-200 bg-stone-50 hover:bg-stone-100 text-slate-800'
                }`}
              >
                {isNe ? 'आजको मिति' : 'Reset to Today'}
              </button>
              <button
                type="button"
                onClick={handleApplyFyStart}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200'
                    : 'border-slate-200 bg-stone-50 hover:bg-stone-100 text-slate-800'
                }`}
              >
                {isNe ? 'आर्थिक वर्ष सुरु (साउन १)' : 'Nepal FY Start (Shrawan 1)'}
              </button>
              <button
                type="button"
                onClick={handleApplyNewYear}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200'
                    : 'border-slate-200 bg-stone-50 hover:bg-stone-100 text-slate-800'
                }`}
              >
                {isNe ? `नयाँ वर्ष ${toNepaliDigits(today.bsYear + 1)} वैशाख १` : `New Year ${today.bsYear + 1} BS`}
              </button>
            </div>
          </div>

          {/* Converted Result Surface (Clean Flat Border, Tabular Figures) */}
          {conversionResult.error ? (
            <div className={`p-4 rounded-xl border text-xs font-medium ${isDark ? 'border-rose-500/40 bg-rose-950/30 text-rose-200' : 'border-rose-300 bg-rose-50 text-rose-800'}`}>
              {conversionResult.error}
            </div>
          ) : conversionResult.data ? (
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                isDark ? 'border-blue-300/20 bg-[#071124]' : 'border-[#CFE1F9] bg-[#F5F9FF]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0E63E5] dark:text-[#60A5FA]">
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isNe ? 'रूपान्तरित नतिजा' : 'Exact Calendar Conversion'}</span>
                </span>
                <span className="font-medium tabular-nums">
                  {conversionResult.data.fiscalYearLabel} · {conversionResult.data.fiscalQuarter}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {isNe ? 'विक्रम संवत् (BS)' : 'Bikram Sambat (BS)'}
                  </div>
                  <div className="text-xl font-extrabold tracking-tight font-display mt-0.5">
                    {conversionResult.data.formattedBs}
                  </div>
                  <div className="text-xs font-numeric font-medium text-[#0E63E5] dark:text-[#60A5FA] mt-0.5">
                    {conversionResult.data.formattedBsShortEn} ({conversionResult.data.bsIso})
                  </div>
                </div>

                <div>
                  <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {isNe ? 'ईश्वी संवत् र बार (AD)' : 'Gregorian Date & Weekday'}
                  </div>
                  <div className="text-xl font-extrabold font-numeric mt-0.5">
                    {conversionResult.data.formattedAd}
                  </div>
                  <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {conversionResult.data.weekdayNe} · {conversionResult.data.weekdayEn} ({conversionResult.data.adIso})
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Right 5 Cols: Exact Age & Birthday Calculator */}
        <div
          className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${
            isDark
              ? 'border-white/[0.09] bg-[#0B1120] text-slate-100'
              : 'border-[#E4E2DC] bg-white text-slate-950'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-base sm:text-lg font-bold font-display">
                  {isNe ? 'सटीक उमेर र जन्ममिति हिसाब' : 'Exact Age & BS Birthday Calculator'}
                </h4>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {isNe
                    ? 'अंग्रेजी जन्ममितिबाट वि.सं. मिति र सटीक उमेर निकाल्नुहोस्'
                    : 'Find exact age, total days lived, and BS birth date'}
                </p>
              </div>
              <UserCheck className="h-5 w-5 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
            </div>

            <div>
              <label
                htmlFor="nepali-dob-ad-input"
                className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}
              >
                {isNe ? 'जन्ममिति (अंग्रेजी / AD):' : 'Date of Birth (AD):'}
              </label>
              <input
                id="nepali-dob-ad-input"
                type="date"
                min="1943-04-14"
                max={todayAdParts.adIso}
                value={birthDateAd}
                onChange={(e) => setBirthDateAd(e.target.value)}
                className={`w-full min-h-[44px] rounded-xl border px-3.5 text-sm font-numeric font-medium ${
                  isDark
                    ? 'border-white/15 bg-[#060A14] text-white'
                    : 'border-slate-300 bg-[#F8FAFC] text-slate-950'
                }`}
              />
            </div>

            {ageBreakdown ? (
              <div className="space-y-3 pt-1">
                <div
                  className={`rounded-xl border p-4 ${
                    isDark ? 'border-white/[0.08] bg-[#070B15]' : 'border-slate-200 bg-stone-50'
                  }`}
                >
                  <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {isNe ? 'हालको सटीक उमेर' : 'Exact Chronological Age'}
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold font-numeric mt-1">
                    {ageBreakdown.years} {isNe ? 'वर्ष' : 'yrs'}, {ageBreakdown.months} {isNe ? 'महिना' : 'mos'}, {ageBreakdown.days}{' '}
                    {isNe ? 'दिन' : 'days'}
                  </div>
                  {birthBsResult && (
                    <div className="text-xs text-[#0E63E5] dark:text-[#60A5FA] mt-1.5 font-medium">
                      {isNe ? 'वि.सं. जन्ममिति:' : 'BS Birth Date:'} {birthBsResult.formattedBs} ({birthBsResult.weekdayNe})
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className={`rounded-xl border p-3 ${isDark ? 'border-white/[0.08] bg-[#070B15]' : 'border-slate-200 bg-stone-50'}`}>
                    <div className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                      {isNe ? 'कुल जीवित दिन' : 'Total Days Lived'}
                    </div>
                    <div className="text-base font-bold font-numeric mt-0.5">
                      {ageBreakdown.totalDays.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className={`rounded-xl border p-3 ${isDark ? 'border-white/[0.08] bg-[#070B15]' : 'border-slate-200 bg-stone-50'}`}>
                    <div className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                      {isNe ? 'अर्को जन्मदिन बाँकी' : 'Next Birthday In'}
                    </div>
                    <div className="text-base font-bold font-numeric mt-0.5">
                      {ageBreakdown.daysUntilNextBirthday} {isNe ? 'दिन' : 'days'}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`p-3 rounded-xl border text-xs ${isDark ? 'border-amber-500/30 bg-amber-950/20 text-amber-200' : 'border-amber-300 bg-amber-50 text-amber-900'}`}>
                {isNe ? 'आज वा सोभन्दा अघिको मान्य जन्ममिति छान्नुहोस्।' : 'Select a valid birth date on or before today.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upcoming IRD Statutory Deadlines & Live Daily Morning Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 6 Cols: Upcoming IRD Tax & Fiscal Deadlines */}
        <div
          className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-4 ${
            isDark ? 'border-white/[0.09] bg-[#0B1120] text-slate-100' : 'border-[#E4E2DC] bg-white text-slate-950'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold font-display flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{isNe ? 'आगामी सरकारी र आयकर म्यादहरू (IRD)' : 'Upcoming Nepal IRD Tax & Fiscal Deadlines'}</span>
              </h4>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {isNe ? 'मासिक भ्याट, e-TDS, अग्रिम कर किस्ता र वार्षिक कर विवरण' : 'Monthly VAT/e-TDS, Advance Tax installments, and annual filings'}
              </p>
            </div>
            {onNavigateToolTab && (
              <button
                type="button"
                onClick={() => onNavigateToolTab('tax')}
                className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isNe ? 'कर हिसाब खोल्नुहोस्' : 'Tax Calculator'}</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/[0.08]">
            {deadlines.map((item) => {
              const urgencyColor =
                item.urgency === 'soon'
                  ? 'text-rose-600 dark:text-rose-400'
                  : item.urgency === 'upcoming'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400';

              return (
                <div key={item.id} className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">
                      {isNe ? item.titleNe : item.titleEn}
                    </div>
                    <div className={`text-xs mt-0.5 tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.bsDateLabel} <span aria-hidden="true">·</span> {item.adDateIso} <span aria-hidden="true">·</span> {item.category}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-sm font-bold font-numeric ${urgencyColor}`}>
                      {item.daysLeft === 0
                        ? isNe
                          ? 'आजै अन्तिम दिन'
                          : 'Due Today'
                        : isNe
                          ? `${toNepaliDigits(item.daysLeft)} दिन बाँकी`
                          : `${item.daysLeft}d left`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 6 Cols: Today in Nepal Daily Market Brief */}
        <div
          className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-4 ${
            isDark ? 'border-white/[0.09] bg-[#0B1120] text-slate-100' : 'border-[#E4E2DC] bg-white text-slate-950'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold font-display">
                {isNe ? 'आजको नेपाल दैनिक दरभाउ संक्षेप' : 'Today in Nepal · Official Morning Rates'}
              </h4>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {loadingFeeds
                  ? isNe
                    ? 'प्रत्यक्ष दरभाउ लोड हुँदैछ...'
                    : 'Syncing live Nepal Rastra Bank, FENEGOSIDA & Kalimati benchmarks...'
                  : isNe
                    ? 'राष्ट्र बैंक (NRB), सुनचाँदी महासंघ र कालिमाटी बोर्डको आजको दर'
                    : 'Official NRB Forex, FENEGOSIDA Bullion, and Kalimati Produce Board benchmarks'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* NRB Forex Tile */}
            <button
              type="button"
              onClick={() => onNavigateToolTab?.('fx')}
              className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                isDark
                  ? 'border-white/[0.08] bg-[#070B15] hover:border-[#60A5FA]/40'
                  : 'border-slate-200 bg-stone-50 hover:border-[#0E63E5]/40'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isNe ? 'राष्ट्र बैंक दर' : 'NRB Forex'}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="text-lg font-extrabold font-numeric">
                1 USD = रू {snapshot.usdSell.toFixed(2)}
              </div>
              <div className={`text-[11px] tabular-nums font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                EUR {snapshot.eurMid.toFixed(1)} · AUD {snapshot.audMid.toFixed(1)}
              </div>
            </button>

            {/* FENEGOSIDA Gold Tile */}
            <button
              type="button"
              onClick={() => onNavigateToolTab?.('bullion')}
              className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                isDark
                  ? 'border-white/[0.08] bg-[#070B15] hover:border-[#60A5FA]/40'
                  : 'border-slate-200 bg-stone-50 hover:border-[#0E63E5]/40'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isNe ? 'सुनचाँदी (तोला)' : 'Gold & Silver'}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="text-lg font-extrabold font-numeric">
                रू {snapshot.gold24kTola.toLocaleString('en-IN')}
              </div>
              <div className={`text-[11px] tabular-nums font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {isNe ? 'चाँदी' : 'Silver'} रू {snapshot.silverTola.toLocaleString('en-IN')}/tola
              </div>
            </button>

            {/* Kalimati Produce Tile */}
            <button
              type="button"
              onClick={() => onNavigateToolTab?.('market')}
              className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                isDark
                  ? 'border-white/[0.08] bg-[#070B15] hover:border-[#60A5FA]/40'
                  : 'border-slate-200 bg-stone-50 hover:border-[#0E63E5]/40'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isNe ? 'कालिमाटी बजार' : 'Kalimati Board'}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="text-lg font-extrabold font-numeric">
                रू {snapshot.tomatoPriceKg}/kg
              </div>
              <div className={`text-[11px] tabular-nums font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {isNe ? 'आलु' : 'Potato'} रू {snapshot.potatoPriceKg} · {isNe ? 'प्याज' : 'Onion'} रू {snapshot.onionPriceKg}
              </div>
            </button>
          </div>
        </div>
      </div>

      <ShareResultModal
        isOpen={Boolean(sharePayload)}
        onClose={() => setSharePayload(null)}
        payload={sharePayload}
        theme={theme}
        language={language}
      />
    </div>
  );
};
