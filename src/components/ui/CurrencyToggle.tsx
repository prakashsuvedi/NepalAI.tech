import React, { useCallback, useEffect, useId, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import type { DisplayCurrency } from './AnimatedNumber';

export type { DisplayCurrency };

const CURRENCY_STORAGE_KEY = 'nepalai_display_currency';
const CURRENCY_CHANGE_EVENT = 'nepalai:currency-change';

function readStoredCurrency(): DisplayCurrency {
  if (typeof window === 'undefined') return 'NPR';
  try {
    const val = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    return val === 'USD' ? 'USD' : 'NPR';
  } catch {
    return 'NPR';
  }
}

export function useDisplayCurrency(): [DisplayCurrency, (next: DisplayCurrency) => void] {
  const [currency, setCurrencyState] = useState<DisplayCurrency>(() => readStoredCurrency());

  useEffect(() => {
    const handleSync = (event: Event) => {
      const custom = event as CustomEvent<DisplayCurrency>;
      if (custom.detail === 'NPR' || custom.detail === 'USD') {
        setCurrencyState(custom.detail);
      } else {
        setCurrencyState(readStoredCurrency());
      }
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === CURRENCY_STORAGE_KEY) {
        setCurrencyState(event.newValue === 'USD' ? 'USD' : 'NPR');
      }
    };
    window.addEventListener(CURRENCY_CHANGE_EVENT, handleSync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(CURRENCY_CHANGE_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const setCurrency = useCallback((next: DisplayCurrency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota / privacy mode issues
    }
    try {
      window.dispatchEvent(new CustomEvent<DisplayCurrency>(CURRENCY_CHANGE_EVENT, { detail: next }));
    } catch {
      // Ignore event dispatch issues
    }
  }, []);

  return [currency, setCurrency];
}

export interface CurrencyToggleProps {
  currency: DisplayCurrency;
  onChange: (next: DisplayCurrency) => void;
  isDark?: boolean;
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

export const CurrencyToggle: React.FC<CurrencyToggleProps> = ({
  currency,
  onChange,
  isDark = true,
  size = 'sm',
  label = 'Display currency',
  className = '',
}) => {
  const layoutId = useId();
  const options: Array<{ id: DisplayCurrency; short: string; symbol: string }> = [
    { id: 'NPR', short: 'NPR', symbol: 'रू' },
    { id: 'USD', short: 'USD', symbol: '$' },
  ];

  const padCls = size === 'md' ? 'px-3.5 py-2 text-xs min-h-[40px]' : 'px-2.5 py-1.5 text-xs min-h-[34px]';

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="tablist"
        aria-label={label}
        className={`inline-flex items-center rounded-xl border p-0.5 select-none ${
          isDark
            ? 'border-white/15 bg-white/[0.04]'
            : 'border-slate-300 bg-slate-100'
        } ${className}`}
      >
        {options.map((opt) => {
          const active = currency === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.id)}
              className={`relative ${padCls} rounded-lg font-mono font-bold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                active
                  ? 'text-white'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`currency-toggle-pill-${layoutId}`}
                  transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.6 }}
                  className="absolute inset-0 rounded-lg bg-cyan-600 shadow-xs"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{opt.symbol}</span>
              <span className="relative z-10">{opt.short}</span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
};
