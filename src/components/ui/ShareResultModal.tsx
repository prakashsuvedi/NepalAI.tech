import React, { useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Link2,
  Share2,
  Smartphone,
  Monitor,
  X,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  buildEmbedBacklinkHtml,
  renderViralShareCardDataUrl,
  ShareCardFormat,
  ViralSharePayload,
} from '../../utils/shareResultCards';

interface ShareResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: ViralSharePayload | null;
  theme?: ThemeMode;
  language?: Language;
}

export const ShareResultModal: React.FC<ShareResultModalProps> = ({
  isOpen,
  onClose,
  payload,
  theme = 'dark',
  language = 'en',
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [format, setFormat] = useState<ShareCardFormat>('story');
  const [captionLang, setCaptionLang] = useState<'ne' | 'en'>(isNe ? 'ne' : 'en');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isRendering, setIsRendering] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    setCaptionLang(isNe ? 'ne' : 'en');
  }, [isNe]);

  useEffect(() => {
    if (!isOpen || !payload) {
      setPreviewUrl('');
      return;
    }

    let cancelled = false;
    setIsRendering(true);
    void renderViralShareCardDataUrl(payload, format)
      .then((dataUrl) => {
        if (!cancelled) {
          setPreviewUrl(dataUrl);
          setIsRendering(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPreviewUrl('');
          setIsRendering(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, payload, format]);

  if (!isOpen || !payload) return null;

  const activeCaption = captionLang === 'ne' ? payload.captionNe : payload.captionEn;
  const embedHtml = buildEmbedBacklinkHtml(payload);

  const handleCopyText = async (
    text: string,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 2000);
    } catch {
      // Fallback ignored on restricted contexts
    }
  };

  const handleDownloadPng = () => {
    if (!previewUrl) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = `${payload.fileNameBase}-${format}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      await handleCopyText(`${activeCaption}\n\n${payload.shareUrl}`, setCopiedCaption);
      return;
    }

    try {
      if (previewUrl && typeof navigator.canShare === 'function') {
        const res = await fetch(previewUrl);
        const blob = await res.blob();
        const file = new File([blob], `${payload.fileNameBase}-${format}.png`, {
          type: 'image/png',
        });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: payload.title,
            text: activeCaption,
            url: payload.shareUrl,
            files: [file],
          });
          return;
        }
      }

      await navigator.share({
        title: payload.title,
        text: activeCaption,
        url: payload.shareUrl,
      });
    } catch {
      // User canceled share sheet
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isNe ? 'परिणाम कार्ड सेयर गर्नुहोस्' : 'Share Result Card & Link'}
    >
      <div
        className={`w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl border shadow-2xl ${
          isDark
            ? 'border-blue-300/20 bg-[#0A162D] text-slate-100'
            : 'border-[#CFE1F9] bg-white text-[#0A254E]'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 px-5 py-4 border-b ${
            isDark ? 'border-blue-300/15' : 'border-[#DCEAFB]'
          }`}
        >
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold font-display truncate">
              {isNe ? 'परिणाम कार्ड र लिङ्क सेयर गर्नुहोस्' : 'Share Result Card & Direct Link'}
            </h3>
            <p className={`text-xs truncate ${isDark ? 'text-blue-200/75' : 'text-slate-600'}`}>
              {isNe
                ? 'QR कोड सहितको PNG कार्ड डाउनलोड वा सोसल मिडियामा सेयर गर्नुहोस्'
                : 'Download a scannable QR PNG card or copy a pre-filled calculation link'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close share dialog'}
            className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
              isDark
                ? 'border-blue-300/20 text-slate-300 hover:bg-white/10 hover:text-white'
                : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left: Visual Card Preview */}
          <div className="md:col-span-6 space-y-3">
            <div
              className={`grid grid-cols-2 gap-1 p-1 rounded-xl border text-xs ${
                isDark ? 'bg-[#071124] border-blue-300/15' : 'bg-[#F3F8FE] border-[#CFE1F9]'
              }`}
            >
              <button
                type="button"
                onClick={() => setFormat('story')}
                className={`min-h-[38px] px-2.5 py-1.5 rounded-lg font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  format === 'story'
                    ? 'bg-[#0E63E5] text-white'
                    : isDark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-[#0A3572] hover:bg-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>4:5 Mobile (1080×1350)</span>
              </button>
              <button
                type="button"
                onClick={() => setFormat('landscape')}
                className={`min-h-[38px] px-2.5 py-1.5 rounded-lg font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  format === 'landscape'
                    ? 'bg-[#0E63E5] text-white'
                    : isDark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-[#0A3572] hover:bg-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Landscape (1200×630)</span>
              </button>
            </div>

            <div
              className={`rounded-2xl border overflow-hidden flex items-center justify-center p-3 min-h-[240px] ${
                isDark ? 'border-blue-300/15 bg-[#060E1F]' : 'border-[#CFE1F9] bg-[#F4F8FE]'
              }`}
            >
              {isRendering ? (
                <div className={`text-xs font-medium ${isDark ? 'text-blue-200' : 'text-[#0A3572]'}`}>
                  {isNe ? 'कार्ड तयार हुँदैछ...' : 'Generating high-DPI PNG card...'}
                </div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt={payload.title}
                  className="max-h-[360px] w-auto rounded-xl shadow-md object-contain"
                />
              ) : (
                <div className="text-xs text-slate-500">Preview unavailable</div>
              )}
            </div>
          </div>

          {/* Right: Actions, Share Link, Captions & Embed */}
          <div className="md:col-span-6 space-y-4">
            {/* Primary Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={!previewUrl}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>{isNe ? 'PNG कार्ड डाउनलोड' : 'Download PNG Card'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  isDark
                    ? 'border-blue-300/25 bg-white/[0.06] hover:bg-white/[0.12] text-white'
                    : 'border-[#CFE1F9] bg-[#F4F8FE] hover:bg-[#E7F0FD] text-[#0A3572]'
                }`}
              >
                <Share2 className="h-4 w-4" />
                <span>{isNe ? 'सोसल मिडियामा सेयर' : 'Share Now'}</span>
              </button>
            </div>

            {/* Direct Pre-filled URL */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <Link2 className="h-3.5 w-3.5 text-[#0E63E5]" />
                  <span>{isNe ? 'सिधा गणना लिङ्क (Shareable URL)' : 'Direct Pre-Filled URL'}</span>
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={payload.shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className={`flex-1 min-w-0 min-h-[40px] rounded-xl border px-3 text-xs font-mono ${
                    isDark
                      ? 'border-blue-300/20 bg-[#071124] text-blue-200'
                      : 'border-[#CFE1F9] bg-[#F8FBFF] text-[#0A3572]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => void handleCopyText(payload.shareUrl, setCopiedLink)}
                  className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    isDark
                      ? 'border-blue-300/20 bg-white/[0.06] hover:bg-white/[0.12] text-white'
                      : 'border-[#CFE1F9] bg-white hover:bg-[#F3F8FE] text-[#0A3572]'
                  }`}
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedLink ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                </button>
              </div>
            </div>

            {/* Ready-to-Post Social Caption */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">
                  {isNe ? 'TikTok / Facebook / LinkedIn क्याप्सन' : 'Ready Social Caption'}
                </span>
                <div
                  className={`flex rounded-lg p-0.5 text-[11px] border ${
                    isDark ? 'bg-[#071124] border-blue-300/15' : 'bg-[#F3F8FE] border-[#CFE1F9]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setCaptionLang('ne')}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      captionLang === 'ne' ? 'bg-[#0E63E5] text-white' : ''
                    }`}
                  >
                    नेपाली
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaptionLang('en')}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      captionLang === 'en' ? 'bg-[#0E63E5] text-white' : ''
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
              <textarea
                readOnly
                rows={4}
                value={activeCaption}
                onFocus={(e) => e.currentTarget.select()}
                className={`w-full rounded-xl border p-3 text-xs leading-relaxed resize-none ${
                  isDark
                    ? 'border-blue-300/20 bg-[#071124] text-slate-200'
                    : 'border-[#CFE1F9] bg-[#F8FBFF] text-[#0A254E]'
                }`}
              />
              <button
                type="button"
                onClick={() => void handleCopyText(activeCaption, setCopiedCaption)}
                className={`w-full min-h-[40px] rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                  isDark
                    ? 'border-blue-300/20 bg-white/[0.04] hover:bg-white/[0.1] text-slate-200'
                    : 'border-[#CFE1F9] bg-white hover:bg-[#F3F8FE] text-[#0A3572]'
                }`}
              >
                {copiedCaption ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copiedCaption
                    ? isNe
                      ? 'क्याप्सन कपी भयो'
                      : 'Caption Copied'
                    : isNe
                      ? 'क्याप्सन र लिङ्क कपी गर्नुहोस्'
                      : 'Copy Post Caption'}
                </span>
              </button>
            </div>

            {/* Optional Website Backlink / Embed Snippet */}
            <div className={`pt-2 border-t ${isDark ? 'border-blue-300/15' : 'border-[#DCEAFB]'}`}>
              <button
                type="button"
                onClick={() => setShowEmbed((v) => !v)}
                className={`text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                  isDark ? 'text-blue-300 hover:text-white' : 'text-[#0E63E5] hover:text-[#0A3572]'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>
                  {isNe ? 'ब्लग वा वेबसाइटमा एम्बेड / लिङ्क राख्नुहोस्' : 'Embed / Link Badge on Your Website'}
                </span>
              </button>

              {showEmbed && (
                <div className="mt-2 space-y-2">
                  <textarea
                    readOnly
                    rows={3}
                    value={embedHtml}
                    onFocus={(e) => e.currentTarget.select()}
                    className={`w-full rounded-xl border p-2.5 text-[11px] font-mono resize-none ${
                      isDark
                        ? 'border-blue-300/20 bg-[#071124] text-blue-200'
                        : 'border-[#CFE1F9] bg-[#F8FBFF] text-[#0A3572]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => void handleCopyText(embedHtml, setCopiedEmbed)}
                    className={`min-h-[36px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      isDark
                        ? 'border-blue-300/20 bg-white/[0.05] text-white'
                        : 'border-[#CFE1F9] bg-white text-[#0A3572]'
                    }`}
                  >
                    {copiedEmbed ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedEmbed ? 'HTML Copied' : 'Copy HTML Snippet'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
