import React, { useEffect, useRef } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export type DisplayCurrency = 'NPR' | 'USD';

export interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  showSign?: boolean;
  className?: string;
  snapKey?: string | number;
  format?: (val: number) => string;
}

function formatWithOptions(
  val: number,
  {
    decimals = 0,
    prefix = '',
    suffix = '',
    locale = 'en-IN',
    showSign = false,
    format,
  }: Pick<AnimatedNumberProps, 'decimals' | 'prefix' | 'suffix' | 'locale' | 'showSign' | 'format'>
): string {
  const safeVal = Number.isFinite(val) ? val : 0;
  if (format) return format(safeVal);

  const absVal = Math.abs(safeVal);
  const sign = safeVal < 0 ? '-' : showSign && safeVal > 0 ? '+' : '';
  const rounded =
    decimals > 0
      ? Number(absVal.toFixed(decimals))
      : Math.round(absVal);
  const formatted = rounded.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${sign}${prefix}${formatted}${suffix}`;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  showSign = false,
  className = '',
  snapKey,
  format,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const safeTarget = Number.isFinite(value) ? value : 0;
  const spanRef = useRef<HTMLSpanElement>(null);
  const prevSnapKeyRef = useRef<string | number | undefined>(snapKey);

  const motionVal = useMotionValue<number>(safeTarget);
  const springVal = useSpring(motionVal, {
    stiffness: 190,
    damping: 26,
    mass: 0.65,
  });

  const optsRef = useRef({ decimals, prefix, suffix, locale, showSign, format });
  optsRef.current = { decimals, prefix, suffix, locale, showSign, format };

  useEffect(() => {
    const el = spanRef.current;
    const unsubscribe = springVal.on('change', (latest) => {
      if (spanRef.current) {
        spanRef.current.textContent = formatWithOptions(Number(latest), optsRef.current);
      }
    });
    if (el) {
      el.textContent = formatWithOptions(Number(springVal.get()), optsRef.current);
    }
    return unsubscribe;
  }, [springVal]);

  useEffect(() => {
    const snapChanged = prevSnapKeyRef.current !== snapKey;
    prevSnapKeyRef.current = snapKey;

    if (shouldReduceMotion || snapChanged) {
      motionVal.jump(safeTarget);
      springVal.jump(safeTarget);
      if (spanRef.current) {
        spanRef.current.textContent = formatWithOptions(safeTarget, optsRef.current);
      }
      return;
    }

    motionVal.set(safeTarget);
  }, [safeTarget, snapKey, shouldReduceMotion, motionVal, springVal]);

  const initialText = formatWithOptions(safeTarget, {
    decimals,
    prefix,
    suffix,
    locale,
    showSign,
    format,
  });

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {initialText}
    </span>
  );
};

export interface AnimatedMoneyProps {
  amountNpr: number;
  currency: DisplayCurrency;
  nrbRate?: number;
  decimalsNpr?: number;
  decimalsUsd?: number;
  showSign?: boolean;
  prefix?: string;
  suffix?: string;
  className?: string;
  compactSymbol?: boolean;
}

export const DEFAULT_NRB_USD_RATE = 135.6;

export function convertNprToCurrency(
  amountNpr: number,
  currency: DisplayCurrency,
  nrbRate: number = DEFAULT_NRB_USD_RATE
): number {
  const safeRate = Number.isFinite(nrbRate) && nrbRate > 0 ? nrbRate : DEFAULT_NRB_USD_RATE;
  const safeAmount = Number.isFinite(amountNpr) ? amountNpr : 0;
  return currency === 'USD' ? safeAmount / safeRate : safeAmount;
}

export function formatDisplayMoney(
  amountNpr: number,
  currency: DisplayCurrency,
  nrbRate: number = DEFAULT_NRB_USD_RATE,
  options?: { decimalsNpr?: number; decimalsUsd?: number; compactSymbol?: boolean; showSign?: boolean }
): string {
  const converted = convertNprToCurrency(amountNpr, currency, nrbRate);
  const decimals = currency === 'USD' ? (options?.decimalsUsd ?? 2) : (options?.decimalsNpr ?? 0);
  const prefix =
    currency === 'USD'
      ? options?.compactSymbol
        ? '$'
        : '$'
      : options?.compactSymbol
        ? 'रू '
        : 'रू ';
  const locale = currency === 'USD' ? 'en-US' : 'en-IN';
  return formatWithOptions(converted, {
    decimals,
    prefix,
    locale,
    showSign: options?.showSign,
  });
}

export const AnimatedMoney: React.FC<AnimatedMoneyProps> = ({
  amountNpr,
  currency,
  nrbRate = DEFAULT_NRB_USD_RATE,
  decimalsNpr = 0,
  decimalsUsd = 2,
  showSign = false,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const converted = convertNprToCurrency(amountNpr, currency, nrbRate);
  const symbolPrefix = currency === 'USD' ? `${prefix}$` : `${prefix}रू `;
  const decimals = currency === 'USD' ? decimalsUsd : decimalsNpr;
  const locale = currency === 'USD' ? 'en-US' : 'en-IN';

  return (
    <AnimatedNumber
      value={converted}
      decimals={decimals}
      prefix={symbolPrefix}
      suffix={suffix}
      locale={locale}
      showSign={showSign}
      snapKey={currency}
      className={className}
    />
  );
};
