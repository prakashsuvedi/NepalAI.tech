import React from 'react';
import { ThemeMode } from '../types';

interface NepalAILogoProps {
  theme?: ThemeMode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDevanagariTag?: boolean;
  animateOnLoad?: boolean;
  className?: string;
}

export const NepalAILogo: React.FC<NepalAILogoProps> = ({
  theme = 'dark',
  size = 'md',
  showDevanagariTag = false,
  className = '',
}) => {
  const isDark = theme === 'dark';

  const iconSizes = {
    sm: 'h-7 w-7',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
    xl: 'h-12 w-12',
  };

  const textSizes = {
    sm: 'text-[15px]',
    md: 'text-[17px]',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <div
      className={`inline-flex items-center gap-2.5 group select-none whitespace-nowrap shrink-0 ${className}`}
      title="NepalAI"
    >
      {/* Bespoke Precision Himalayan Architectural Seal */}
      <div
        className={`relative flex items-center justify-center shrink-0 rounded-lg border transition-colors duration-200 ${
          iconSizes[size]
        } ${
          isDark
            ? 'bg-[#1D75F5] text-white border-[#60A5FA]/40 shadow-xs'
            : 'bg-[#0A3572] text-white border-[#0A3572] shadow-xs'
        }`}
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[18px] h-[18px]"
          aria-hidden="true"
        >
          {/* Twin Himalayan architectural summits forming a minimal geometric N */}
          <path
            d="M4.5 21L10.5 9.5L15 17.5L19.5 10.5L24 21Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 16.5L10.5 14L12.5 16.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle Nepali Crimson Peak Accent */}
          <circle cx="19.5" cy="6.2" r="1.9" fill="#EF4444" />
        </svg>
      </div>

      {/* Crisp Editorial Wordmark — Single Clean Text Lockup */}
      <div className="flex items-baseline tracking-[-0.025em] font-display whitespace-nowrap shrink-0">
        <span
          className={`font-bold ${textSizes[size]} ${
            isDark ? 'text-white' : 'text-[#0A254E]'
          }`}
        >
          Nepal
        </span>
        <span
          className={`font-bold ${textSizes[size]} ${
            isDark ? 'text-[#60A5FA]' : 'text-[#0E63E5]'
          }`}
        >
          AI
        </span>
        {showDevanagariTag && (
          <span
            className={`hidden xl:inline ml-2 text-[11px] font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            · नेपाल एआई
          </span>
        )}
      </div>
    </div>
  );
};
