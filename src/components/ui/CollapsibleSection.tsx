import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionProps {
  title: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  defaultOpen?: boolean;
  forceOpen?: boolean;
  isDark: boolean;
  tone?: 'neutral' | 'emerald' | 'amber' | 'cyan' | 'rose';
  children: React.ReactNode;
  className?: string;
}

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  meta,
  icon,
  actions,
  defaultOpen = false,
  forceOpen,
  isDark,
  tone = 'neutral',
  children,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
    }
  }, [forceOpen]);

  const toneClasses: Record<NonNullable<CollapsibleSectionProps['tone']>, string> = {
    neutral: isDark
      ? 'border-white/10 bg-[#0F131C]'
      : 'border-stone-200 bg-white',
    emerald: isDark
      ? 'border-emerald-500/25 bg-[#0F131C]'
      : 'border-emerald-200 bg-white',
    amber: isDark
      ? 'border-amber-500/25 bg-[#0F131C]'
      : 'border-amber-200 bg-white',
    cyan: isDark
      ? 'border-sky-500/25 bg-[#0F131C]'
      : 'border-stone-200 bg-white',
    rose: isDark
      ? 'border-rose-500/25 bg-[#0F131C]'
      : 'border-rose-200 bg-white',
  };

  return (
    <div className={`rounded-xl border overflow-hidden transition-colors ${toneClasses[tone]} ${className}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 ${
          isOpen ? (isDark ? 'border-b border-white/10' : 'border-b border-stone-200') : ''
        }`}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex-1 min-w-0 flex items-center justify-between gap-2 text-left cursor-pointer py-0.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          <span className={`flex items-center gap-2 text-xs sm:text-sm font-bold min-w-0 ${isDark ? 'text-white' : 'text-slate-950'}`}>
            {icon && <span className="shrink-0">{icon}</span>}
            <span className="truncate">{title}</span>
          </span>

          <span className="flex items-center gap-2 shrink-0">
            {meta && (
              <span className={`text-[11px] font-mono font-semibold truncate max-w-[160px] ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {meta}
              </span>
            )}
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              } ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
              aria-hidden="true"
            />
          </span>
        </button>

        {actions && (
          <div className="flex items-center gap-1.5 shrink-0">
            {actions}
          </div>
        )}
      </div>

      {isOpen && <div className="p-3.5 sm:p-4">{children}</div>}
    </div>
  );
};
