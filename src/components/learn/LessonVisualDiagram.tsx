import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  CHAPTER_DIAGRAMS,
  DEFAULT_BLUEPRINT_DIAGRAM,
  FlowStep,
  LessonDiagramConfig,
} from '../../data/lessonDiagramCatalog';

interface LessonVisualDiagramProps {
  chapterId: string;
  theme: ThemeMode;
  language: Language;
  customSteps?: FlowStep[];
  titleEn?: string;
  titleNe?: string;
}

export const LessonVisualDiagram: React.FC<LessonVisualDiagramProps> = ({
  chapterId,
  theme,
  language,
  customSteps,
  titleEn,
  titleNe,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const config: LessonDiagramConfig = customSteps && customSteps.length > 0
    ? {
        titleEn: titleEn || 'Visual Process Flowchart',
        titleNe: titleNe || 'दृश्य कार्यप्रवाह चित्र',
        captionEn: 'Follow the connected steps from left to right to understand how this works.',
        captionNe: 'यो कसरी काम गर्छ भन्ने बुझ्न बायाँबाट दायाँ चरणहरू हेर्नुहोस्।',
        layout: 'flow',
        steps: customSteps,
      }
    : CHAPTER_DIAGRAMS[chapterId] || DEFAULT_BLUEPRINT_DIAGRAM;

  const stepCount = config.steps.length;
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  useEffect(() => {
    setActiveStepIdx(0);
  }, [chapterId]);

  useEffect(() => {
    if (!isPlaying || isHovered || stepCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % stepCount);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, stepCount]);

  const activeStep = config.steps[activeStepIdx] || config.steps[0];
  const progressFraction = stepCount > 0 ? (activeStepIdx + 1) / stepCount : 1;

  const boxBg = isDark ? 'bg-[#071225] border-blue-300/15' : 'bg-white border-[#CFE1F9]';
  const nodeBg = isDark ? 'bg-[#0F2040] border-blue-300/20 text-white' : 'bg-[#F5F9FF] border-[#CFE1F9] text-[#0A254E]';

  return (
    <figure
      className={`rounded-xl border p-4 sm:p-5 space-y-3.5 ${boxBg}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header & Interactive Walkthrough Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="text-xs font-bold text-[#0A3572] dark:text-blue-200">
            {isNe ? config.titleNe : config.titleEn}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {config.layout === 'rings'
              ? isNe ? 'संरचना चित्र · थिचेर चरण हेर्नुहोस्' : 'Concept Layers · click any layer to inspect'
              : config.layout === 'compare'
                ? isNe ? 'तुलना चित्र · थिचेर तुलना गर्नुहोस्' : 'Visual Comparison · click any card to inspect'
                : isNe ? 'प्रवाह चित्र · थिचेर चरण हेर्नुहोस्' : 'Interactive Flow · click any step to inspect'}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {isNe ? `चरण ${activeStepIdx + 1}/${stepCount}` : `Step ${activeStepIdx + 1}/${stepCount}`}
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? (isNe ? 'एनिमेसन रोक्नुहोस्' : 'Pause walkthrough') : (isNe ? 'एनिमेसन चलाउनुहोस्' : 'Play walkthrough')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
              isDark
                ? 'border-blue-300/20 bg-[#0F2040] text-blue-100 hover:bg-white/10'
                : 'border-[#CFE1F9] bg-[#F5F9FF] text-[#0A3572] hover:bg-[#E7F1FE]'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>{isNe ? 'रोक्नुहोस्' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>{isNe ? 'चलाउनुहोस्' : 'Play'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compositor-only step progression bar */}
      <div className="h-1 w-full rounded-full bg-[#E6EFFB] dark:bg-blue-950 overflow-hidden" aria-hidden="true">
        <div
          className="h-full w-full rounded-full bg-[#0E63E5] dark:bg-[#60A5FA] diagram-step-progress"
          style={{ transform: `scaleX(${progressFraction})` }}
        />
      </div>

      {config.layout === 'rings' ? (
        <div className="rounded-xl p-3 sm:p-4 bg-[#EEF5FE] dark:bg-[#0A1933] flex flex-col gap-2">
          {config.steps.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveStepIdx(idx);
                  setIsPlaying(false);
                }}
                style={{
                  marginLeft: `${idx * 14}px`,
                  borderColor: isActive ? '#0E63E5' : step.accent || '#CFE1F9',
                }}
                className={`text-left rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 cursor-pointer transition-transform duration-200 ${
                  isActive
                    ? 'bg-white dark:bg-[#132952] -translate-y-0.5 shadow-soft'
                    : 'bg-white/85 dark:bg-[#0F2040]/85 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    style={{ backgroundColor: step.accent || '#0E63E5' }}
                    className="px-2 py-0.5 rounded text-[11px] font-mono font-bold text-white shrink-0"
                  >
                    {step.badge}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#0A254E] dark:text-white">
                    {isNe ? step.labelNe : step.labelEn}
                  </span>
                </div>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  {isNe ? step.subNe : step.subEn}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          className={`grid gap-2.5 items-stretch ${
            config.steps.length === 3
              ? 'grid-cols-1 sm:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {config.steps.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            return (
              <div key={idx} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => {
                    setActiveStepIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`flex-1 text-left rounded-xl border p-3.5 space-y-1.5 cursor-pointer transition-[transform,border-color,opacity,background-color] duration-200 ${
                    isActive
                      ? isDark
                        ? 'bg-[#132A54] border-[#60A5FA] text-white -translate-y-0.5 shadow-soft'
                        : 'bg-white border-[#0E63E5] text-[#0A254E] -translate-y-0.5 shadow-soft'
                      : `${nodeBg} opacity-85 hover:opacity-100`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: step.accent || '#0E63E5' }}
                      className="h-6 min-w-6 px-1.5 rounded-md inline-flex items-center justify-center text-[11px] font-mono font-bold text-white"
                    >
                      {step.badge}
                    </span>
                    {config.layout === 'flow' && idx < config.steps.length - 1 && (
                      <svg
                        className={`h-4 w-5 hidden sm:block transition-opacity duration-200 ${
                          isActive
                            ? 'text-[#0E63E5] dark:text-sky-300 opacity-100'
                            : 'text-[#0E63E5] dark:text-sky-400 opacity-45'
                        }`}
                        viewBox="0 0 24 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 8h16m0 0-5-5m5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-snug pt-0.5">
                    {isNe ? step.labelNe : step.labelEn}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                    {isNe ? step.subNe : step.subEn}
                  </div>
                </button>
                {config.layout === 'flow' && idx < config.steps.length - 1 && (
                  <div
                    className={`flex justify-center py-0.5 sm:hidden ${
                      isActive ? 'text-[#0E63E5] dark:text-sky-300' : 'text-[#0E63E5]/50 dark:text-sky-400/50'
                    }`}
                    aria-hidden="true"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 2v10m0 0-4-4m4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Active Node Summary + Overall Caption */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-0.5">
        <span>{isNe ? config.captionNe : config.captionEn}</span>
        {activeStep && (
          <span className="font-semibold text-[#0A3572] dark:text-sky-300">
            {isNe ? activeStep.labelNe : activeStep.labelEn}:{' '}
            <span className="font-normal text-slate-600 dark:text-slate-300">
              {isNe ? activeStep.subNe : activeStep.subEn}
            </span>
          </span>
        )}
      </figcaption>
    </figure>
  );
};
