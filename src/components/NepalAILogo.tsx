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

  const heights = {
    sm: 'h-6 sm:h-6.5',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-10',
    xl: 'h-11 sm:h-12',
  };

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}
      title="NepalAI"
    >
      <img
        src={isDark ? '/nepalai-logo-dark.png' : '/nepalai-logo-light.png'}
        alt="NepalAI"
        className={`${heights[size]} w-auto object-contain shrink-0 transition-opacity duration-200`}
        decoding="async"
      />
      {showDevanagariTag && (
        <span
          className={`hidden xl:inline text-[11px] font-medium ${
            isDark ? 'text-blue-200/80' : 'text-[#3A5A88]'
          }`}
        >
          · नेपाल एआई
        </span>
      )}
    </div>
  );
};
