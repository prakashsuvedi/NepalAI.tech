import React, { useEffect, useRef, useState } from 'react';

export interface AnimatedCounterProps {
  value: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  useIndianGrouping?: boolean;
  className?: string;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  durationMs = 950,
  decimals = 0,
  prefix = '',
  suffix = '',
  useIndianGrouping = false,
  className = '',
}) => {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const currentRef = useRef<number>(0);
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [displayValue, setDisplayValue] = useState<number>(0);

  // Trigger count-up once the element enters the viewport
  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Animate smoothly from the previous displayed number to the target value
  useEffect(() => {
    if (!hasEntered) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || durationMs <= 0) {
      currentRef.current = value;
      setDisplayValue(value);
      return;
    }

    const startVal = currentRef.current;
    const delta = value - startVal;
    if (Math.abs(delta) < 0.0001) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = easeOutCubic(progress);
      const next = startVal + delta * eased;
      currentRef.current = next;
      setDisplayValue(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        currentRef.current = value;
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs, hasEntered]);

  const safeVal = Number.isFinite(displayValue) ? displayValue : 0;
  const formatted = useIndianGrouping
    ? safeVal.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : safeVal.toFixed(decimals);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
