import { apiFetch } from './apiClient';
import { Language } from '../types';

export interface NarrationState {
  activeKey: string | null;
  status: 'idle' | 'loading' | 'playing' | 'paused' | 'error';
  chunkIndex: number;
  totalChunks: number;
  currentTime: number;
  duration: number;
  engine?: 'studio' | 'browser' | null;
  voiceLabel?: string;
  errorMessage?: string;
}

type Listener = (state: NarrationState) => void;

// Send up to 2,000 chars per request so an entire lesson section reads seamlessly
// in 1 studio call instead of choppy fragments or burning 4× daily quota.
const MAX_CHUNK_CHARS = 2000;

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
  engine: null,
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
 * so narration reads EVERY word shown in the selected lesson/section without truncation.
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

interface FetchStudioAudioResult {
  url: string;
  voiceLabel?: string;
}

class StudioTtsError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function fetchChunkBlobUrl(text: string, lang: Language): Promise<FetchStudioAudioResult> {
  const cacheKey = `${lang}:v2:${simpleHash(text)}`;
  const cached = blobCache.get(cacheKey);
  if (cached) {
    return {
      url: cached,
      voiceLabel: lang === 'ne' ? 'Studio Nepali (Kore)' : 'Studio English (Zephyr)',
    };
  }

  const res = await apiFetch('/api/tts/narrate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      language: lang,
    }),
  });

  if (!res.ok) {
    let errBody: any = null;
    try {
      errBody = await res.json();
    } catch {
      // ignore non-JSON
    }
    throw new StudioTtsError(
      errBody?.error || `TTS HTTP ${res.status}`,
      res.status,
      errBody?.code
    );
  }

  const payload = await res.json();
  if (!payload?.audioBase64) {
    throw new StudioTtsError('Empty audio payload', 502, 'TTS_EMPTY');
  }
  const url = base64ToBlobUrl(payload.audioBase64, payload.mimeType || 'audio/wav');
  if (blobCache.size >= 80) {
    const oldest = blobCache.keys().next().value;
    if (oldest) {
      const oldUrl = blobCache.get(oldest);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      blobCache.delete(oldest);
    }
  }
  blobCache.set(cacheKey, url);
  return {
    url,
    voiceLabel: lang === 'ne' ? `Studio Nepali (${payload.voice || 'Kore'})` : `Studio English (${payload.voice || 'Zephyr'})`,
  };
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

/**
 * Picks the highest-quality installed browser voice.
 * Returns null for Nepali if NO genuine Nepali/Devanagari voice is installed
 * so we NEVER silently play garbage or broken English pronunciation for Nepali text.
 */
function pickBestDeviceVoice(lang: Language): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  if (lang === 'ne') {
    const neVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ne'));
    if (neVoices.length > 0) {
      return neVoices.find((v) => /natural|neural|google|enhanced/i.test(v.name)) || neVoices[0];
    }
    // Check Hindi/Devanagari voice only if clearly labeled
    const hiVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('hi'));
    if (hiVoices.length > 0) {
      return hiVoices.find((v) => /natural|neural|google|enhanced/i.test(v.name)) || hiVoices[0];
    }
    return null;
  }

  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (enVoices.length === 0) return null;

  // Strongly prefer natural/neural/Google/Siri voices over robotic compact voices
  const preferred = enVoices.find((v) => /natural|neural|online|google us english|google uk|samantha|enhanced|premium/i.test(v.name));
  return preferred || enVoices[0];
}

function speakWithBrowserFallback(
  text: string,
  lang: Language,
  nonce: number,
  voice: SpeechSynthesisVoice,
  onDone: () => void,
  onFail: () => void
) {
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.voice = voice;
    utter.lang = voice.lang;
    utter.rate = Math.max(0.8, Math.min(1.3, currentRate));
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
    engine: null,
    voiceLabel: undefined,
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
    const result = await fetchChunkBlobUrl(chunkText, currentLang);
    if (sessionNonce !== nonce) return;

    const audio = new Audio(result.url);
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
      emit({
        status: 'error',
        engine: null,
        errorMessage:
          currentLang === 'ne'
            ? 'अडियो फाइल प्ले गर्न सकिएन। कृपया फेरि क्लिक गरी प्रयास गर्नुहोस्।'
            : 'Unable to play the audio clip. Please click Listen to retry.',
      });
    };

    currentAudio = audio;
    await audio.play();
    if (sessionNonce === nonce) {
      emit({
        status: 'playing',
        engine: 'studio',
        voiceLabel: result.voiceLabel,
        chunkIndex: index,
        totalChunks: currentChunks.length,
        errorMessage: undefined,
      });
    }
  } catch (err: any) {
    if (sessionNonce !== nonce) return;

    const isQuota = err instanceof StudioTtsError && (err.status === 429 || err.code === 'TTS_QUOTA_EXCEEDED');
    const deviceVoice = pickBestDeviceVoice(currentLang);

    // Only fall back to device voice when a genuinely suitable voice exists
    // (AND always show an honest status label so users know when Studio quota is reached).
    if (deviceVoice) {
      emit({
        status: 'playing',
        engine: 'browser',
        voiceLabel: deviceVoice.name,
        chunkIndex: index,
        totalChunks: currentChunks.length,
        errorMessage: isQuota
          ? currentLang === 'ne'
            ? `स्टुडियो आवाजको दैनिक सीमा पूरा भएकोले डिभाइस आवाज (${deviceVoice.name}) प्रयोग हुँदैछ।`
            : `Daily studio voice limit reached — using your device voice (${deviceVoice.name}).`
          : undefined,
      });
      speakWithBrowserFallback(
        chunkText,
        currentLang,
        nonce,
        deviceVoice,
        () => void playChunkAt(index + 1, key, nonce),
        () => {
          emit({
            status: 'error',
            engine: null,
            errorMessage:
              currentLang === 'ne'
                ? 'अडियो सेवा हाल उपलब्ध छैन। कृपया केही समयपछि पुनः प्रयास गर्नुहोस्।'
                : 'Audio narration is temporarily unavailable. Please try again shortly.',
          });
        }
      );
      return;
    }

    // No genuine Nepali/English device voice available — report honestly instead of playing silence/gibberish!
    emit({
      status: 'error',
      engine: null,
      errorMessage: isQuota
        ? currentLang === 'ne'
          ? 'स्टुडियो नेपाली आवाजको दैनिक सीमा पूरा भएको छ र यस डिभाइसमा नेपाली आवाज उपलब्ध छैन। कृपया केही समयपछि पुनः प्रयास गर्नुहोस् वा पाठ पढ्नुहोस्।'
          : 'Daily studio voice limit has been reached. Please try again later while reading the lesson text.'
        : currentLang === 'ne'
          ? 'स्टुडियो नेपाली आवाज अहिले उपलब्ध छैन। कृपया पुनः प्रयास गर्नुहोस्।'
          : 'Studio narration is temporarily unavailable. Please try again.',
    });
  }
}

/**
 * Toggle narration for any Academy content block.
 * Pass ONLY the exact visible course text (no invented intros or off-course commentary).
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
