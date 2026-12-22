import React, { useMemo, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  getSortedGlossaryAliases,
  PlainGlossaryTerm,
} from '../../data/lessonPlainGlossary';

interface QuizVocabTextProps {
  text: string;
  language: Language;
  theme: ThemeMode;
  /** Optional class override for normal inline text */
  className?: string;
}

interface Segment {
  kind: 'text' | 'term';
  value: string;
  term?: PlainGlossaryTerm;
}

function tokenizeFirstQuizGlossaryMatches(text: string): Segment[] {
  if (!text) return [];
  const aliasPairs = getSortedGlossaryAliases();
  if (aliasPairs.length === 0) return [{ kind: 'text', value: text }];

  const escapedAliases = aliasPairs.map((p) =>
    p.alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const pattern = new RegExp(`\\b(${escapedAliases.join('|')})\\b`, 'gi');

  const seenTermIds = new Set<string>();
  const segments: Segment[] = [];
  let lastIdx = 0;

  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const matchedStr = match[0];
    const startIdx = match.index;
    const foundPair = aliasPairs.find(
      (p) => p.alias.toLowerCase() === matchedStr.toLowerCase()
    );
    if (!foundPair || seenTermIds.has(foundPair.term.id)) {
      continue;
    }

    if (startIdx > lastIdx) {
      segments.push({ kind: 'text', value: text.slice(lastIdx, startIdx) });
    }
    seenTermIds.add(foundPair.term.id);
    segments.push({
      kind: 'term',
      value: matchedStr,
      term: foundPair.term,
    });
    lastIdx = startIdx + matchedStr.length;
  }

  if (lastIdx < text.length) {
    segments.push({ kind: 'text', value: text.slice(lastIdx) });
  }

  return segments.length > 0 ? segments : [{ kind: 'text', value: text }];
}

/**
 * Inline simplified vocabulary tooltip renderer tailored for quiz prompts,
 * interactive option buttons, and explanations.
 * Hovering reveals the Grade-7 bilingual explanation in a spring-animated floating card;
 * tapping/clicking pins it with stopPropagation() so parent quiz option buttons are not triggered.
 */
export const QuizVocabText: React.FC<QuizVocabTextProps> = ({
  text,
  language,
  theme,
  className = '',
}) => {
  const isNe = language === 'ne';
  const isDark = theme === 'dark';
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const segments = useMemo(() => tokenizeFirstQuizGlossaryMatches(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind !== 'term' || !seg.term) {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }

        const term = seg.term;
        const isOpen = pinnedId === term.id || hoveredId === term.id;

        return (
          <span
            key={`${term.id}-${idx}`}
            className="relative inline-block"
            onMouseEnter={() => setHoveredId(term.id)}
            onMouseLeave={() => setHoveredId((prev) => (prev === term.id ? null : prev))}
          >
            <span
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              aria-label={
                isNe
                  ? `${term.termNe}: सरल अर्थ हेर्नुहोस्`
                  : `${term.termEn}: view plain-language meaning`
              }
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setPinnedId((prev) => (prev === term.id ? null : term.id));
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  setPinnedId((prev) => (prev === term.id ? null : term.id));
                } else if (e.key === 'Escape') {
                  setPinnedId(null);
                  setHoveredId(null);
                }
              }}
              className={`inline font-semibold underline decoration-dotted underline-offset-4 cursor-help rounded-xs px-0.5 transition-colors ${
                isOpen
                  ? 'bg-[#0E63E5]/15 text-[#0A3572] dark:bg-sky-400/25 dark:text-sky-100 decoration-[#0E63E5]'
                  : 'text-[#0E63E5] dark:text-[#60A5FA] decoration-[#0E63E5]/65 hover:bg-[#0E63E5]/10'
              }`}
            >
              {seg.value}
            </span>

            {isOpen && (
              <span
                role="tooltip"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className={`quiz-tooltip-spring absolute left-0 bottom-full mb-2 z-50 w-64 sm:w-72 rounded-xl border p-3 text-left text-xs shadow-popover block ${
                  isDark
                    ? 'border-sky-400/30 bg-[#071225] text-slate-100'
                    : 'border-[#B9D6FA] bg-white text-[#0A254E]'
                }`}
              >
                <span className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {term.termEn} · {term.termNe}
                    </span>
                  </span>
                  {pinnedId === term.id && (
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setPinnedId(null);
                        setHoveredId(null);
                      }}
                      className="p-0.5 rounded text-slate-400 hover:text-[#0E63E5] cursor-pointer shrink-0"
                      aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close tooltip'}
                    >
                      <X className="h-3 w-3" />
                    </span>
                  )}
                </span>
                <span className="block leading-relaxed font-normal">
                  <strong className="font-semibold">
                    {isNe ? 'सरल अर्थ: ' : 'Simple meaning: '}
                  </strong>
                  {isNe ? term.simpleNe : term.simpleEn}
                </span>
                <span className="block mt-1.5 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  <strong className="font-semibold">
                    {isNe ? 'उदाहरण: ' : 'Example: '}
                  </strong>
                  {isNe ? term.dailyExampleNe : term.dailyExampleEn}
                </span>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};
