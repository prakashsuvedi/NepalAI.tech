import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, Coins, Landmark, Sprout } from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { getTodayNepaliDate } from '../../utils/nepaliDateEngine';
import { fetchSharedJson } from '../../utils/officialFeedsClient';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export interface TodayInNepalBannerProps {
  theme?: ThemeMode;
  language?: Language;
  onOpenDailyTab?: (tab: string) => void;
}

export const TodayInNepalBanner: React.FC<TodayInNepalBannerProps> = ({
  theme = 'dark',
  language = 'ne',
  onOpenDailyTab,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const today = useMemo(() => getTodayNepaliDate(), []);

  const [rates, setRates] = useState({
    usdSell: 135.9,
    gold24kTola: 248100,
    tomatoKg: 65,
  });

  useEffect(() => {
    let active = true;
    const syncBrief = async () => {
      try {
        const [fxData, bullionData, marketData] = await Promise.all([
          fetchSharedJson<any>('/api/forex/nrb'),
          fetchSharedJson<any>('/api/bullion/fenegosida'),
          fetchSharedJson<any>('/api/market/kalimati'),
        ]);
        if (!active) return;
        setRates((prev) => ({
          usdSell: Number(fxData?.rates?.USD?.sell) || prev.usdSell,
          gold24kTola: Number(bullionData?.rates?.chhapawalGoldPerTola) || prev.gold24kTola,
          tomatoKg: Number(marketData?.featuredRates?.tomato_big?.pricePerKg) || prev.tomatoKg,
        }));
      } catch {
        // Retain safe verified defaults on offline contexts
      }
    };
    void syncBrief();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-label={isNe ? 'आजको नेपाल संक्षेप' : 'Today in Nepal daily morning snapshot'}
      className={`border-b transition-colors ${
        isDark
          ? 'border-blue-300/[0.12] bg-[#081327] text-slate-100'
          : 'border-[#DCEAFB] bg-[#F8FBFF] text-[#0A254E]'
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 py-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {/* 1. Today's BS Date */}
          <button
            type="button"
            onClick={() => onOpenDailyTab?.('date')}
            className={`group relative overflow-hidden flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${
              isDark
                ? 'border-blue-300/[0.12] bg-[#0B1933]/70 hover:border-[#60A5FA]/55 hover:shadow-[0_0_24px_-6px_rgba(96,165,250,0.45)]'
                : 'border-[#DCEAFB] bg-white/90 hover:border-[#0E63E5]/50 hover:shadow-[0_10px_28px_-10px_rgba(14,99,229,0.35)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-[#0E63E5]/10 via-sky-400/10 to-transparent"
            />
            <div className="relative min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                <CalendarDays className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>{isNe ? 'आजको नेपाली मिति' : 'Today in Nepal'}</span>
              </div>
              <div className="text-xs sm:text-[13.5px] font-bold truncate mt-0.5 font-numeric">
                {today.formattedBs} · {today.fiscalYearLabel}
              </div>
            </div>
            <ArrowRight className="relative h-3.5 w-3.5 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
          </button>

          {/* 2. NRB USD/NPR Rate */}
          <button
            type="button"
            onClick={() => onOpenDailyTab?.('fx')}
            className={`group relative overflow-hidden flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${
              isDark
                ? 'border-blue-300/[0.12] bg-[#0B1933]/70 hover:border-sky-400/55 hover:shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]'
                : 'border-[#DCEAFB] bg-white/90 hover:border-sky-500/50 hover:shadow-[0_10px_28px_-10px_rgba(14,165,233,0.35)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-sky-500/12 via-cyan-400/10 to-transparent"
            />
            <div className="relative min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                <Landmark className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>{isNe ? 'राष्ट्र बैंक USD दर' : 'NRB USD/NPR Rate'}</span>
              </div>
              <div className="text-xs sm:text-[13.5px] font-bold truncate mt-0.5 font-numeric">
                1 USD ={' '}
                <AnimatedCounter
                  value={rates.usdSell}
                  decimals={2}
                  prefix="रू "
                  durationMs={850}
                />
              </div>
            </div>
            <ArrowRight className="relative h-3.5 w-3.5 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          </button>

          {/* 3. FENEGOSIDA 24K Gold */}
          <button
            type="button"
            onClick={() => onOpenDailyTab?.('bullion')}
            className={`group relative overflow-hidden flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${
              isDark
                ? 'border-blue-300/[0.12] bg-[#0B1933]/70 hover:border-amber-400/55 hover:shadow-[0_0_24px_-6px_rgba(251,191,36,0.42)]'
                : 'border-[#DCEAFB] bg-white/90 hover:border-amber-500/50 hover:shadow-[0_10px_28px_-10px_rgba(245,158,11,0.34)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-amber-500/12 via-yellow-300/10 to-transparent"
            />
            <div className="relative min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                <Coins className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>{isNe ? 'छापावाल सुन (तोला)' : '24K Chhapawal Gold'}</span>
              </div>
              <div className="text-xs sm:text-[13.5px] font-bold truncate mt-0.5 font-numeric">
                <AnimatedCounter
                  value={rates.gold24kTola}
                  prefix="रू "
                  suffix={isNe ? ' / तोला' : ' / tola'}
                  useIndianGrouping
                  durationMs={1050}
                />
              </div>
            </div>
            <ArrowRight className="relative h-3.5 w-3.5 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          </button>

          {/* 4. Kalimati Produce Benchmark */}
          <button
            type="button"
            onClick={() => onOpenDailyTab?.('market')}
            className={`group relative overflow-hidden flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${
              isDark
                ? 'border-blue-300/[0.12] bg-[#0B1933]/70 hover:border-emerald-400/55 hover:shadow-[0_0_24px_-6px_rgba(52,211,153,0.42)]'
                : 'border-[#DCEAFB] bg-white/90 hover:border-emerald-500/50 hover:shadow-[0_10px_28px_-10px_rgba(16,185,129,0.32)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-emerald-500/12 via-teal-400/10 to-transparent"
            />
            <div className="relative min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <Sprout className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>{isNe ? 'कालिमाटी तरकारी दर' : 'Kalimati Tomato Rate'}</span>
              </div>
              <div className="text-xs sm:text-[13.5px] font-bold truncate mt-0.5 font-numeric">
                <AnimatedCounter
                  value={rates.tomatoKg}
                  prefix={isNe ? 'गोलभेंडा रू ' : 'Tomato NPR '}
                  suffix={isNe ? '/केजी' : '/kg'}
                  durationMs={800}
                />
              </div>
            </div>
            <ArrowRight className="relative h-3.5 w-3.5 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
