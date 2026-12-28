import React from 'react';

// Cute Reusable Paw Print SVG
export const PawIcon = ({ className = 'w-5 h-5', filled = false }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={filled ? '0' : '6'}
  >
    {/* Main Pad */}
    <path
      d="M32 68 C32 54, 42 48, 50 48 C58 48, 68 54, 68 68 C68 80, 58 88, 50 88 C42 88, 32 80, 32 68 Z"
      fill="currentColor"
    />
    {/* 4 Toe Pads */}
    <circle cx="28" cy="38" r="9" fill="currentColor" />
    <circle cx="43" cy="28" r="9.5" fill="currentColor" />
    <circle cx="57" cy="28" r="9.5" fill="currentColor" />
    <circle cx="72" cy="38" r="9" fill="currentColor" />
  </svg>
);

// Header Sitting Cat Companion with Animations
export const SittingCat = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 120 120" className={`${className} drop-shadow-md`}>
    {/* Cat Body */}
    <ellipse cx="60" cy="85" rx="35" ry="30" fill="#EAD8C7" />
    <ellipse cx="60" cy="88" rx="28" ry="24" fill="#FBF4ED" />
    {/* Animated Tail */}
    <path
      d="M88 85 C 105 85, 115 65, 108 50 C 104 42, 98 48, 100 56 C 102 65, 95 78, 88 85"
      fill="#D9C2AD"
      className="animate-tail"
    />
    {/* Front Paws */}
    <ellipse cx="48" cy="108" rx="8" ry="6" fill="#FDF9F5" />
    <ellipse cx="72" cy="108" rx="8" ry="6" fill="#FDF9F5" />
    {/* Head */}
    <circle cx="60" cy="52" r="28" fill="#EAD8C7" />
    {/* Ears */}
    <polygon points="36,42 42,20 54,34" fill="#EAD8C7" className="animate-ear" />
    <polygon points="39,40 43,24 51,34" fill="#FFB6C1" className="animate-ear" />
    <polygon points="84,42 78,20 66,34" fill="#EAD8C7" />
    <polygon points="81,40 77,24 69,34" fill="#FFB6C1" />
    {/* Blinking Eyes */}
    <circle cx="48" cy="53" r="3.2" fill="#543D2B" className="animate-blink" />
    <circle cx="72" cy="53" r="3.2" fill="#543D2B" className="animate-blink" />
    {/* Cheeks */}
    <ellipse cx="42" cy="58" rx="4.5" ry="2.5" fill="#FFAEC0" opacity="0.65" />
    <ellipse cx="78" cy="58" rx="4.5" ry="2.5" fill="#FFAEC0" opacity="0.65" />
    {/* Nose & Mouth */}
    <polygon points="60,57 57,54 63,54" fill="#FFAEC0" />
    <path
      d="M 57 60 Q 60 63 60 58 Q 60 63 63 60"
      stroke="#543D2B"
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
    />
    {/* Whiskers */}
    <line x1="32" y1="55" x2="44" y2="56" stroke="#9B7D68" strokeWidth="1.2" />
    <line x1="31" y1="61" x2="43" y2="60" stroke="#9B7D68" strokeWidth="1.2" />
    <line x1="88" y1="55" x2="76" y2="56" stroke="#9B7D68" strokeWidth="1.2" />
    <line x1="89" y1="61" x2="77" y2="60" stroke="#9B7D68" strokeWidth="1.2" />
  </svg>
);

// Cozy Sleeping Cat on Pillow with Animated Floating Zzz
export const SleepingCat = ({ className = 'w-36 h-36' }) => (
  <div className="relative inline-flex items-center justify-center">
    {/* Floating Animated Zzz */}
    <div className="absolute top-1 right-6 text-sm font-extrabold text-[#C4B5FD] animate-zzz-1">
      z
    </div>
    <div className="absolute -top-1 right-2 text-base font-extrabold text-[#C4B5FD] animate-zzz-2">
      Z
    </div>
    <div className="absolute -top-4 right-0 text-lg font-extrabold text-[#C4B5FD] animate-zzz-3">
      Z
    </div>

    <svg viewBox="0 0 140 120" className={`${className} drop-shadow`}>
      {/* Cozy Pillow */}
      <ellipse cx="70" cy="90" rx="55" ry="18" fill="#F1EFFB" stroke="#D5CFF2" strokeWidth="2" />
      {/* Curled Body */}
      <ellipse cx="70" cy="75" rx="38" ry="26" fill="#EAD8C7" />
      <ellipse cx="72" cy="77" rx="26" ry="18" fill="#FBF4ED" />
      {/* Curled Tail */}
      <path
        d="M 105 75 C 115 88, 85 100, 55 95"
        stroke="#D9C2AD"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      {/* Head Tucked In */}
      <circle cx="48" cy="65" r="20" fill="#EAD8C7" />
      {/* Sleeping Ears */}
      <polygon points="35,52 38,36 48,47" fill="#EAD8C7" />
      <polygon points="37,50 39,40 46,47" fill="#FFB6C1" />
      <polygon points="56,48 64,36 67,52" fill="#EAD8C7" />
      <polygon points="58,48 63,40 65,50" fill="#FFB6C1" />
      {/* Closed Smiling Eyes */}
      <path
        d="M 40 66 Q 44 63 48 66"
        stroke="#543D2B"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Rosy Cheek & Pink Nose */}
      <ellipse cx="38" cy="70" rx="3.5" ry="1.8" fill="#FFAEC0" opacity="0.7" />
      <polygon points="49,70 47,68 51,68" fill="#FFAEC0" />
    </svg>
  </div>
);

// Happy Celebration Cat with Sparkles & Waving Paws
export const CelebrationCat = ({ className = 'w-36 h-36' }) => (
  <div className="relative inline-flex items-center justify-center">
    {/* Gentle Sparkles */}
    <span className="absolute top-2 left-4 text-xl animate-bounce-gentle">✨</span>
    <span
      className="absolute top-0 right-4 text-2xl animate-bounce-gentle"
      style={{ animationDelay: '0.8s' }}
    >
      ✨
    </span>
    <span
      className="absolute bottom-6 right-2 text-base animate-bounce-gentle"
      style={{ animationDelay: '1.4s' }}
    >
      ⭐
    </span>

    <svg viewBox="0 0 140 120" className={`${className} drop-shadow-md`}>
      {/* Cat Body */}
      <ellipse cx="70" cy="80" rx="30" ry="28" fill="#EAD8C7" />
      <ellipse cx="70" cy="82" rx="22" ry="20" fill="#FBF4ED" />
      {/* Waving Left Paw */}
      <ellipse
        cx="44"
        cy="62"
        rx="8"
        ry="12"
        fill="#EAD8C7"
        transform="rotate(-30 44 62)"
      />
      <circle cx="41" cy="54" r="6" fill="#FDF9F5" />
      {/* Waving Right Paw */}
      <ellipse
        cx="96"
        cy="62"
        rx="8"
        ry="12"
        fill="#EAD8C7"
        transform="rotate(30 96 62)"
      />
      <circle cx="99" cy="54" r="6" fill="#FDF9F5" />
      {/* Tail Wiggle */}
      <path
        d="M96 82 C 115 82, 120 62, 115 50"
        stroke="#D9C2AD"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
        className="animate-tail"
      />
      {/* Head */}
      <circle cx="70" cy="48" r="26" fill="#EAD8C7" />
      {/* Ears */}
      <polygon points="48,38 52,18 64,30" fill="#EAD8C7" />
      <polygon points="50,36 53,22 61,30" fill="#FFB6C1" />
      <polygon points="92,38 88,18 76,30" fill="#EAD8C7" />
      <polygon points="90,36 87,22 79,30" fill="#FFB6C1" />
      {/* Happy Smiling Eyes ^ ^ */}
      <path
        d="M 58 48 Q 63 43 68 48"
        stroke="#543D2B"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 72 48 Q 77 43 82 48"
        stroke="#543D2B"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Cheeks */}
      <ellipse cx="54" cy="54" rx="4.5" ry="2.5" fill="#FFAEC0" opacity="0.8" />
      <ellipse cx="86" cy="54" rx="4.5" ry="2.5" fill="#FFAEC0" opacity="0.8" />
      {/* Open Smile */}
      <polygon points="70,52 67,50 73,50" fill="#FFAEC0" />
      <path d="M 66 56 Q 70 63 74 56 Z" fill="#E86E8C" />
    </svg>
  </div>
);
