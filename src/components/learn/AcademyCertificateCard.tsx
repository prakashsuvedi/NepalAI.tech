import React, { useEffect, useMemo, useState } from 'react';
import { Award, Calendar } from 'lucide-react';
import {
  buildCertificateData,
  CertificateInputParams,
  generateCertificateQrDataUrl,
  PRAKASH_SUVEDI_SIGNATURE_SVG,
} from '../../utils/certificateTemplate';

interface AcademyCertificateCardProps extends CertificateInputParams {
  className?: string;
}

export const AcademyCertificateCard: React.FC<AcademyCertificateCardProps> = (props) => {
  const { className = '', language = 'en' } = props;
  const lang: 'en' | 'ne' = language === 'ne' ? 'ne' : 'en';
  const isNe = lang === 'ne';

  const data = useMemo(
    () =>
      buildCertificateData({
        certificateId: props.certificateId,
        recipientName: props.recipientName,
        fallbackName: props.fallbackName,
        courseTitle: props.courseTitle,
        courseSubtitle: props.courseSubtitle,
        examScore: props.examScore,
        totalModules: props.totalModules,
        issuedAt: props.issuedAt,
        totalXp: props.totalXp,
        verifyUrl: props.verifyUrl,
        isSample: props.isSample,
        instructorName: props.instructorName,
        instructorRoleEn: props.instructorRoleEn,
        instructorRoleNe: props.instructorRoleNe,
        instructorOrganization: props.instructorOrganization,
        language: lang,
      }),
    [
      props.certificateId,
      props.recipientName,
      props.fallbackName,
      props.courseTitle,
      props.courseSubtitle,
      props.examScore,
      props.totalModules,
      props.issuedAt,
      props.totalXp,
      props.verifyUrl,
      props.isSample,
      props.instructorName,
      props.instructorRoleEn,
      props.instructorRoleNe,
      props.instructorOrganization,
      lang,
    ]
  );

  const [qrUrl, setQrUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    void generateCertificateQrDataUrl(data.verifyUrl).then((url) => {
      if (active) setQrUrl(url);
    });
    return () => {
      active = false;
    };
  }, [data.verifyUrl]);

  return (
    <div
      className={`relative w-full bg-white text-[#0A254E] border-[2.5px] border-[#60A9F8] rounded-2xl overflow-hidden shadow-[0_14px_38px_-14px_rgba(10,53,114,0.22)] select-none ${className}`}
      style={{ aspectRatio: '1.414 / 1' }}
      role="img"
      aria-label={`${isNe ? 'समापन प्रमाणपत्र' : 'Certificate of Completion'} - ${data.recipientName}`}
    >
      {/* Sample badge */}
      {data.isSample && (
        <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-2.5 py-0.5 rounded border border-[#0E63E5] bg-[#EBF4FF]/95 text-[#0A3572] text-[9px] sm:text-[10px] font-extrabold tracking-widest uppercase">
          {isNe ? 'नमूना प्रतिलिपि' : 'SAMPLE PREVIEW'}
        </span>
      )}

      {/* Top-left layered blue wave */}
      <svg
        className="absolute top-0 left-0 w-[31%] h-[30%] pointer-events-none z-0"
        viewBox="0 0 360 250"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0H210C120 42 52 108 0 212V0Z" fill="#DCEEFF" />
        <path d="M0 0H172C94 34 38 90 0 176V0Z" fill="#9BC9FB" />
        <path d="M0 0H134C68 28 24 72 0 138V0Z" fill="#2A84EE" />
        <path d="M0 0H92C44 20 14 54 0 98V0Z" fill="#0B54B8" />
      </svg>

      {/* Bottom-right layered blue wave */}
      <svg
        className="absolute bottom-0 right-0 w-[26%] h-[20%] pointer-events-none z-0"
        viewBox="0 0 300 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M300 160H18C136 142 228 92 300 0V160Z" fill="#D5E8FE" />
        <path d="M300 160H96C190 140 252 96 300 28V160Z" fill="#63ACF8" />
        <path d="M300 160H168C228 142 268 106 300 58V160Z" fill="#0E63E5" />
      </svg>

      {/* Left Himalayan watermark */}
      <svg
        className="absolute left-0 bottom-[13%] w-[38%] opacity-25 pointer-events-none z-0"
        viewBox="0 0 420 200"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 200L110 62L168 134L228 84L335 200H0Z" fill="#90C2F7" />
        <path d="M110 62L138 112L116 105L96 126L82 110L110 62Z" fill="#FFFFFF" />
        <path d="M0 200L68 122L126 178L192 128L280 200H0Z" fill="#C4E0FC" opacity="0.72" />
      </svg>

      {/* Right Himalayan watermark */}
      <svg
        className="absolute right-0 bottom-[11%] w-[34%] opacity-22 pointer-events-none z-0"
        viewBox="0 0 400 200"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 200L165 92L232 146L298 48L400 165V200H40Z" fill="#90C2F7" />
        <path d="M298 48L326 98L302 92L284 114L270 96L298 48Z" fill="#FFFFFF" />
        <path d="M120 200L215 124L272 174L345 110L400 170V200H120Z" fill="#C4E0FC" opacity="0.72" />
      </svg>

      {/* Content Layer */}
      <div className="relative z-10 h-full w-full flex flex-col justify-between px-[5%] py-[4.2%]">
        {/* Header */}
        <div className="grid grid-cols-3 items-start gap-2">
          <div />
          <div className="flex flex-col items-center gap-1.5">
            <img
              src="/nepalai-logo-light.png"
              alt="NepalAI"
              className="h-7 sm:h-10 lg:h-12 w-auto object-contain"
              decoding="async"
            />
            <div className="flex items-center gap-2 text-[9px] sm:text-[11px] font-semibold tracking-[0.12em] text-[#06357A] whitespace-nowrap">
              <span className="hidden sm:inline-block w-8 lg:w-12 h-px bg-[#68ADF8]" />
              <span>{isNe ? 'सिक्नुहोस् • बढ्नुहोस् • हासिल गर्नुहोस्' : 'Learn • Grow • Achieve'}</span>
              <span className="hidden sm:inline-block w-8 lg:w-12 h-px bg-[#68ADF8]" />
            </div>
          </div>

          <div
            className="text-right italic text-[8px] sm:text-[10.5px] lg:text-[12px] leading-tight text-[#06357A] font-medium"
            style={{ fontFamily: "'Playfair Display', 'Noto Sans Devanagari', Georgia, serif" }}
          >
            {isNe ? (
              <>
                स्मार्ट र जोडिएको
                <br />
                संसारका लागि
                <br />
                गुणस्तरीय शिक्षा
              </>
            ) : (
              <>
                Education for a
                <br />
                Smarter, More
                <br />
                Connected World
              </>
            )}
            <svg className="w-12 sm:w-20 h-2.5 ml-auto mt-0.5" viewBox="0 0 140 20" fill="none" aria-hidden="true">
              <path d="M4 16C44 2 96 2 136 12C94 6 46 8 4 16Z" fill="#59A5F8" />
            </svg>
          </div>
        </div>

        {/* Body */}
        <div className="text-center flex flex-col items-center justify-center my-auto px-2">
          <h3
            className="text-lg sm:text-3xl lg:text-4xl font-bold text-[#05337A] leading-tight tracking-tight"
            style={{ fontFamily: "'Playfair Display', 'Noto Sans Devanagari', Georgia, serif" }}
          >
            {isNe ? 'समापन प्रमाणपत्र' : 'Certificate of Completion'}
          </h3>
          <p className="text-[9px] sm:text-xs lg:text-sm text-[#243B5A] font-medium mt-1 sm:mt-1.5">
            {isNe ? 'यो प्रमाणित गरिन्छ कि' : 'This is to certify that'}
          </p>
          <div
            className="text-xl sm:text-4xl lg:text-5xl text-[#05337A] leading-tight my-0.5 sm:my-1 px-2 truncate max-w-full"
            style={{ fontFamily: "'Great Vibes', 'Playfair Display', 'Noto Sans Devanagari', Georgia, serif" }}
          >
            {data.recipientName}
          </div>
          <div className="flex items-center justify-center gap-1.5 w-[66%] my-1 sm:my-1.5">
            <span className="flex-1 h-px bg-gradient-to-r from-blue-200/40 to-[#2D84EC]" />
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rotate-45 bg-[#0E63E5] shrink-0" />
            <span className="flex-1 h-px bg-gradient-to-l from-blue-200/40 to-[#2D84EC]" />
          </div>
          <p className="text-[9px] sm:text-xs lg:text-sm text-[#243B5A] font-medium">
            {isNe ? 'ले सफलतापूर्वक पूरा गर्नुभएको छ' : 'has successfully completed the'}
          </p>
          <div
            className="text-xs sm:text-xl lg:text-2xl font-bold text-[#05337A] leading-snug mt-0.5 line-clamp-2 max-w-[85%]"
            style={{ fontFamily: "'Playfair Display', 'Noto Sans Devanagari', Georgia, serif" }}
          >
            {data.courseTitle}
          </div>
          <p className="text-[8px] sm:text-[11px] lg:text-xs font-semibold text-[#0E3F86] mt-0.5">
            {isNe
              ? `(${data.totalModules} अध्याय · प्राप्तांक ${data.examScore}% · ${data.gradeLabelNe})`
              : `(${data.totalModules} Modules · Score ${data.examScore}% · ${data.gradeLabelEn})`}
          </p>
          <p className="hidden sm:block text-[9.5px] lg:text-[11px] text-[#274060] leading-snug mt-1.5 max-w-[70%]">
            {isNe
              ? 'उहाँको लगनशीलता, अभ्यास र उत्कृष्ट प्रदर्शनको कदरस्वरूप। नेपालएआईसँगै निरन्तर सिक्नुहोस्!'
              : 'in recognition of their dedication and hard work. Keep learning and achieving more with NepalAI!'}
          </p>
        </div>

        {/* Footer: Seal, Date, Certificate ID, QR, Signature */}
        <div className="grid grid-cols-[1.15fr_1fr_auto_1.1fr_auto_0.95fr_1.45fr] items-center gap-1 sm:gap-2">
          {/* Rosette Seal */}
          <div className="flex items-center justify-center">
            <svg
              viewBox="0 0 160 176"
              fill="none"
              className="h-12 sm:h-20 lg:h-24 w-auto"
              aria-hidden="true"
            >
              <path d="M52 120L36 170L60 156L72 172L82 124Z" fill="#1C73E8" />
              <path d="M108 120L124 170L100 156L88 172L78 124Z" fill="#0F5ED0" />
              <path
                d="M80 14L91 22L105 18L113 30L127 31L130 45L143 52L141 66L151 77L144 89L150 103L138 112L139 126L125 130L120 143L106 142L96 152L82 146L69 152L59 142L45 143L40 130L26 126L27 112L15 103L21 89L14 77L24 66L22 52L35 45L38 31L52 30L60 18L74 22L80 14Z"
                fill="#1670E8"
                stroke="#0B4BA8"
                strokeWidth="1.5"
              />
              <circle cx="80" cy="83" r="51" fill="#FFFFFF" stroke="#B7D6FA" strokeWidth="3" />
              <circle cx="80" cy="83" r="44" fill="none" stroke="#1E74E8" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
              <path d="M46 105C38 92 38 74 48 61M114 105C122 92 122 74 112 61" stroke="#6F7F95" strokeWidth="2" strokeLinecap="round" />
              <path d="M48 61L52 67M44 70L49 74M41 80L47 82M42 91L48 90M46 101L51 98" stroke="#6F7F95" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M112 61L108 67M116 70L111 74M119 80L113 82M118 91L112 90M114 101L109 98" stroke="#6F7F95" strokeWidth="1.8" strokeLinecap="round" />
              <image href="/nepalai-mark.png" x="52" y="54" width="56" height="32" preserveAspectRatio="xMidYMid meet" />
              <text x="80" y="101" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#05337A">
                Nepal<tspan fill="#0E63E5">AI</tspan>
              </text>
            </svg>
          </div>

          {/* Completion Date */}
          <div className="text-center flex flex-col items-center gap-0.5">
            <Calendar className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 text-[#0E63E5]" aria-hidden="true" />
            <div className="text-[7px] sm:text-[9.5px] text-[#3A5172] font-semibold">
              {isNe ? 'सम्पन्न मिति' : 'Completion Date'}
            </div>
            <div className="text-[8px] sm:text-[10.5px] lg:text-xs font-bold text-[#0A254E] tabular-nums whitespace-nowrap">
              {isNe ? data.formattedDateNe : data.formattedDateEn}
            </div>
          </div>

          <span className="h-9 sm:h-14 w-px bg-[#7DB9FA]" aria-hidden="true" />

          {/* Certificate ID */}
          <div className="text-center flex flex-col items-center gap-0.5 min-w-0">
            <Award className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 text-[#0E63E5]" aria-hidden="true" />
            <div className="text-[7px] sm:text-[9.5px] text-[#3A5172] font-semibold">
              {isNe ? 'प्रमाणपत्र आईडी' : 'Certificate ID'}
            </div>
            <div className="text-[7px] sm:text-[9.5px] lg:text-[10.5px] font-bold font-mono text-[#0A254E] tabular-nums truncate max-w-full">
              {data.certificateId}
            </div>
          </div>

          <span className="h-9 sm:h-14 w-px bg-[#7DB9FA]" aria-hidden="true" />

          {/* Live Scannable QR Code */}
          <div className="text-center flex flex-col items-center gap-0.5">
            {qrUrl ? (
              <img
                src={qrUrl}
                alt={`QR ${data.certificateId}`}
                className="h-9 w-9 sm:h-14 sm:w-14 lg:h-16 lg:w-16 rounded border border-[#D2E4FA] bg-white p-0.5 object-contain"
              />
            ) : (
              <div className="h-9 w-9 sm:h-14 sm:w-14 rounded border border-slate-200 bg-slate-50" />
            )}
            <div className="text-[6.5px] sm:text-[8.5px] text-[#0A254E] font-bold whitespace-nowrap">
              {isNe ? 'प्रमाणित गर्नुहोस्' : 'Verify Certificate'}
            </div>
          </div>

          {/* Instructor Signature Block (defaults to Platform Owner Prakash Suvedi) */}
          <div className="text-center flex flex-col items-center px-1">
            <div
              className="h-6 sm:h-9 lg:h-10 flex items-end justify-center w-full [&>svg]:h-full [&>svg]:w-auto"
              dangerouslySetInnerHTML={{ __html: PRAKASH_SUVEDI_SIGNATURE_SVG }}
            />
            <div className="w-full max-w-[160px] h-[1.2px] bg-[#173461] my-0.5" />
            <div className="text-[8.5px] sm:text-[11px] lg:text-xs font-extrabold text-[#05337A] leading-tight whitespace-nowrap">
              {data.instructor.name}
            </div>
            <div className="text-[6.5px] sm:text-[8.5px] text-[#385173] font-semibold leading-tight line-clamp-1">
              {isNe ? data.instructor.roleNe : data.instructor.roleEn}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
