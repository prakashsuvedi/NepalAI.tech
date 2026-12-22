import { CurriculumLessonRecord } from '../data/expandedBlueprintLessons';
import { LESSON_DEEP_GUIDES } from '../data/lessonPlainGlossary';

export const STUDIO_TTS_MAX_CHUNK_CHARS = 2000;

export function cleanSpeechText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[`*_#<>[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function splitSpeechChunks(
  rawText: string,
  maxChars = STUDIO_TTS_MAX_CHUNK_CHARS
): string[] {
  const cleaned = cleanSpeechText(rawText);
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const sentences = cleaned
    .split(/(?<=[।.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let buf = '';

  for (const sentence of sentences) {
    if (sentence.length > maxChars) {
      if (buf) {
        chunks.push(buf);
        buf = '';
      }
      const words = sentence.split(/\s+/);
      let wordBuf = '';
      for (const word of words) {
        if ((wordBuf + ' ' + word).trim().length > maxChars) {
          if (wordBuf) chunks.push(wordBuf.trim());
          wordBuf = word;
        } else {
          wordBuf = (wordBuf + ' ' + word).trim();
        }
      }
      if (wordBuf) chunks.push(wordBuf.trim());
      continue;
    }

    if ((buf + ' ' + sentence).trim().length > maxChars) {
      if (buf) chunks.push(buf.trim());
      buf = sentence;
    } else {
      buf = (buf + ' ' + sentence).trim();
    }
  }

  if (buf.trim()) chunks.push(buf.trim());
  return chunks;
}

export interface LessonNarrationSegment {
  sectionKey: string;
  sectionLabel: string;
  language: 'en' | 'ne';
  text: string;
}

export function buildLessonLanguageTexts(
  lesson: CurriculumLessonRecord,
  language: 'en' | 'ne'
): {
  title: string;
  subtitle: string;
  plainSummary: string;
  explanation: string;
  analogy: string;
  deepDive: string;
  workedExample: string;
  commonMistake: string;
  checklist: string;
  fullText: string;
} {
  const isNe = language === 'ne';
  const sep = isNe ? '। ' : '. ';

  const title = isNe ? lesson.titleNe || lesson.titleEn : lesson.titleEn;
  const subtitle = isNe ? lesson.subtitleNe || lesson.subtitleEn : lesson.subtitleEn;
  const explanation = isNe
    ? lesson.simpleExplanationNe || lesson.simpleExplanationEn
    : lesson.simpleExplanationEn;
  const analogy = isNe ? lesson.analogyNe || lesson.analogyEn : lesson.analogyEn;
  const deepDive = isNe
    ? lesson.technicalDeepDiveNe || lesson.technicalDeepDiveEn
    : lesson.technicalDeepDiveEn;
  const workedExample = isNe
    ? lesson.workedExampleNe || lesson.workedExampleEn
    : lesson.workedExampleEn;

  const deepGuide = LESSON_DEEP_GUIDES[lesson.chapterId];
  const plainSummary = deepGuide
    ? isNe
      ? deepGuide.plainSummaryNe
      : deepGuide.plainSummaryEn
    : '';
  const commonMistake = deepGuide
    ? isNe
      ? `${deepGuide.commonMistakeNe}। सट्टामा के गर्ने: ${deepGuide.doInsteadNe}। किन महत्त्वपूर्ण छ: ${deepGuide.whyItMattersNe}`
      : `${deepGuide.commonMistakeEn}. Do this instead: ${deepGuide.doInsteadEn}. Why this matters: ${deepGuide.whyItMattersEn}`
    : '';

  const checklistList = isNe
    ? lesson.checklistNe && lesson.checklistNe.length > 0
      ? lesson.checklistNe
      : lesson.checklistEn || []
    : lesson.checklistEn || [];
  const checklist = checklistList.filter(Boolean).join(sep);

  const fullText = [
    title,
    subtitle,
    plainSummary,
    explanation,
    analogy,
    deepDive,
    workedExample,
    commonMistake,
    checklist,
  ]
    .filter(Boolean)
    .join(sep);

  return {
    title,
    subtitle,
    plainSummary,
    explanation,
    analogy,
    deepDive,
    workedExample,
    commonMistake,
    checklist,
    fullText,
  };
}

/**
 * Produces exact bilingual narration chunks matching BlueprintLessonModal's
 * Listen buttons (both Full Lesson & per-section clips) for server pre-warming
 * and offline study pack extraction.
 */
export function collectExactLessonAudioSegments(
  lesson: CurriculumLessonRecord,
  options?: { includeSectionClips?: boolean }
): LessonNarrationSegment[] {
  const includeSectionClips = options?.includeSectionClips ?? true;
  const out: LessonNarrationSegment[] = [];
  const seen = new Set<string>();

  const pushChunks = (
    language: 'en' | 'ne',
    sectionKey: string,
    sectionLabel: string,
    rawText: string
  ) => {
    if (!rawText.trim()) return;
    const chunks = splitSpeechChunks(rawText, STUDIO_TTS_MAX_CHUNK_CHARS);
    chunks.forEach((chunk, idx) => {
      const key = `${language}:${chunk}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push({
          sectionKey: chunks.length > 1 ? `${sectionKey}-part-${idx + 1}` : sectionKey,
          sectionLabel:
            chunks.length > 1 ? `${sectionLabel} (${idx + 1}/${chunks.length})` : sectionLabel,
          language,
          text: chunk,
        });
      }
    });
  };

  for (const lang of ['en', 'ne'] as const) {
    const t = buildLessonLanguageTexts(lesson, lang);
    pushChunks(
      lang,
      'full',
      lang === 'ne' ? 'पूर्ण पाठ अडियो (नेपाली)' : 'Full Lesson Audio (English)',
      t.fullText
    );

    if (includeSectionClips) {
      pushChunks(lang, 'plain-summary', lang === 'ne' ? 'सरल सारांश' : 'Plain Summary', t.plainSummary);
      pushChunks(lang, 'explanation', lang === 'ne' ? 'सरल व्याख्या' : 'Simple Explanation', t.explanation);
      pushChunks(lang, 'analogy', lang === 'ne' ? 'नेपाल उदाहरण' : 'Nepal Analogy', t.analogy);
      pushChunks(lang, 'deep-dive', lang === 'ne' ? 'प्राविधिक गहिराइ' : 'Technical Deep Dive', t.deepDive);
      pushChunks(lang, 'worked-example', lang === 'ne' ? 'हल गरिएको उदाहरण' : 'Worked Example', t.workedExample);
      pushChunks(lang, 'common-mistake', lang === 'ne' ? 'सामान्य गल्ती र सुधार' : 'Beginner Pitfall & Fix', t.commonMistake);
      pushChunks(lang, 'checklist', lang === 'ne' ? 'व्यावहारिक अभ्यास' : 'Practical Checklist', t.checklist);
    }
  }

  return out;
}
