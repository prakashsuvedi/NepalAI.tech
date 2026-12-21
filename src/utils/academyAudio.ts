import { apiFetch } from './apiClient';
import { Language } from '../types';

export interface NarrationState {
  activeKey: string | null;
  status: 'idle' | 'loading' | 'playing' | 'paused' | 'error';
  chunkIndex: number;
  totalChunks: number;
  currentTime: number;
  duration: number;
  errorMessage?: string;
}

type Listener = (state: NarrationState) => void;

const MAX_CHUNK_CHARS = 760;

const blobCache = new Map<string, string>();
let currentAudio: HTMLAudioElement | null = null;
let currentChunks: string[] = [];
let currentChunkIndex = 0;
let currentLang: Language = 'en';
let currentRate = 1.0;
let sessionNonce = 0;
let activeState: NarrationState = {
  activeKey: null,
  status: 'idle',
  chunkIndex: 0,
  totalChunks: 0,
  currentTime: 0,
  duration: 0,
};

const listeners = new Set<Listener>();

function emit(patch: Partial<NarrationState>) {
  activeState = { ...activeState, ...patch };
  listeners.forEach((fn) => fn(activeState));
}

export function subscribeNarration(listener: Listener): () => void {
  listeners.add(listener);
  listener(activeState);
  return () => {
    listeners.delete(listener);
  };
}

export function getNarrationState(): NarrationState {
  return activeState;
}

export function setNarrationRate(rate: number) {
  currentRate = rate;
  if (currentAudio) {
    currentAudio.playbackRate = rate;
  }
}

export function seekNarration(seconds: number) {
  if (currentAudio && Number.isFinite(seconds)) {
    currentAudio.currentTime = seconds;
    emit({ currentTime: seconds });
  }
}

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[`*_#<>[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits long English or Nepali (Devanagari danda `।`) text into sentence-safe chunks
 * so Gemini TTS reads ALL content faithfully start-to-finish without truncation.
 */
export function splitIntoSpeechChunks(rawText: string, maxChars = MAX_CHUNK_CHARS): string[] {
  const cleaned = cleanTextForSpeech(rawText);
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
      // Split overly long sentence by commas / spaces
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

function base64ToBlobUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

function simpleHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return (h >>> 0).toString(36);
}

async function fetchChunkBlobUrl(text: string, lang: Language, keyPrefix: string): Promise<string> {
  const cacheKey = `${lang}:${keyPrefix}:${simpleHash(text)}`;
  const cached = blobCache.get(cacheKey);
  if (cached) return cached;

  const res = await apiFetch('/api/tts/narrate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      language: lang,
      cacheKey,
    }),
  });

  if (!res.ok) {
    throw new Error(`TTS HTTP ${res.status}`);
  }
  const payload = await res.json();
  if (!payload?.audioBase64) {
    throw new Error('Empty audio payload');
  }
  const url = base64ToBlobUrl(payload.audioBase64, payload.mimeType || 'audio/wav');
  if (blobCache.size >= 60) {
    const oldest = blobCache.keys().next().value;
    if (oldest) {
      const oldUrl = blobCache.get(oldest);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      blobCache.delete(oldest);
    }
  }
  blobCache.set(cacheKey, url);
  return url;
}

function stopBrowserSpeech() {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
}

function speakWithBrowserFallback(
  text: string,
  lang: Language,
  nonce: number,
  onDone: () => void,
  onFail: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onFail();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices() || [];
    const targetPrefix = lang === 'ne' ? ['ne-np', 'ne', 'hi-in', 'hi'] : ['en-us', 'en-gb', 'en'];
    let matchedVoice: SpeechSynthesisVoice | undefined;
    for (const prefix of targetPrefix) {
      matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (matchedVoice) break;
    }
    if (matchedVoice) {
      utter.voice = matchedVoice;
      utter.lang = matchedVoice.lang;
    } else {
      utter.lang = lang === 'ne' ? 'ne-NP' : 'en-US';
    }
    utter.rate = Math.max(0.75, Math.min(1.4, currentRate));
    utter.onend = () => {
      if (sessionNonce === nonce) onDone();
    };
    utter.onerror = () => {
      if (sessionNonce === nonce) onFail();
    };
    window.speechSynthesis.speak(utter);
  } catch {
    onFail();
  }
}

export function stopNarration() {
  sessionNonce += 1;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.ontimeupdate = null;
    currentAudio.onloadedmetadata = null;
    currentAudio = null;
  }
  stopBrowserSpeech();
  currentChunks = [];
  currentChunkIndex = 0;
  emit({
    activeKey: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    currentTime: 0,
    duration: 0,
    errorMessage: undefined,
  });
}

async function playChunkAt(index: number, key: string, nonce: number) {
  if (sessionNonce !== nonce) return;
  if (index >= currentChunks.length) {
    stopNarration();
    return;
  }

  currentChunkIndex = index;
  const chunkText = currentChunks[index];
  emit({
    activeKey: key,
    status: 'loading',
    chunkIndex: index,
    totalChunks: currentChunks.length,
    errorMessage: undefined,
  });

  try {
    const blobUrl = await fetchChunkBlobUrl(chunkText, currentLang, `${key}:c${index}`);
    if (sessionNonce !== nonce) return;

    const audio = new Audio(blobUrl);
    audio.playbackRate = currentRate;
    audio.onloadedmetadata = () => {
      if (sessionNonce === nonce) emit({ duration: audio.duration || 0 });
    };
    audio.ontimeupdate = () => {
      if (sessionNonce === nonce) emit({ currentTime: audio.currentTime || 0 });
    };
    audio.onended = () => {
      if (sessionNonce !== nonce) return;
      void playChunkAt(index + 1, key, nonce);
    };
    audio.onerror = () => {
      if (sessionNonce !== nonce) return;
      speakWithBrowserFallback(
        chunkText,
        currentLang,
        nonce,
        () => void playChunkAt(index + 1, key, nonce),
        () => {
          emit({
            status: 'error',
            errorMessage:
              currentLang === 'ne'
                ? 'अडियो प्ले गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।'
                : 'Audio playback failed. Please try again.',
          });
        }
      );
    };

    currentAudio = audio;
    await audio.play();
    if (sessionNonce === nonce) {
      emit({ status: 'playing', chunkIndex: index, totalChunks: currentChunks.length });
    }
  } catch {
    if (sessionNonce !== nonce) return;
    // Smooth browser speech fallback when server TTS is unavailable/offline
    emit({ status: 'playing', chunkIndex: index, totalChunks: currentChunks.length });
    speakWithBrowserFallback(
      chunkText,
      currentLang,
      nonce,
      () => void playChunkAt(index + 1, key, nonce),
      () => {
        emit({
          status: 'error',
          errorMessage:
            currentLang === 'ne'
              ? 'अडियो सेवा हाल उपलब्ध छैन।'
              : 'Audio narration is temporarily unavailable.',
        });
      }
    );
  }
}

/**
 * Toggle narration for any Academy content block.
 * - Clicking same active key pauses/resumes when playing audio.
 * - Clicking a new key stops previous audio and reads the full new content verbatim.
 */
export async function toggleNarration(params: {
  key: string;
  text: string;
  language: Language;
  rate?: number;
}) {
  const { key, text, language, rate } = params;
  if (typeof rate === 'number') {
    currentRate = rate;
  }

  // Pause / resume same clip
  if (activeState.activeKey === key && currentAudio) {
    if (activeState.status === 'playing') {
      currentAudio.pause();
      emit({ status: 'paused' });
      return;
    }
    if (activeState.status === 'paused') {
      currentAudio.playbackRate = currentRate;
      await currentAudio.play().catch(() => {});
      emit({ status: 'playing' });
      return;
    }
  }

  // Clicking same loading/fallback clip stops it
  if (activeState.activeKey === key && (activeState.status === 'loading' || activeState.status === 'playing')) {
    stopNarration();
    return;
  }

  stopNarration();
  const chunks = splitIntoSpeechChunks(text);
  if (chunks.length === 0) return;

  currentChunks = chunks;
  currentLang = language;
  const nonce = sessionNonce;
  await playChunkAt(0, key, nonce);
}
