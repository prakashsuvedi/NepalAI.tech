import React from 'react';
import { HorizontalScrollStrip } from './HorizontalScrollStrip';

export interface TabItem {
  id: string;
  label: string;
  count?: number | string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'segmented' | 'underline';
  size?: 'sm' | 'md';
  className?: string;
  ariaLabel?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'segmented',
  size = 'md',
  className = '',
  ariaLabel = 'Tab navigation',
}) => {
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = tabs[nextIndex];
      if (nextTab && !nextTab.disabled) {
        onChange(nextTab.id);
      }
    }
  };

  if (variant === 'underline') {
    return (
      <HorizontalScrollStrip
        ariaLabel={ariaLabel}
        className={`border-b border-slate-200 dark:border-white/10 ${className}`}
        contentClassName="gap-6"
        role="tablist"
      >
        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`flex items-center gap-2 py-3 border-b-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[44px] ${
                isActive
                  ? 'border-cyan-700 dark:border-cyan-400 text-cyan-700 dark:text-cyan-300'
                  : 'border-transparent text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {tab.icon && <span className="shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="text-xs px-1.5 py-0.5 rounded-sm bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-mono">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </HorizontalScrollStrip>
    );
  }

  // Segmented control variant
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 overflow-x-auto max-w-full ${className}`}
    >
      {tabs.map((tab, idx) => {
        const isActive = activeTab === tab.id;
        const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-xs min-h-[34px]' : 'px-3.5 py-1.5 text-xs sm:text-sm min-h-[38px]';
        return (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-controls={`panel-${tab.id}`}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`flex items-center gap-1.5 rounded-md font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap select-none ${sizeClasses} ${
              isActive
                ? 'bg-white dark:bg-[#111726] text-slate-950 dark:text-white shadow-xs font-semibold'
                : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className={`text-xs px-1 py-0.2 rounded font-mono ${
                isActive ? 'bg-slate-100 dark:bg-white/15 text-slate-950 dark:text-white' : 'text-slate-600 dark:text-slate-300'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
