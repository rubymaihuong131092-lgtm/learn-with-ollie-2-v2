import React from 'react';

export const SpeakerIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity={0.18} />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

export const SKGLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 80 80" className={className} aria-label="Trung Tam Ngoai Ngu S.K.G Logo">
    {/* Shield Outer Frame */}
    <path
      d="M40 4 L72 16 L72 42 C72 60 56 72 40 77 C24 72 8 60 8 42 L8 16 Z"
      fill="#EA580C"
      stroke="#9A3412"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Inner Crisp White Crest */}
    <path
      d="M40 10 L66 20 L66 41 C66 56 53 66 40 71 C27 66 14 56 14 41 L14 20 Z"
      fill="#FFF7ED"
    />
    {/* Open Book */}
    <path
      d="M22 44 Q31 40 40 45 Q49 40 58 44 L58 55 Q49 51 40 56 Q31 51 22 55 Z"
      fill="#0284C7"
      stroke="#075985"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* S.K.G Text */}
    <text
      x="40"
      y="37"
      textAnchor="middle"
      fill="#EA580C"
      fontSize="16"
      fontWeight="900"
      fontFamily="Be Vietnam Pro, sans-serif"
      letterSpacing="0.5"
    >
      S.K.G
    </text>
    {/* Top Gold Star */}
    <polygon
      points="40,14 42,19 47,19 43,22 44.5,27 40,24 35.5,27 37,22 33,19 38,19"
      fill="#FACC15"
      stroke="#CA8A04"
      strokeWidth="1"
    />
  </svg>
);

export const OllieLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 80 80" className={className} aria-label="Learn with Ollie 2 Logo">
    <circle cx="40" cy="40" r="38" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
    {/* Ears */}
    <path d="M18 24 L26 14 L32 23 Z" fill="#0E7490" />
    <path d="M62 24 L54 14 L48 23 Z" fill="#0E7490" />
    {/* Body */}
    <ellipse cx="40" cy="44" rx="22" ry="23" fill="#0891B2" />
    {/* Belly */}
    <ellipse cx="40" cy="52" rx="14" ry="13" fill="#ECFEFF" />
    {/* Eyes Patch */}
    <circle cx="31" cy="34" r="9.5" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.5" />
    <circle cx="49" cy="34" r="9.5" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.5" />
    {/* Golden Eye Rings */}
    <circle cx="31" cy="34" r="6" fill="#FACC15" />
    <circle cx="49" cy="34" r="6" fill="#FACC15" />
    {/* Pupils */}
    <circle cx="31" cy="34" r="3.2" fill="#0F172A" />
    <circle cx="49" cy="34" r="3.2" fill="#0F172A" />
    <circle cx="32.2" cy="32.6" r="1.2" fill="#FFFFFF" />
    <circle cx="50.2" cy="32.6" r="1.2" fill="#FFFFFF" />
    {/* Beak */}
    <path d="M36 40 L44 40 L40 47 Z" fill="#EA580C" />
    {/* Feet */}
    <path d="M30 66 L28 71 M33 66 L33 71 M36 66 L38 71" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M44 66 L42 71 M47 66 L47 71 M50 66 L52 71" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export type OllieMood = 'happy' | 'hungry' | 'eating' | 'jumping' | 'celebrating' | 'oops';

export const OllieMascot: React.FC<{ mood?: OllieMood; className?: string }> = ({
  mood = 'happy',
  className = 'w-32 h-32',
}) => {
  const isOpenMouth = mood === 'hungry' || mood === 'eating';
  const isSquinting = mood === 'celebrating' || mood === 'eating';
  const isOops = mood === 'oops';

  return (
    <svg viewBox="0 0 140 140" className={className} aria-label={`Ollie the Owl (${mood})`}>
      {/* Wings */}
      <ellipse
        cx="25"
        cy={mood === 'jumping' || mood === 'celebrating' ? '66' : '82'}
        rx="14"
        ry="24"
        transform={mood === 'jumping' || mood === 'celebrating' ? 'rotate(-35 25 66)' : 'rotate(15 25 82)'}
        fill="#0E7490"
      />
      <ellipse
        cx="115"
        cy={mood === 'jumping' || mood === 'celebrating' ? '66' : '82'}
        rx="14"
        ry="24"
        transform={mood === 'jumping' || mood === 'celebrating' ? 'rotate(35 115 66)' : 'rotate(-15 115 82)'}
        fill="#0E7490"
      />

      {/* Ear Tufts */}
      <path d="M34 38 L42 18 L56 32 Z" fill="#0E7490" />
      <path d="M106 38 L98 18 L84 32 Z" fill="#0E7490" />

      {/* Main Round Body */}
      <ellipse cx="70" cy="76" rx="44" ry="46" fill="#06B6D4" stroke="#0E7490" strokeWidth="3" />

      {/* White Face & Belly */}
      <ellipse cx="70" cy="92" rx="28" ry="26" fill="#FFFFFF" />
      <path d="M48 90 Q54 96 60 90 M65 96 Q70 102 75 96 M80 90 Q86 96 92 90" stroke="#BAE6FD" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Eye Circles */}
      <circle cx="52" cy="56" r="19" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2.5" />
      <circle cx="88" cy="56" r="19" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2.5" />

      {/* Golden Iris */}
      <circle cx="52" cy="56" r="13" fill="#FACC15" />
      <circle cx="88" cy="56" r="13" fill="#FACC15" />

      {isSquinting ? (
        <>
          <path d="M43 56 Q52 47 61 56" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M79 56 Q88 47 97 56" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      ) : isOops ? (
        <>
          <path d="M46 50 L58 62 M58 50 L46 62" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M82 50 L94 62 M94 50 L82 62" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="52" cy="56" r="7" fill="#0F172A" />
          <circle cx="88" cy="56" r="7" fill="#0F172A" />
          <circle cx="54.5" cy="53" r="2.5" fill="#FFFFFF" />
          <circle cx="90.5" cy="53" r="2.5" fill="#FFFFFF" />
        </>
      )}

      {/* Beak / Open Mouth */}
      {isOpenMouth ? (
        <g>
          <path d="M60 66 L80 66 L70 57 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
          <ellipse cx="70" cy="76" rx="11" ry="11" fill="#991B1B" stroke="#C2410C" strokeWidth="2" />
          <ellipse cx="70" cy="81" rx="6" ry="4" fill="#FB7185" />
        </g>
      ) : (
        <path d="M62 66 L78 66 L70 79 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" strokeLinejoin="round" />
      )}

      {/* Cheeks */}
      <circle cx="36" cy="69" r="5" fill="#FDA4AF" opacity="0.7" />
      <circle cx="104" cy="69" r="5" fill="#FDA4AF" opacity="0.7" />

      {/* Feet */}
      <g stroke="#EA580C" strokeWidth="4" strokeLinecap="round">
        <path d="M52 121 L47 130 M55 121 L55 131 M58 121 L63 130" />
        <path d="M82 121 L77 130 M85 121 L85 131 M88 121 L93 130" />
      </g>
    </svg>
  );
};

export const VocabIllustration: React.FC<{ word: string; className?: string }> = ({
  word,
  className = 'w-24 h-24',
}) => {
  const key = word.toLowerCase();

  switch (key) {
    case 'board':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="10" y="20" width="100" height="72" rx="8" fill="#B45309" />
          <rect x="17" y="27" width="86" height="58" rx="4" fill="#15803D" />
          <text x="60" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Be Vietnam Pro, sans-serif">
            ABC 123
          </text>
          <line x1="28" y1="68" x2="92" y2="68" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
          <rect x="44" y="88" width="14" height="6" rx="2" fill="#FFFFFF" />
          <rect x="64" y="88" width="14" height="6" rx="2" fill="#F97316" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="14" y="42" width="92" height="14" rx="5" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
          <rect x="22" y="56" width="10" height="44" rx="3" fill="#B45309" />
          <rect x="88" y="56" width="10" height="44" rx="3" fill="#B45309" />
          <rect x="34" y="56" width="8" height="32" rx="2" fill="#92400E" opacity="0.6" />
          <rect x="78" y="56" width="8" height="32" rx="2" fill="#92400E" opacity="0.6" />
          <rect x="42" y="32" width="28" height="10" rx="2" fill="#0284C7" />
        </svg>
      );
    case 'chair':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="36" y="18" width="48" height="34" rx="6" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="38" y="52" width="6" height="12" fill="#9A3412" />
          <rect x="76" y="52" width="6" height="12" fill="#9A3412" />
          <rect x="32" y="62" width="56" height="11" rx="4" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="36" y="73" width="8" height="30" rx="3" fill="#9A3412" />
          <rect x="76" y="73" width="8" height="30" rx="3" fill="#9A3412" />
        </svg>
      );
    case 'door':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="30" y="14" width="60" height="94" rx="4" fill="#B45309" />
          <rect x="35" y="19" width="50" height="86" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
          <rect x="42" y="27" width="36" height="28" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <rect x="42" y="64" width="36" height="32" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="77" cy="60" r="4.5" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
        </svg>
      );
    case 'shelves':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="18" y="16" width="84" height="88" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="4" />
          <rect x="20" y="46" width="80" height="7" fill="#B45309" />
          <rect x="20" y="76" width="80" height="7" fill="#B45309" />
          <rect x="28" y="25" width="12" height="21" rx="2" fill="#0284C7" />
          <rect x="42" y="28" width="11" height="18" rx="2" fill="#EA580C" />
          <circle cx="78" cy="36" r="9" fill="#EAB308" />
          <rect x="32" y="55" width="14" height="21" rx="2" fill="#16A34A" />
          <rect x="52" y="59" width="22" height="17" rx="3" fill="#EC4899" />
          <rect x="30" y="85" width="26" height="14" rx="3" fill="#6366F1" />
        </svg>
      );
    case 'see':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M12 60 Q60 20 108 60 Q60 100 12 60 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          <circle cx="60" cy="60" r="19" fill="#0284C7" />
          <circle cx="60" cy="60" r="10" fill="#0F172A" />
          <circle cx="66" cy="54" r="4.5" fill="#FFFFFF" />
        </svg>
      );
    case 'scissors':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M44 64 L96 28 L92 38 L52 68 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <path d="M44 56 L96 92 L92 82 L52 52 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <circle cx="34" cy="40" r="14" fill="none" stroke="#E11D48" strokeWidth="7" />
          <circle cx="34" cy="80" r="14" fill="none" stroke="#E11D48" strokeWidth="7" />
          <circle cx="57" cy="60" r="4" fill="#334155" />
        </svg>
      );
    case 'paints':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="60" cy="64" rx="46" ry="34" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
          <circle cx="38" cy="52" r="9" fill="#EF4444" />
          <circle cx="58" cy="42" r="9" fill="#FACC15" />
          <circle cx="80" cy="48" r="9" fill="#22C55E" />
          <circle cx="86" cy="70" r="9" fill="#0284C7" />
          <circle cx="64" cy="80" r="9" fill="#A855F7" />
          <circle cx="34" cy="74" r="7" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
        </svg>
      );
    case 'cut':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="22" y="20" width="54" height="76" rx="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <line x1="22" y1="58" x2="76" y2="58" stroke="#DC2626" strokeWidth="3" strokeDasharray="6 5" />
          <circle cx="88" cy="44" r="9" fill="none" stroke="#EA580C" strokeWidth="5" />
          <circle cx="88" cy="72" r="9" fill="none" stroke="#EA580C" strokeWidth="5" />
          <path d="M50 58 L82 48 M50 58 L82 68" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'draw':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="18" y="22" width="70" height="78" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M32 76 Q44 46 56 64 T76 48" fill="none" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M74 28 L98 18 L104 30 L80 42 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <path d="M74 28 L66 42 L80 42 Z" fill="#FDE68A" />
          <circle cx="66" cy="42" r="2.5" fill="#0F172A" />
        </svg>
      );
    case 'glue':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M40 42 L80 42 L86 98 Q60 104 34 98 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <rect x="42" y="58" width="36" height="24" rx="4" fill="#0284C7" />
          <text x="60" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            GLUE
          </text>
          <path d="M52 42 L56 18 L64 18 L68 42 Z" fill="#EA580C" />
        </svg>
      );
    case 'paint':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="26" y="42" width="68" height="58" rx="8" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
          <path d="M26 42 L94 42 L94 58 Q80 68 72 56 Q60 72 48 56 Q36 66 26 56 Z" fill="#EA580C" />
          <path d="M32 42 Q60 12 88 42" fill="none" stroke="#475569" strokeWidth="4" />
          <rect x="50" y="16" width="12" height="22" rx="3" fill="#F97316" />
        </svg>
      );
    case 'pencil':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-35 60 60)">
            <rect x="22" y="48" width="64" height="24" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <rect x="12" y="48" width="14" height="24" rx="4" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
            <rect x="24" y="48" width="6" height="24" fill="#CBD5E1" />
            <path d="M86 48 L108 60 L86 72 Z" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2" />
            <path d="M100 56 L108 60 L100 64 Z" fill="#0F172A" />
          </g>
        </svg>
      );
    case 'crayon':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-35 60 60)">
            <rect x="18" y="46" width="70" height="28" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
            <rect x="30" y="46" width="44" height="28" fill="#F97316" />
            <line x1="36" y1="46" x2="36" y2="74" stroke="#0F172A" strokeWidth="3.5" />
            <line x1="68" y1="46" x2="68" y2="74" stroke="#0F172A" strokeWidth="3.5" />
            <path d="M88 48 L108 55 L108 65 L88 72 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          </g>
        </svg>
      );
    case 'glue stick':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="42" y="34" width="36" height="62" rx="6" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
          <rect x="46" y="18" width="28" height="16" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <rect x="42" y="84" width="36" height="14" rx="4" fill="#EA580C" />
          <rect x="48" y="46" width="24" height="28" rx="3" fill="#FFFFFF" />
          <text x="60" y="64" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="800">
            STICK
          </text>
        </svg>
      );
    case 'backpack':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M46 28 Q60 10 74 28" fill="none" stroke="#991B1B" strokeWidth="6" strokeLinecap="round" />
          <rect x="26" y="28" width="68" height="76" rx="22" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <rect x="36" y="58" width="48" height="34" rx="10" fill="#F97316" stroke="#991B1B" strokeWidth="2.5" />
          <line x1="34" y1="50" x2="86" y2="50" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="50" r="4" fill="#FACC15" />
        </svg>
      );
    case 'paintbrush':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-40 60 60)">
            <rect x="14" y="54" width="58" height="12" rx="6" fill="#0D9488" stroke="#115E59" strokeWidth="2" />
            <rect x="70" y="53" width="14" height="14" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <path d="M84 52 Q108 50 108 60 Q108 70 84 68 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <path d="M98 54 Q108 58 106 64 Q98 66 96 60 Z" fill="#EA580C" />
          </g>
        </svg>
      );
    case 'carrot':
    case 'carrots':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M74 22 Q86 10 92 22 Q82 32 72 30 Z" fill="#16A34A" />
          <path d="M84 26 Q102 18 100 32 Q88 38 78 34 Z" fill="#22C55E" />
          <path d="M70 30 Q90 36 86 48 Q72 44 66 36 Z" fill="#15803D" />
          <path d="M78 32 L32 98 Q22 106 20 96 L64 26 Q72 22 78 32 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <line x1="56" y1="42" x2="66" y2="48" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="62" x2="54" y2="68" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="34" y1="78" x2="42" y2="83" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'potato':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M22 66 Q18 38 48 30 Q84 22 98 48 Q108 76 76 90 Q34 98 22 66 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="45" cy="48" rx="7" ry="4" fill="#FDE68A" opacity="0.45" />
          <circle cx="72" cy="52" r="2.8" fill="#78350F" />
          <circle cx="54" cy="70" r="2.8" fill="#78350F" />
          <circle cx="82" cy="68" r="2.4" fill="#78350F" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M56 14 L60 28 L64 14" stroke="#65A30D" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M60 24 Q94 42 94 70 Q94 98 60 102 Q26 98 26 70 Q26 42 60 24 Z" fill="#C084FC" stroke="#7E22CE" strokeWidth="3" />
          <path d="M60 26 Q74 52 74 74 Q74 96 60 100" fill="none" stroke="#9333EA" strokeWidth="2.2" />
          <path d="M60 26 Q46 52 46 74 Q46 96 60 100" fill="none" stroke="#9333EA" strokeWidth="2.2" />
          <path d="M52 102 L60 108 L68 102" fill="none" stroke="#7E22CE" strokeWidth="2.5" />
        </svg>
      );
    case 'garlic':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M56 16 L60 32 L64 16" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M60 30 Q92 48 90 76 Q88 98 60 98 Q32 98 30 76 Q28 48 60 30 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <path d="M60 32 Q74 54 72 78 Q70 96 60 98" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
          <path d="M60 32 Q46 54 48 78 Q50 96 60 98" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
          <path d="M60 32 L60 98" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );
    case 'leek':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-30 60 60)">
            <path d="M52 22 L40 8 L56 16 L60 4 L64 16 L80 8 L68 22 Z" fill="#16A34A" />
            <rect x="48" y="20" width="24" height="44" fill="#22C55E" />
            <rect x="48" y="64" width="24" height="36" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <path d="M52 100 L48 110 M60 100 L60 112 M68 100 L72 110" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'radish':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M52 38 Q36 16 54 14 Q62 24 60 38 Z" fill="#16A34A" />
          <path d="M68 38 Q84 16 66 14 Q58 24 60 38 Z" fill="#22C55E" />
          <circle cx="60" cy="64" r="28" fill="#E11D48" stroke="#9F1239" strokeWidth="3" />
          <path d="M40 78 Q60 94 80 78 Q72 92 60 94 Q48 92 40 78 Z" fill="#FFF1F2" />
          <path d="M60 92 L60 108" stroke="#FDA4AF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'meat':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M22 66 Q22 30 62 30 Q98 30 98 62 Q98 92 56 92 Q22 92 22 66 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.5" />
          <path d="M32 66 Q32 42 62 42 Q86 42 86 62 Q86 80 56 80 Q32 80 32 66 Z" fill="#EF4444" />
          <ellipse cx="46" cy="58" rx="9" ry="7" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M64 52 Q76 48 80 60" stroke="#FCA5A5" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'chicken':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-25 60 60)">
            <rect x="66" y="54" width="32" height="12" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <circle cx="98" cy="54" r="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <circle cx="98" cy="66" r="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <ellipse cx="46" cy="60" rx="30" ry="22" fill="#D97706" stroke="#92400E" strokeWidth="3" />
            <ellipse cx="40" cy="54" rx="14" ry="8" fill="#F59E0B" opacity="0.7" />
          </g>
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M60 18 Q88 46 88 74 Q88 102 60 102 Q32 102 32 74 Q32 46 60 18 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <ellipse cx="48" cy="52" rx="7" ry="13" transform="rotate(-18 48 52)" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M38 38 L82 38 L82 102 L38 102 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <path d="M38 38 L50 20 L70 20 L82 38 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <rect x="44" y="56" width="32" height="24" rx="4" fill="#0284C7" />
          <text x="60" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
            MILK
          </text>
        </svg>
      );
    case 'butter':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="60" cy="84" rx="46" ry="16" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" />
          <path d="M32 50 L72 42 L92 58 L52 66 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M32 50 L52 66 L52 84 L32 68 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M52 66 L92 58 L92 76 L52 84 Z" fill="#EAB308" stroke="#CA8A04" strokeWidth="2.5" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M26 60 Q60 20 94 60 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="48" cy="48" r="2.2" fill="#94A3B8" />
          <circle cx="62" cy="44" r="2.2" fill="#94A3B8" />
          <circle cx="72" cy="52" r="2.2" fill="#94A3B8" />
          <path d="M22 60 L98 60 Q94 98 60 98 Q26 98 22 60 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <rect x="42" y="96" width="36" height="8" rx="3" fill="#9A3412" />
        </svg>
      );
    case 'soup':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M44 26 Q38 16 46 10 M60 24 Q54 14 62 8 M76 26 Q70 16 78 10" stroke="#94A3B8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M20 56 L100 56 Q96 96 60 96 Q24 96 20 56 Z" fill="#0284C7" stroke="#075985" strokeWidth="3" />
          <ellipse cx="60" cy="56" rx="40" ry="12" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="46" cy="56" r="4.5" fill="#EA580C" />
          <circle cx="64" cy="58" r="4" fill="#16A34A" />
          <circle cx="74" cy="53" r="4" fill="#FACC15" />
        </svg>
      );
    case 'pot':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M16 54 L26 54 M94 54 L104 54" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <rect x="26" y="46" width="68" height="52" rx="12" fill="#64748B" stroke="#334155" strokeWidth="3" />
          <path d="M24 44 L96 44 Q60 22 24 44 Z" fill="#94A3B8" stroke="#334155" strokeWidth="3" />
          <circle cx="60" cy="28" r="6" fill="#EA580C" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M18 68 Q18 36 60 36 Q102 36 102 68 L98 86 Q60 94 22 86 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <path d="M40 44 L50 56 M58 42 L68 54 M76 46 L84 58" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'ice cream':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M40 58 L80 58 L60 108 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="46" cy="48" r="18" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="74" cy="48" r="18" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="60" cy="30" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="60" cy="14" r="6" fill="#DC2626" />
        </svg>
      );
    case 'pizza':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M20 30 Q60 16 100 30 L60 104 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 30 Q60 16 102 30" stroke="#D97706" strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="54" cy="48" r="7" fill="#DC2626" />
          <circle cx="70" cy="54" r="6" fill="#DC2626" />
          <circle cx="58" cy="74" r="6" fill="#DC2626" />
          <circle cx="46" cy="60" r="3" fill="#16A34A" />
        </svg>
      );
    case 'delicious':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="62" r="38" fill="#FACC15" stroke="#EA580C" strokeWidth="3.5" />
          <path d="M40 50 Q46 42 52 50 M68 50 Q74 42 80 50" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M38 66 Q60 88 82 66" stroke="#0F172A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M68 74 Q76 88 82 78 Q82 70 74 70 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
        </svg>
      );
    case 'apples':
    case 'apple':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M60 28 Q64 14 72 14" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M62 24 Q80 12 86 24 Q74 34 62 24 Z" fill="#22C55E" />
          <path d="M60 32 Q88 22 94 56 Q96 96 68 98 Q60 98 60 92 Q60 98 52 98 Q24 96 26 56 Q32 22 60 32 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <ellipse cx="42" cy="48" rx="6" ry="12" transform="rotate(-15 42 48)" fill="#FCA5A5" opacity="0.65" />
        </svg>
      );
    case 'head':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="62" r="34" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <path d="M26 56 Q28 24 60 22 Q92 24 94 56 Q80 40 60 42 Q40 40 26 56 Z" fill="#78350F" />
          <circle cx="48" cy="62" r="4" fill="#0F172A" />
          <circle cx="72" cy="62" r="4" fill="#0F172A" />
          <path d="M50 76 Q60 84 70 76" stroke="#EA580C" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'hand':
    case 'hands':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M38 66 L38 36 Q38 30 44 30 Q50 30 50 36 L50 56 L50 26 Q50 20 56 20 Q62 20 62 26 L62 56 L62 28 Q62 22 68 22 Q74 22 74 28 L74 58 L74 38 Q74 32 80 32 Q86 32 86 38 L86 72 Q86 98 60 98 Q36 98 30 78 L22 66 Q18 60 24 56 Q30 54 38 66 Z"
            fill="#FDBA74"
            stroke="#C2410C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'arm':
    case 'arms':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M24 84 Q24 48 52 44 L76 42 L84 26 Q90 22 96 28 L86 58 Q82 68 68 68 L48 70 Q44 82 44 92 Z"
            fill="#FDBA74"
            stroke="#C2410C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M44 46 Q56 34 70 44" fill="#F97316" opacity="0.35" />
          <circle cx="92" cy="28" r="9" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
        </svg>
      );
    case 'leg':
    case 'legs':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M46 18 L68 18 L64 62 L62 90 L88 94 Q96 96 96 104 L50 104 Q44 104 44 96 L46 62 Z"
            fill="#FDBA74"
            stroke="#C2410C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="44" y="16" width="26" height="16" rx="4" fill="#0284C7" />
        </svg>
      );
    case 'foot':
    case 'feet':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M36 28 L58 28 L58 64 Q76 74 96 78 Q106 80 106 90 Q106 98 92 98 L34 98 Q26 98 26 88 L36 62 Z"
            fill="#FDBA74"
            stroke="#C2410C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="98" cy="84" r="4" fill="#EA580C" opacity="0.5" />
        </svg>
      );
    case 'body':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="24" r="12" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <rect x="44" y="38" width="32" height="38" rx="8" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
          <path d="M44 42 L24 62 M76 42 L96 62" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" />
          <path d="M51 76 L51 104 M69 76 L69 104" stroke="#EA580C" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );
    case 'face':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="38" fill="#FEF3C7" stroke="#EA580C" strokeWidth="3.5" />
          <circle cx="44" cy="52" r="5.5" fill="#0F172A" />
          <circle cx="76" cy="52" r="5.5" fill="#0F172A" />
          <circle cx="36" cy="64" r="6" fill="#FDA4AF" opacity="0.7" />
          <circle cx="84" cy="64" r="6" fill="#FDA4AF" opacity="0.7" />
          <path d="M57 58 L60 66 L63 58" stroke="#D97706" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M42 74 Q60 90 78 74" stroke="#EA580C" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'run':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="68" cy="24" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M62 36 L52 64" stroke="#EA580C" strokeWidth="10" strokeLinecap="round" />
          <path d="M58 42 L80 50 L88 40 M58 42 L38 50 L32 62" stroke="#0284C7" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M52 64 L76 76 L72 98 M52 64 L32 82 L20 78" stroke="#0F172A" strokeWidth="7" fill="none" strokeLinecap="round" />
          <line x1="16" y1="36" x2="34" y2="36" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="12" y1="48" x2="28" y2="48" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'climb':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <line x1="36" y1="16" x2="36" y2="104" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="84" y1="16" x2="84" y2="104" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="36" y1="32" x2="84" y2="32" stroke="#D97706" strokeWidth="4" />
          <line x1="36" y1="56" x2="84" y2="56" stroke="#D97706" strokeWidth="4" />
          <line x1="36" y1="80" x2="84" y2="80" stroke="#D97706" strokeWidth="4" />
          <circle cx="60" cy="30" r="9" fill="#FDE68A" stroke="#EA580C" strokeWidth="2" />
          <path d="M60 40 L60 66 M60 44 L40 32 M60 44 L80 56 M60 66 L44 80 M60 66 L76 92" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'skip':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M24 68 Q60 118 96 68" stroke="#EA580C" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="60" cy="28" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M60 40 L60 68" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" />
          <path d="M56 46 L26 66 M64 46 L94 66" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          <path d="M56 68 L48 92 M64 68 L76 86" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'jump':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="24" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M60 36 L60 64" stroke="#16A34A" strokeWidth="10" strokeLinecap="round" />
          <path d="M56 42 L34 22 M64 42 L86 22" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          <path d="M55 64 L44 82 L54 90 M65 64 L76 82 L66 90" stroke="#0F172A" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M44 104 L60 94 L76 104" stroke="#EA580C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'hop':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="24" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M60 36 L60 64" stroke="#7C3AED" strokeWidth="10" strokeLinecap="round" />
          <path d="M56 44 L36 52 M64 44 L84 52" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          <path d="M58 64 L58 94" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M64 64 L82 72 L72 84" stroke="#0F172A" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M38 104 Q58 94 78 104" stroke="#0284C7" strokeWidth="3" fill="none" strokeDasharray="5 4" />
        </svg>
      );
    case 'shampoo':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M56 26 L56 16 L76 16" stroke="#EC4899" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="46" y="26" width="20" height="10" rx="2" fill="#F472B6" />
          <rect x="34" y="36" width="44" height="66" rx="14" fill="#EC4899" stroke="#9D174D" strokeWidth="3" />
          <rect x="42" y="52" width="28" height="32" rx="6" fill="#FFFFFF" />
          <circle cx="88" cy="30" r="6" fill="#BAE6FD" />
          <circle cx="96" cy="44" r="4" fill="#BAE6FD" />
        </svg>
      );
    case 'toothbrush':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-35 60 60)">
            <rect x="14" y="54" width="88" height="14" rx="7" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
            <rect x="74" y="38" width="24" height="16" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
            <line x1="80" y1="38" x2="80" y2="54" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="86" y1="38" x2="86" y2="54" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="92" y1="38" x2="92" y2="54" stroke="#CBD5E1" strokeWidth="2" />
            <path d="M74 36 Q86 24 98 36" fill="#22D3EE" />
          </g>
        </svg>
      );
    case 'soap':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="22" y="44" width="76" height="46" rx="20" fill="#2DD4BF" stroke="#0F766E" strokeWidth="3" />
          <rect x="34" y="54" width="52" height="24" rx="10" fill="#99F6E4" />
          <circle cx="32" cy="30" r="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="52" cy="22" r="6" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="84" cy="32" r="9" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case 'comb':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g transform="rotate(-25 60 60)">
            <rect x="14" y="38" width="92" height="16" rx="6" fill="#2563EB" stroke="#1E40AF" strokeWidth="2.5" />
            {[22, 30, 38, 46, 54, 62, 70, 78, 86, 94].map((x) => (
              <rect key={x} x={x} y="54" width="4.5" height="26" rx="2" fill="#3B82F6" />
            ))}
          </g>
        </svg>
      );
    case 'teeth':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M18 52 Q60 26 102 52 Q96 92 60 92 Q24 92 18 52 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <path d="M26 54 Q60 44 94 54 L90 74 Q60 82 30 74 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="44" y1="50" x2="44" y2="76" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="60" y1="49" x2="60" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="76" y1="50" x2="76" y2="76" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );
    case 'wash':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M58 14 L64 14 L64 28 L52 28 L52 22" stroke="#64748B" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M56 32 Q50 44 56 50 Q62 44 56 32 Z" fill="#38BDF8" />
          <path d="M44 52 Q38 64 44 70 Q50 64 44 52 Z" fill="#0EA5E9" />
          <path d="M68 50 Q62 62 68 68 Q74 62 68 50 Z" fill="#0EA5E9" />
          <ellipse cx="44" cy="84" rx="18" ry="11" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          <ellipse cx="74" cy="84" rx="18" ry="11" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="58" cy="78" r="7" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case 'living room':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="14" y="24" width="92" height="72" rx="10" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
          {/* TV on wall */}
          <rect x="42" y="32" width="36" height="22" rx="3" fill="#0F172A" stroke="#475569" strokeWidth="2.5" />
          <rect x="46" y="35" width="28" height="16" rx="1.5" fill="#38BDF8" />
          {/* Cozy orange sofa */}
          <rect x="26" y="64" width="68" height="22" rx="7" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <rect x="22" y="70" width="12" height="16" rx="4" fill="#EA580C" />
          <rect x="86" y="70" width="12" height="16" rx="4" fill="#EA580C" />
          {/* Lamp */}
          <line x1="26" y1="44" x2="26" y2="62" stroke="#92400E" strokeWidth="3" />
          <polygon points="18,44 34,44 30,32 22,32" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="14" y="24" width="92" height="72" rx="10" fill="#FEFCE8" stroke="#D97706" strokeWidth="3" />
          {/* Fridge */}
          <rect x="22" y="34" width="24" height="54" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="22" y1="54" x2="46" y2="54" stroke="#0284C7" strokeWidth="2" />
          {/* Stove & counter */}
          <rect x="52" y="56" width="46" height="32" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <rect x="60" y="64" width="30" height="16" rx="3" fill="#1E293B" />
          {/* Cooking pot */}
          <rect x="62" y="42" width="24" height="14" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <path d="M68 38 Q70 30 74 38 M78 38 Q80 30 84 38" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bathroom':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="14" y="24" width="92" height="72" rx="10" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          {/* Shower pipe */}
          <path d="M88 86 L88 34 L72 34 L72 40" stroke="#64748B" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M64 40 L80 40 L76 46 L68 46 Z" fill="#94A3B8" />
          {/* Bathtub */}
          <path d="M24 62 L90 62 L84 86 Q82 90 76 90 L38 90 Q32 90 30 86 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          {/* Bubbles */}
          <circle cx="40" cy="58" r="7" fill="#BAE6FD" />
          <circle cx="52" cy="54" r="8" fill="#E0F2FE" />
          <circle cx="64" cy="58" r="6" fill="#BAE6FD" />
        </svg>
      );
    case 'bedroom':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="14" y="24" width="92" height="72" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          {/* Window with moon */}
          <rect x="68" y="32" width="28" height="22" rx="3" fill="#1E1B4B" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="80" cy="42" r="5" fill="#FDE047" />
          {/* Bed */}
          <rect x="22" y="54" width="8" height="36" rx="3" fill="#78350F" />
          <rect x="90" y="64" width="8" height="26" rx="3" fill="#78350F" />
          <rect x="26" y="66" width="68" height="16" rx="4" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2.5" />
          <rect x="30" y="58" width="18" height="10" rx="4" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="2" />
          <rect x="48" y="66" width="46" height="16" rx="4" fill="#7C3AED" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="76" y="24" width="12" height="22" rx="2" fill="#B91C1C" />
          <polygon points="16,56 60,18 104,56" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <rect x="26" y="56" width="68" height="46" rx="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
          <rect x="52" y="72" width="18" height="30" rx="3" fill="#92400E" />
          <circle cx="66" cy="88" r="2.2" fill="#FACC15" />
          <rect x="33" y="66" width="14" height="14" rx="2" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <rect x="73" y="66" width="14" height="14" rx="2" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );
    case 'flat':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="30" y="16" width="60" height="88" rx="6" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
          {[26, 46, 66].map((y) => (
            <g key={y}>
              <rect x="38" y={y} width="16" height="12" rx="2" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
              <rect x="66" y={y} width="16" height="12" rx="2" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
            </g>
          ))}
          <rect x="52" y="84" width="16" height="20" rx="2" fill="#0F766E" />
        </svg>
      );
    case 'roof':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* Faded house walls */}
          <rect x="28" y="62" width="64" height="38" rx="3" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Highlighted bright red roof */}
          <rect x="76" y="24" width="12" height="20" rx="2" fill="#9A3412" />
          <polygon points="12,64 60,20 108,64" fill="#EF4444" stroke="#991B1B" strokeWidth="4" strokeLinejoin="round" />
          <line x1="28" y1="50" x2="92" y2="50" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'window':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="22" y="22" width="76" height="76" rx="6" fill="#92400E" stroke="#78350F" strokeWidth="3" />
          <rect x="30" y="30" width="27" height="27" rx="2" fill="#BAE6FD" />
          <rect x="63" y="30" width="27" height="27" rx="2" fill="#BAE6FD" />
          <rect x="30" y="63" width="27" height="27" rx="2" fill="#7DD3FC" />
          <rect x="63" y="63" width="27" height="27" rx="2" fill="#7DD3FC" />
          <circle cx="76" cy="42" r="7" fill="#FACC15" />
          <rect x="16" y="96" width="88" height="8" rx="3" fill="#B45309" />
        </svg>
      );
    case 'in':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* Back flap of open box */}
          <polygon points="28,48 92,48 84,36 36,36" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
          {/* Red apple sitting INSIDE box */}
          <circle cx="60" cy="50" r="15" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M60 36 Q64 28 70 30" stroke="#16A34A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Front box wall covering lower half */}
          <rect x="28" y="54" width="64" height="44" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <text x="60" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
            IN
          </text>
        </svg>
      );
    case 'on':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* Book ON top of table */}
          <rect x="40" y="32" width="40" height="16" rx="3" fill="#2563EB" stroke="#1E40AF" strokeWidth="2.5" />
          <rect x="44" y="35" width="32" height="5" fill="#FFFFFF" />
          {/* Table surface */}
          <rect x="20" y="50" width="80" height="12" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="28" y="62" width="9" height="38" rx="2" fill="#92400E" />
          <rect x="83" y="62" width="9" height="38" rx="2" fill="#92400E" />
        </svg>
      );
    case 'under':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* Table */}
          <rect x="20" y="36" width="80" height="12" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="28" y="48" width="9" height="50" rx="2" fill="#92400E" />
          <rect x="83" y="48" width="9" height="50" rx="2" fill="#92400E" />
          {/* Blue football UNDER the table */}
          <circle cx="60" cy="82" r="16" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="3" />
          <polygon points="60,72 68,78 65,87 55,87 52,78" fill="#2563EB" />
        </svg>
      );
    case 'grandma':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* Silver hair bun */}
          <circle cx="60" cy="24" r="14" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="30" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <path d="M30 56 Q34 28 60 28 Q86 28 90 56 Q74 42 60 44 Q46 42 30 56 Z" fill="#E2E8F0" />
          {/* Glasses */}
          <circle cx="48" cy="60" r="8" fill="#FFFFFF" fillOpacity="0.4" stroke="#475569" strokeWidth="2.5" />
          <circle cx="72" cy="60" r="8" fill="#FFFFFF" fillOpacity="0.4" stroke="#475569" strokeWidth="2.5" />
          <line x1="56" y1="60" x2="64" y2="60" stroke="#475569" strokeWidth="2.5" />
          <circle cx="48" cy="60" r="2.8" fill="#0F172A" />
          <circle cx="72" cy="60" r="2.8" fill="#0F172A" />
          <path d="M50 75 Q60 83 70 75" stroke="#DB2777" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'grandpa':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="32" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <path d="M28 54 Q30 32 42 34 Q36 46 32 56 Z M92 54 Q90 32 78 34 Q84 46 88 56 Z" fill="#CBD5E1" />
          {/* Glasses */}
          <rect x="39" y="51" width="17" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.4" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="64" y="51" width="17" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.4" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="56" y1="57" x2="64" y2="57" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="47.5" cy="58" r="2.8" fill="#0F172A" />
          <circle cx="72.5" cy="58" r="2.8" fill="#0F172A" />
          {/* Mustache */}
          <path d="M44 72 Q52 66 60 72 Q68 66 76 72 Q68 78 60 74 Q52 78 44 72 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
        </svg>
      );
    case 'mummy':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M24 88 Q24 24 60 22 Q96 24 96 88 Z" fill="#92400E" />
          <circle cx="60" cy="60" r="28" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M32 54 Q46 36 60 40 Q74 36 88 54 Q74 30 60 30 Q46 30 32 54 Z" fill="#92400E" />
          <circle cx="49" cy="58" r="3.5" fill="#0F172A" />
          <circle cx="71" cy="58" r="3.5" fill="#0F172A" />
          <path d="M50 72 Q60 80 70 72" stroke="#E11D48" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M88 26 Q94 18 100 26 Q106 18 112 26 Q112 36 100 44 Q88 36 88 26 Z" fill="#FB7185" />
        </svg>
      );
    case 'daddy':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="54" r="30" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <path d="M30 48 Q32 22 60 22 Q88 22 90 48 Q74 34 60 36 Q46 34 30 48 Z" fill="#334155" />
          <circle cx="49" cy="54" r="3.8" fill="#0F172A" />
          <circle cx="71" cy="54" r="3.8" fill="#0F172A" />
          <path d="M49 68 Q60 76 71 68" stroke="#EA580C" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Shirt collar & tie */}
          <path d="M34 88 L86 88 L92 104 L28 104 Z" fill="#2563EB" />
          <polygon points="56,88 64,88 66,104 54,104" fill="#EA580C" />
        </svg>
      );
    case 'brother':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="64" r="28" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          {/* Orange cap */}
          <path d="M32 50 Q34 24 60 24 Q86 24 88 50 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M30 50 L98 50" stroke="#9A3412" strokeWidth="5" strokeLinecap="round" />
          <circle cx="49" cy="64" r="3.8" fill="#0F172A" />
          <circle cx="71" cy="64" r="3.8" fill="#0F172A" />
          <path d="M49 77 Q60 85 71 77" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'sister':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="26" cy="54" r="12" fill="#78350F" />
          <circle cx="94" cy="54" r="12" fill="#78350F" />
          <circle cx="60" cy="62" r="28" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <path d="M32 56 Q34 28 60 28 Q86 28 88 56 Q72 42 60 44 Q48 42 32 56 Z" fill="#78350F" />
          {/* Pink hair bows */}
          <circle cx="34" cy="40" r="6" fill="#EC4899" />
          <circle cx="86" cy="40" r="6" fill="#EC4899" />
          <circle cx="49" cy="62" r="3.6" fill="#0F172A" />
          <circle cx="71" cy="62" r="3.6" fill="#0F172A" />
          <path d="M50 75 Q60 83 70 75" stroke="#EC4899" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'baby':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="56" r="28" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
          <path d="M58 28 Q64 16 70 24 Q64 28 58 28 Z" fill="#D97706" />
          <circle cx="48" cy="54" r="4" fill="#0F172A" />
          <circle cx="72" cy="54" r="4" fill="#0F172A" />
          <circle cx="40" cy="62" r="5" fill="#FDA4AF" opacity="0.7" />
          <circle cx="80" cy="62" r="5" fill="#FDA4AF" opacity="0.7" />
          {/* Pacifier */}
          <circle cx="60" cy="70" r="7" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="60" cy="70" r="3" fill="#FFFFFF" />
          <path d="M36 86 Q60 104 84 86 L80 102 L40 102 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
        </svg>
      );
    case 'family':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* Home backdrop */}
          <polygon points="14,48 60,16 106,48" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <rect x="22" y="48" width="76" height="54" rx="6" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
          {/* Dad */}
          <circle cx="42" cy="62" r="10" fill="#FDE68A" stroke="#0284C7" strokeWidth="2" />
          <rect x="33" y="74" width="18" height="22" rx="5" fill="#2563EB" />
          {/* Mom */}
          <circle cx="78" cy="62" r="10" fill="#FDE68A" stroke="#EC4899" strokeWidth="2" />
          <rect x="69" y="74" width="18" height="22" rx="5" fill="#EC4899" />
          {/* Child in center */}
          <circle cx="60" cy="74" r="8.5" fill="#FDE68A" stroke="#16A34A" strokeWidth="2" />
          <rect x="52" y="84" width="16" height="16" rx="4" fill="#16A34A" />
        </svg>
      );
    case 'farm':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="12" y="76" width="96" height="28" rx="6" fill="#22C55E" />
          <polygon points="24,52 60,22 96,52" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" strokeLinejoin="round" />
          <rect x="30" y="52" width="60" height="36" rx="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <rect x="48" y="60" width="24" height="28" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <line x1="48" y1="60" x2="72" y2="88" stroke="#92400E" strokeWidth="2" />
          <line x1="72" y1="60" x2="48" y2="88" stroke="#92400E" strokeWidth="2" />
          <circle cx="24" cy="26" r="9" fill="#FACC15" />
        </svg>
      );
    case 'horse':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M36 96 L36 66 Q36 52 54 52 L74 52 L84 30 L96 34 L94 48 Q84 56 80 68 L80 96" fill="#92400E" stroke="#451A03" strokeWidth="3" strokeLinejoin="round" />
          <path d="M52 24 L62 18 L66 32 L78 24 L76 46 L52 46 Z" fill="#451A03" />
          <rect x="36" y="72" width="10" height="26" rx="3" fill="#78350F" />
          <rect x="70" y="72" width="10" height="26" rx="3" fill="#78350F" />
          <circle cx="84" cy="36" r="2.8" fill="#FFFFFF" />
          <circle cx="84" cy="36" r="1.4" fill="#0F172A" />
          <path d="M22 64 Q30 56 36 66" stroke="#451A03" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'sheep':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="40" y="78" width="8" height="22" rx="3" fill="#334155" />
          <rect x="72" y="78" width="8" height="22" rx="3" fill="#334155" />
          <circle cx="44" cy="54" r="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="66" cy="48" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="78" cy="64" r="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="54" cy="68" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="34" cy="58" rx="14" ry="16" fill="#334155" />
          <ellipse cx="22" cy="54" rx="7" ry="4" fill="#1E293B" />
          <circle cx="30" cy="54" r="2.8" fill="#FFFFFF" />
          <circle cx="38" cy="54" r="2.8" fill="#FFFFFF" />
        </svg>
      );
    case 'pig':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="30,36 42,20 50,36" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
          <polygon points="90,36 78,20 70,36" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
          <circle cx="60" cy="62" r="34" fill="#FBCFE8" stroke="#EC4899" strokeWidth="3" />
          <circle cx="46" cy="52" r="4" fill="#0F172A" />
          <circle cx="74" cy="52" r="4" fill="#0F172A" />
          <ellipse cx="60" cy="70" rx="15" ry="10" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
          <circle cx="54" cy="70" r="2.8" fill="#831843" />
          <circle cx="66" cy="70" r="2.8" fill="#831843" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="56" cy="72" rx="30" ry="20" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="72" cy="40" r="16" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <path d="M86 38 L106 42 L86 48 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="75" cy="36" r="3" fill="#0F172A" />
          <path d="M40 70 Q56 60 68 74" fill="#EAB308" stroke="#CA8A04" strokeWidth="2" />
          <path d="M22 96 Q60 88 98 96" stroke="#0284C7" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'cow':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M34 30 Q26 18 36 18 Q42 22 44 32" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <path d="M86 30 Q94 18 84 18 Q78 22 76 32" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="60" cy="58" r="32" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
          <path d="M36 42 Q48 36 52 50 Q44 58 34 52 Z" fill="#1E293B" />
          <circle cx="48" cy="54" r="3.8" fill="#0F172A" />
          <circle cx="72" cy="54" r="3.8" fill="#0F172A" />
          <ellipse cx="60" cy="76" rx="22" ry="14" fill="#FBCFE8" stroke="#EC4899" strokeWidth="2.5" />
          <circle cx="52" cy="74" r="3" fill="#9D174D" />
          <circle cx="68" cy="74" r="3" fill="#9D174D" />
        </svg>
      );
    case 'hen':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M62 22 Q68 12 74 20 Q80 12 84 24 L64 28 Z" fill="#DC2626" />
          <ellipse cx="54" cy="68" rx="28" ry="22" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <circle cx="74" cy="40" r="15" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <polygon points="88,38 102,42 88,46" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="76" cy="37" r="3" fill="#0F172A" />
          <line x1="48" y1="88" x2="48" y2="104" stroke="#CA8A04" strokeWidth="3.5" />
          <line x1="64" y1="88" x2="64" y2="104" stroke="#CA8A04" strokeWidth="3.5" />
        </svg>
      );
    case 'chick':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="66" r="24" fill="#FEF08A" stroke="#EAB308" strokeWidth="3" />
          <circle cx="60" cy="40" r="18" fill="#FEF08A" stroke="#EAB308" strokeWidth="3" />
          <circle cx="53" cy="38" r="3" fill="#0F172A" />
          <circle cx="67" cy="38" r="3" fill="#0F172A" />
          <polygon points="56,44 64,44 60,52" fill="#EA580C" />
          <line x1="52" y1="90" x2="52" y2="104" stroke="#EA580C" strokeWidth="3" />
          <line x1="68" y1="90" x2="68" y2="104" stroke="#EA580C" strokeWidth="3" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="28" cy="54" rx="11" ry="22" fill="#92400E" />
          <ellipse cx="92" cy="54" rx="11" ry="22" fill="#92400E" />
          <circle cx="60" cy="58" r="30" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
          <circle cx="48" cy="52" r="4" fill="#0F172A" />
          <circle cx="72" cy="52" r="4" fill="#0F172A" />
          <ellipse cx="60" cy="66" rx="8" ry="6" fill="#1E293B" />
          <path d="M50 76 Q60 86 70 76" stroke="#B45309" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M56 79 Q60 92 64 79" fill="#FB7185" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="28,48 34,20 52,38" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="92,48 86,20 68,38" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="60" cy="62" r="30" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          <circle cx="48" cy="56" r="4" fill="#0F172A" />
          <circle cx="72" cy="56" r="4" fill="#0F172A" />
          <polygon points="56,64 64,64 60,70" fill="#EC4899" />
          <line x1="20" y1="62" x2="40" y2="64" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="20" y1="70" x2="40" y2="68" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="80" y1="64" x2="100" y2="62" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="80" y1="68" x2="100" y2="70" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'black':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="38" fill="#0F172A" stroke="#475569" strokeWidth="4" />
          <ellipse cx="46" cy="44" rx="10" ry="6" transform="rotate(-25 46 44)" fill="#475569" opacity="0.6" />
          <text x="60" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            BLACK
          </text>
        </svg>
      );
    case 'pink':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="38" fill="#F472B6" stroke="#DB2777" strokeWidth="4" />
          <ellipse cx="46" cy="44" rx="10" ry="6" transform="rotate(-25 46 44)" fill="#FBCFE8" opacity="0.7" />
          <text x="60" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            PINK
          </text>
        </svg>
      );
    case 'brown':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="38" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          <ellipse cx="46" cy="44" rx="10" ry="6" transform="rotate(-25 46 44)" fill="#D97706" opacity="0.6" />
          <text x="60" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            BROWN
          </text>
        </svg>
      );
    case 'yellow':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="38" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <ellipse cx="46" cy="44" rx="10" ry="6" transform="rotate(-25 46 44)" fill="#FEF9C3" opacity="0.85" />
          <text x="60" y="96" textAnchor="middle" fill="#713F12" fontSize="10" fontWeight="800">
            YELLOW
          </text>
        </svg>
      );
    case 'look for':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="52" cy="52" r="26" fill="#E0F2FE" stroke="#0284C7" strokeWidth="6" />
          <line x1="70" y1="70" x2="98" y2="98" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
          <circle cx="52" cy="52" r="10" fill="#FACC15" />
        </svg>
      );
    case 'play':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="42" cy="46" r="18" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M28 38 Q42 46 56 38" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
          <circle cx="80" cy="74" r="20" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="80" cy="74" r="8" fill="#FEF08A" />
          <polygon points="74,24 78,34 88,34 80,40 83,50 74,44 65,50 68,40 60,34 70,34" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );
    case 'animal':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="34" cy="42" r="11" fill="#EA580C" />
          <circle cx="54" cy="28" r="11" fill="#EA580C" />
          <circle cx="76" cy="30" r="11" fill="#EA580C" />
          <circle cx="90" cy="48" r="10" fill="#EA580C" />
          <path d="M36 74 Q36 54 60 54 Q84 54 84 74 Q84 96 60 96 Q36 96 36 74 Z" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
        </svg>
      );
    case 'jumper':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M36 28 L16 54 L28 64 L38 48 L38 96 L82 96 L82 48 L92 64 L104 54 L84 28 Q60 36 36 28 Z"
            fill="#EA580C"
            stroke="#9A3412"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="44" y="24" width="32" height="8" rx="4" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <line x1="40" y1="60" x2="80" y2="60" stroke="#FACC15" strokeWidth="5" />
          <line x1="40" y1="72" x2="80" y2="72" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );
    case 'coat':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M36 24 L18 62 L30 68 L38 48 L34 102 L86 102 L82 48 L90 68 L102 62 L84 24 L68 20 Q60 30 52 20 Z"
            fill="#B45309"
            stroke="#78350F"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="60" y1="30" x2="60" y2="102" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="54" cy="46" r="3.5" fill="#FACC15" />
          <circle cx="54" cy="64" r="3.5" fill="#FACC15" />
          <circle cx="54" cy="82" r="3.5" fill="#FACC15" />
        </svg>
      );
    case 'shorts':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M28 28 L92 28 L98 86 L68 86 L60 58 L52 86 L22 86 Z"
            fill="#0284C7"
            stroke="#075985"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="28" y="28" width="64" height="10" rx="2" fill="#0369A1" />
          <circle cx="60" cy="33" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 't-shirt':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path
            d="M38 26 L16 44 L28 58 L38 48 L38 96 L82 96 L82 48 L92 58 L104 44 L82 26 Q60 36 38 26 Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M46 28 Q60 40 74 28" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="60,46 64,56 74,56 66,62 69,72 60,66 51,72 54,62 46,56 56,56" fill="#FACC15" />
        </svg>
      );
    case 'dress':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M42 20 L48 20 L52 34 L68 34 L72 20 L78 20 L80 48 L98 98 L22 98 L40 48 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="3" strokeLinejoin="round" />
          <rect x="40" y="48" width="40" height="7" rx="2" fill="#FDE047" />
          <circle cx="48" cy="76" r="5" fill="#FBCFE8" />
          <circle cx="72" cy="78" r="5" fill="#FBCFE8" />
          <circle cx="60" cy="86" r="5" fill="#FBCFE8" />
        </svg>
      );
    case 'sandals':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="42" cy="62" rx="14" ry="34" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          <path d="M28 52 Q42 40 56 52 M30 70 Q42 60 54 70" stroke="#EA580C" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="78" cy="62" rx="14" ry="34" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          <path d="M64 52 Q78 40 92 52 M66 70 Q78 60 90 70" stroke="#EA580C" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'boots':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M24 26 L48 26 L48 76 L64 78 Q72 80 72 90 L22 90 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" strokeLinejoin="round" />
          <rect x="22" y="88" width="50" height="8" rx="3" fill="#451A03" />
          <path d="M62 34 L86 34 L86 82 L102 84 Q108 86 108 94 L60 94 Z" fill="#EAB308" stroke="#A16207" strokeWidth="3" strokeLinejoin="round" />
          <rect x="60" y="92" width="48" height="8" rx="3" fill="#451A03" />
        </svg>
      );
    case 'raincoat':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M44 26 Q60 8 76 26" fill="#3B82F6" stroke="#1E40AF" strokeWidth="3" />
          <path d="M38 26 L18 64 L30 70 L38 52 L34 102 L86 102 L82 52 L90 70 L102 64 L82 26 Z" fill="#2563EB" stroke="#1E40AF" strokeWidth="3" strokeLinejoin="round" />
          <line x1="60" y1="28" x2="60" y2="102" stroke="#93C5FD" strokeWidth="3" />
          <path d="M96 24 Q92 34 96 38 Q100 34 96 24 Z" fill="#38BDF8" />
          <path d="M24 22 Q20 32 24 36 Q28 32 24 22 Z" fill="#38BDF8" />
        </svg>
      );
    case 'hat':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M34 62 Q34 26 60 26 Q86 26 86 62 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <rect x="34" y="54" width="52" height="8" fill="#EA580C" />
          <ellipse cx="60" cy="66" rx="46" ry="12" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
        </svg>
      );
    case 'scarf':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="26" y="28" width="68" height="22" rx="11" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <rect x="44" y="42" width="22" height="54" rx="5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
          <rect x="64" y="42" width="20" height="44" rx="5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <line x1="44" y1="62" x2="66" y2="62" stroke="#FACC15" strokeWidth="4" />
          <line x1="48" y1="96" x2="48" y2="106" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" />
          <line x1="55" y1="96" x2="55" y2="106" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="96" x2="62" y2="106" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'gloves':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M22 60 L22 36 Q22 30 28 30 Q34 30 34 36 L34 48 L34 26 Q34 20 40 20 Q46 20 46 26 L46 48 L46 30 Q46 24 52 24 Q58 24 58 30 L58 76 L26 76 L16 62 Q14 56 22 60 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="26" y="76" width="32" height="14" rx="4" fill="#FBCFE8" stroke="#9D174D" strokeWidth="2.5" />
          <path d="M66 66 L66 42 Q66 36 72 36 Q78 36 78 42 L78 54 L78 32 Q78 26 84 26 Q90 26 90 32 L90 54 L90 36 Q90 30 96 30 Q102 30 102 36 L102 82 L70 82 L60 68 Q58 62 66 66 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="70" y="82" width="32" height="14" rx="4" fill="#FBCFE8" stroke="#9D174D" strokeWidth="2.5" />
        </svg>
      );
    case 'shoes':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M18 48 L38 48 L46 62 L64 66 Q72 68 72 78 L18 78 Z" fill="#0D9488" stroke="#115E59" strokeWidth="3" strokeLinejoin="round" />
          <rect x="18" y="76" width="54" height="7" rx="3" fill="#FFFFFF" stroke="#115E59" strokeWidth="2" />
          <path d="M48 64 L68 64 L76 78 L96 82 Q104 84 104 94 L48 94 Z" fill="#14B8A6" stroke="#115E59" strokeWidth="3" strokeLinejoin="round" />
          <rect x="48" y="92" width="56" height="7" rx="3" fill="#FFFFFF" stroke="#115E59" strokeWidth="2" />
        </svg>
      );
    case 'trousers':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M32 20 L88 20 L92 102 L68 102 L60 56 L52 102 L28 102 Z" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" strokeLinejoin="round" />
          <rect x="32" y="20" width="56" height="10" rx="2" fill="#1E40AF" />
          <line x1="60" y1="30" x2="60" y2="48" stroke="#93C5FD" strokeWidth="2.5" />
        </svg>
      );
    case 'get dressed':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M36 22 L18 36 L26 48 L36 40 L36 62 L84 62 L84 40 L94 48 L102 36 L84 22 Q60 30 36 22 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M38 66 L82 66 L86 102 L66 102 L60 82 L54 102 L34 102 Z" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
        </svg>
      );
    case 'wear':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="24" r="11" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <path d="M40 40 L24 54 L32 64 L40 56 L40 80 L80 80 L80 56 L88 64 L96 54 L80 40 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.5" />
          <rect x="44" y="80" width="14" height="24" rx="4" fill="#1E293B" />
          <rect x="62" y="80" width="14" height="24" rx="4" fill="#1E293B" />
        </svg>
      );
    case 'sunny':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="24" fill="#FACC15" stroke="#EA580C" strokeWidth="3.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="20"
              x2="60"
              y2="10"
              stroke="#EA580C"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
        </svg>
      );
    case 'windy':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M18 44 L76 44 Q90 44 90 32 Q90 22 78 22 Q68 22 68 32" fill="none" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
          <path d="M14 62 L92 62 Q104 62 104 74 Q104 84 92 84 Q82 84 82 74" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
          <path d="M24 82 L64 82 Q74 82 74 92 Q74 100 64 100" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'rainy':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M32 62 Q20 62 20 48 Q20 34 36 34 Q42 20 60 20 Q80 20 84 36 Q100 36 100 50 Q100 62 86 62 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
          <path d="M38 72 L32 88 M58 72 L52 88 M78 72 L72 88 M48 84 L42 100 M68 84 L62 100" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'garden':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="12" y="70" width="96" height="34" rx="8" fill="#22C55E" />
          {/* Wooden picket fence */}
          {[20, 38, 56, 74, 92].map((x) => (
            <path key={x} d={`M${x} 54 L${x + 6} 44 L${x + 12} 54 L${x + 12} 84 L${x} 84 Z`} fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          ))}
          <rect x="16" y="64" width="88" height="7" rx="2" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          {/* Flowers */}
          <circle cx="34" cy="84" r="7" fill="#EC4899" />
          <circle cx="34" cy="84" r="3" fill="#FACC15" />
          <circle cx="62" cy="86" r="7" fill="#EA580C" />
          <circle cx="62" cy="86" r="3" fill="#FEF08A" />
          <circle cx="88" cy="84" r="7" fill="#3B82F6" />
          <circle cx="88" cy="84" r="3" fill="#FACC15" />
          <circle cx="28" cy="24" r="10" fill="#FACC15" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <line x1="60" y1="54" x2="60" y2="106" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" />
          <path d="M60 82 Q38 72 34 86 Q50 96 60 86 Z" fill="#22C55E" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="60"
              cy="24"
              rx="6.5"
              ry="14"
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth="1.5"
              transform={`rotate(${deg} 60 44)`}
            />
          ))}
          <circle cx="60" cy="44" r="16" fill="#78350F" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="55" cy="40" r="2" fill="#D97706" />
          <circle cx="65" cy="42" r="2" fill="#D97706" />
          <circle cx="59" cy="49" r="2" fill="#D97706" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <line x1="60" y1="54" x2="60" y2="106" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" />
          <path d="M60 82 Q82 72 86 86 Q70 96 60 86 Z" fill="#22C55E" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx="60"
              cy="28"
              r="14"
              fill="#F472B6"
              stroke="#DB2777"
              strokeWidth="2.5"
              transform={`rotate(${deg} 60 46)`}
            />
          ))}
          <circle cx="60" cy="46" r="12" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M22 96 Q24 32 96 22 Q88 94 22 96 Z" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M16 102 L80 38" stroke="#14532D" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 74 L42 54 M58 60 L58 42 M48 70 L68 70 M64 54 L80 54" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'water':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M60 16 Q92 56 92 76 A32 32 0 1 1 28 76 Q28 56 60 16 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M44 68 Q44 86 58 92" stroke="#E0F2FE" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'plant':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="34,64 86,64 78,104 42,104" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <rect x="30" y="56" width="60" height="10" rx="4" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" />
          <line x1="60" y1="56" x2="60" y2="26" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 40 Q34 24 28 40 Q44 52 60 44 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <path d="M60 34 Q86 18 92 34 Q76 46 60 38 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
        </svg>
      );
    case 'big':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="52" cy="60" r="36" fill="#EA580C" stroke="#9A3412" strokeWidth="3.5" />
          <circle cx="96" cy="82" r="11" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          <text x="52" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
            BIG
          </text>
        </svg>
      );
    case 'small':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="42" cy="54" r="24" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="84" cy="76" r="16" fill="#0D9488" stroke="#115E59" strokeWidth="3" />
          <text x="84" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">
            small
          </text>
        </svg>
      );
    case 'castle':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="20" y="42" width="18" height="60" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="2.5" />
          <polygon points="18,42 29,20 40,42" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.5" />
          <rect x="82" y="42" width="18" height="60" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="2.5" />
          <polygon points="80,42 91,20 102,42" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.5" />
          <rect x="38" y="54" width="44" height="48" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.5" />
          <polygon points="48,54 60,26 72,54" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M50 102 L50 80 Q60 70 70 80 L70 102 Z" fill="#78350F" />
        </svg>
      );
    case 'beanstalk':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M56 108 Q42 80 62 60 Q78 40 56 16" fill="none" stroke="#16A34A" strokeWidth="9" strokeLinecap="round" />
          <path d="M54 88 Q28 78 30 92 Q44 100 56 90 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <path d="M62 62 Q88 52 88 66 Q74 74 62 64 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <path d="M58 38 Q32 28 34 42 Q48 50 60 40 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <circle cx="76" cy="22" r="7" fill="#E0F2FE" />
          <circle cx="88" cy="24" r="9" fill="#E0F2FE" />
          <circle cx="98" cy="24" r="6" fill="#E0F2FE" />
        </svg>
      );
    case 'magic beans':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="42" cy="52" rx="14" ry="20" transform="rotate(-25 42 52)" fill="#9333EA" stroke="#581C87" strokeWidth="3" />
          <ellipse cx="78" cy="48" rx="14" ry="20" transform="rotate(20 78 48)" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <ellipse cx="60" cy="80" rx="15" ry="20" transform="rotate(10 60 80)" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <polygon points="60,16 63,24 71,24 65,29 67,37 60,32 53,37 55,29 49,24 57,24" fill="#FACC15" />
          <polygon points="24,78 26,83 31,83 27,86 28,91 24,88 20,91 21,86 17,83 22,83" fill="#FACC15" />
        </svg>
      );
    case 'money':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="20" y="34" width="68" height="38" rx="6" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          <circle cx="54" cy="53" r="11" fill="#BBF7D0" stroke="#15803D" strokeWidth="2" />
          <text x="54" y="58" textAnchor="middle" fill="#15803D" fontSize="14" fontWeight="900">
            $
          </text>
          <circle cx="84" cy="78" r="18" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          <text x="84" y="84" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="900">
            $
          </text>
        </svg>
      );
    case 'sell':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="22,56 58,20 96,20 96,58 60,94" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="80" cy="36" r="5" fill="#FFFFFF" />
          <text x="56" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" transform="rotate(-45 56 60)">
            SELL
          </text>
        </svg>
      );
    case 'buy':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M24 44 L96 44 L88 96 L32 96 Z" fill="#0284C7" stroke="#075985" strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 44 Q42 20 60 20 Q78 20 78 44" fill="none" stroke="#075985" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="70" r="14" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <text x="60" y="76" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">
            $
          </text>
        </svg>
      );
    case 'angry':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="38" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" />
          <line x1="36" y1="42" x2="52" y2="50" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="84" y1="42" x2="68" y2="50" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="46" cy="56" r="4.5" fill="#0F172A" />
          <circle cx="74" cy="56" r="4.5" fill="#0F172A" />
          <path d="M42 82 Q60 66 78 82" stroke="#0F172A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'town':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="10" y="90" width="100" height="14" rx="4" fill="#64748B" />
          <rect x="14" y="48" width="28" height="42" rx="3" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          <polygon points="12,48 28,32 44,48" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="46" y="34" width="30" height="56" rx="3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="52" y="42" width="7" height="8" fill="#FEF08A" />
          <rect x="63" y="42" width="7" height="8" fill="#FEF08A" />
          <rect x="52" y="56" width="7" height="8" fill="#FEF08A" />
          <rect x="63" y="56" width="7" height="8" fill="#FEF08A" />
          <rect x="80" y="52" width="26" height="38" rx="3" fill="#FECDD3" stroke="#BE123C" strokeWidth="2.5" />
          <polygon points="78,52 93,38 108,52" fill="#E11D48" stroke="#9F1239" strokeWidth="2.5" />
          <circle cx="96" cy="22" r="9" fill="#FACC15" />
        </svg>
      );
    case 'bank':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="18,44 60,18 102,44" fill="#0284C7" stroke="#075985" strokeWidth="3" strokeLinejoin="round" />
          <rect x="22" y="44" width="76" height="8" fill="#E0F2FE" stroke="#075985" strokeWidth="2" />
          <rect x="28" y="52" width="10" height="38" fill="#F8FAFC" stroke="#075985" strokeWidth="2.5" />
          <rect x="55" y="52" width="10" height="38" fill="#F8FAFC" stroke="#075985" strokeWidth="2.5" />
          <rect x="82" y="52" width="10" height="38" fill="#F8FAFC" stroke="#075985" strokeWidth="2.5" />
          <rect x="18" y="90" width="84" height="10" rx="2" fill="#0369A1" />
          <circle cx="60" cy="34" r="9" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
          <text x="60" y="38" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="900">
            $
          </text>
        </svg>
      );
    case 'park':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="60" cy="94" rx="46" ry="12" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
          <rect x="28" y="58" width="10" height="32" rx="3" fill="#92400E" />
          <circle cx="33" cy="44" r="20" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          <rect x="58" y="74" width="38" height="7" rx="2" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <rect x="64" y="81" width="5" height="12" fill="#78350F" />
          <rect x="85" y="81" width="5" height="12" fill="#78350F" />
          <circle cx="88" cy="24" r="10" fill="#FACC15" />
          <circle cx="48" cy="90" r="4" fill="#F43F5E" />
        </svg>
      );
    case 'restaurant':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="20" y="42" width="80" height="56" rx="4" fill="#FFF7ED" stroke="#C2410C" strokeWidth="3" />
          <path d="M16 42 L26 24 L94 24 L104 42 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <rect x="50" y="64" width="20" height="34" rx="3" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
          <circle cx="35" cy="58" r="9" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <line x1="84" y1="48" x2="84" y2="70" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="92" y1="48" x2="92" y2="70" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'school':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="18,46 60,20 102,46" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <rect x="22" y="46" width="76" height="54" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <circle cx="60" cy="36" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line x1="60" y1="36" x2="60" y2="31" stroke="#0F172A" strokeWidth="2" />
          <line x1="60" y1="36" x2="64" y2="36" stroke="#0F172A" strokeWidth="2" />
          <rect x="50" y="70" width="20" height="30" rx="3" fill="#92400E" />
          <rect x="29" y="56" width="14" height="14" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <rect x="77" y="56" width="14" height="14" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
        </svg>
      );
    case 'sweet shop':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="22" y="46" width="76" height="52" rx="4" fill="#FDF2F8" stroke="#DB2777" strokeWidth="3" />
          <path d="M16 46 L24 28 L96 28 L104 46 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
          <circle cx="60" cy="34" r="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="38" cy="68" r="9" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
          <line x1="38" y1="77" x2="38" y2="90" stroke="#94A3B8" strokeWidth="3" />
          <rect x="56" y="66" width="28" height="32" rx="3" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.5" />
        </svg>
      );
    case 'shoe shop':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="22" y="44" width="76" height="54" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          <path d="M16 44 L24 26 L96 26 L104 44 Z" fill="#3B82F6" stroke="#1E40AF" strokeWidth="3" />
          <path d="M40 72 L40 58 L54 58 L58 68 L78 72 L78 82 L38 82 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="36" y="82" width="44" height="5" rx="2" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
        </svg>
      );
    case 'supermarket':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="16" y="34" width="88" height="62" rx="5" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
          <rect x="16" y="24" width="88" height="16" rx="4" fill="#10B981" stroke="#047857" strokeWidth="2.5" />
          <path d="M38 56 L46 56 L52 76 L80 76 L84 60 L48 60" fill="none" stroke="#047857" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="56" cy="84" r="5" fill="#0F172A" />
          <circle cx="76" cy="84" r="5" fill="#0F172A" />
        </svg>
      );
    case 'puppy':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <ellipse cx="32" cy="48" rx="11" ry="20" transform="rotate(16 32 48)" fill="#92400E" />
          <ellipse cx="88" cy="48" rx="11" ry="20" transform="rotate(-16 88 48)" fill="#92400E" />
          <circle cx="60" cy="54" r="28" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="60" cy="86" rx="20" ry="16" fill="#FCD34D" stroke="#92400E" strokeWidth="3" />
          <circle cx="49" cy="48" r="4.5" fill="#0F172A" />
          <circle cx="71" cy="48" r="4.5" fill="#0F172A" />
          <ellipse cx="60" cy="58" rx="6" ry="4.5" fill="#0F172A" />
          <path d="M54 66 Q60 72 66 66" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'shopping':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M44 40 Q44 22 60 22 Q76 22 76 40" fill="none" stroke="#7C3AED" strokeWidth="4" />
          <polygon points="30,40 90,40 96,98 24,98" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <rect x="46" y="48" width="28" height="36" rx="4" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="2.5" />
          <circle cx="60" cy="66" r="7" fill="#FACC15" />
        </svg>
      );
    case 'lady':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M36 48 Q36 22 60 22 Q84 22 84 48 L86 68 L34 68 Z" fill="#92400E" />
          <circle cx="60" cy="46" r="18" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="53" cy="44" r="3" fill="#0F172A" />
          <circle cx="67" cy="44" r="3" fill="#0F172A" />
          <path d="M54 53 Q60 58 66 53" stroke="#DC2626" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <polygon points="42,68 78,68 88,104 32,104" fill="#EC4899" stroke="#9D174D" strokeWidth="3" />
        </svg>
      );
    case 'man':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M40 42 Q40 22 60 22 Q80 22 80 42 Z" fill="#334155" />
          <circle cx="60" cy="46" r="18" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="53" cy="44" r="3" fill="#0F172A" />
          <circle cx="67" cy="44" r="3" fill="#0F172A" />
          <path d="M54 54 Q60 58 66 54" stroke="#9A3412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="38" y="66" width="44" height="36" rx="8" fill="#0284C7" stroke="#075985" strokeWidth="3" />
          <polygon points="55,66 65,66 62,88 58,88" fill="#EA580C" />
        </svg>
      );
    case 'street':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="12" y="20" width="96" height="80" rx="10" fill="#BAE6FD" />
          <polygon points="36,44 84,44 108,100 12,100" fill="#475569" stroke="#1E293B" strokeWidth="3" />
          <rect x="57" y="50" width="6" height="12" fill="#FACC15" />
          <rect x="57" y="68" width="6" height="12" fill="#FACC15" />
          <rect x="56" y="86" width="8" height="12" fill="#FACC15" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <path d="M24 62 L36 40 L80 40 L94 62 Z" fill="#BAE6FD" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="14" y="60" width="92" height="24" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <circle cx="34" cy="86" r="11" fill="#1E293B" />
          <circle cx="34" cy="86" r="4.5" fill="#E2E8F0" />
          <circle cx="86" cy="86" r="11" fill="#1E293B" />
          <circle cx="86" cy="86" r="4.5" fill="#E2E8F0" />
          <rect x="96" y="65" width="8" height="7" rx="2" fill="#FEF08A" />
        </svg>
      );
    case 'sit':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <rect x="34" y="42" width="8" height="54" rx="2" fill="#B45309" />
          <rect x="34" y="68" width="44" height="8" rx="2" fill="#D97706" />
          <rect x="70" y="76" width="8" height="20" rx="2" fill="#B45309" />
          <circle cx="54" cy="30" r="11" fill="#FDE68A" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M52 42 L52 66 L76 66 L76 92" fill="none" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <polygon points="60,16 92,46 60,78 28,46" fill="#FACC15" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,16 92,46 60,46" fill="#F43F5E" />
          <polygon points="28,46 60,46 60,78" fill="#0EA5E9" />
          <line x1="60" y1="16" x2="60" y2="78" stroke="#0F172A" strokeWidth="2" />
          <line x1="28" y1="46" x2="92" y2="46" stroke="#0F172A" strokeWidth="2" />
          <path d="M60 78 Q46 92 62 100 Q74 106 58 112" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'point':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="76" cy="40" r="14" fill="#FEF08A" stroke="#EA580C" strokeWidth="3" />
          <path
            d="M30 74 L58 74 L74 44 L82 48 L66 78 L66 94 Q66 102 56 102 L34 102 Q24 102 24 90 L24 80 Q24 74 30 74 Z"
            fill="#FDBA74"
            stroke="#C2410C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
