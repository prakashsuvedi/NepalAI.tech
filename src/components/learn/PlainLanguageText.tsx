import React, { useMemo, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  getSortedGlossaryAliases,
  PlainGlossaryTerm,
} from '../../data/lessonPlainGlossary';

interface PlainLanguageTextProps {
  text: string;
  language: Language;
  theme: ThemeMode;
  className?: string;
}

interface Segment {
  kind: 'text' | 'term';
  value: string;
  term?: PlainGlossaryTerm;
}

function tokenizeFirstGlossaryMatches(text: string): Segment[] {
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

export const PlainLanguageText: React.FC<PlainLanguageTextProps> = ({
  text,
  language,
  theme,
  className = 'text-sm leading-relaxed whitespace-pre-line',
}) => {
  const isNe = language === 'ne';
  const isDark = theme === 'dark';
  const [activeTerm, setActiveTerm] = useState<PlainGlossaryTerm | null>(null);

  const segments = useMemo(() => tokenizeFirstGlossaryMatches(text), [text]);

  return (
    <div className="space-y-2.5">
      <p className={className}>
        {segments.map((seg, idx) => {
          if (seg.kind !== 'term' || !seg.term) {
            return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
          }

          const isSelected = activeTerm?.id === seg.term.id;
          return (
            <button
              key={`${seg.term.id}-${idx}`}
              type="button"
              onClick={() =>
                setActiveTerm((prev) => (prev?.id === seg.term?.id ? null : seg.term || null))
              }
              title={
                isNe
                  ? `${seg.term.termNe}: सरल अर्थ हेर्न थिच्नुहोस्`
                  : `${seg.term.termEn}: tap for plain-English meaning`
              }
              className={`inline font-semibold underline decoration-dotted underline-offset-4 cursor-pointer transition-colors rounded-xs px-0.5 ${
                isSelected
                  ? 'bg-[#0E63E5]/15 text-[#0A3572] dark:bg-sky-400/20 dark:text-sky-200 decoration-[#0E63E5]'
                  : 'text-[#0E63E5] dark:text-[#60A5FA] decoration-[#0E63E5]/60 hover:bg-[#0E63E5]/10'
              }`}
            >
              {seg.value}
            </button>
          );
        })}
      </p>

      {activeTerm && (
        <div
          className={`animate-fadeIn rounded-xl border p-3.5 text-xs space-y-1.5 ${
            isDark
              ? 'border-sky-400/25 bg-[#071225] text-slate-200'
              : 'border-[#B9D6FA] bg-white text-[#0A254E]'
          }`}
          role="region"
          aria-label={isNe ? activeTerm.termNe : activeTerm.termEn}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 font-bold text-[#0E63E5] dark:text-[#60A5FA]">
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {activeTerm.termEn} · {activeTerm.termNe}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTerm(null)}
              aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close word meaning'}
              className="p-1 rounded-md text-slate-400 hover:text-[#0E63E5] cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="leading-relaxed">
            <strong className="font-semibold">
              {isNe ? 'सरल अर्थ: ' : 'Plain meaning: '}
            </strong>
            {isNe ? activeTerm.simpleNe : activeTerm.simpleEn}
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="font-semibold">
              {isNe ? 'दैनिक उदाहरण: ' : 'Everyday example: '}
            </strong>
            {isNe ? activeTerm.dailyExampleNe : activeTerm.dailyExampleEn}
          </p>
        </div>
      )}
    </div>
  );
};
