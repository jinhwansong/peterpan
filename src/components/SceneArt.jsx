import React from 'react';

export default function SceneArt({ mood }) {
  switch (mood) {
    case 'payday':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="16" width="44" height="32" rx="6" stroke="#f4c96b" />
          <path d="M10 26h44" stroke="#f4c96b" />
          <circle cx="44" cy="37" r="4" fill="#ffe194" stroke="none" />
          <path d="M18 37h12" stroke="#9bb7ff" />
        </svg>
      );
    case 'document':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="10" width="32" height="42" rx="4" stroke="#9bb7ff" />
          <path d="M24 20h16M24 28h16M24 36h10" stroke="#f5f2ea" />
          <circle cx="46" cy="46" r="9" fill="#141d38" stroke="#f4c96b" />
          <path d="M46 42v4M46 50h.01" stroke="#f4c96b" />
        </svg>
      );
    case 'deadline':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="12" y="20" width="40" height="26" rx="10" stroke="#ff8b7b" />
          <path d="M22 33h8M26 29v8" stroke="#f5f2ea" />
          <circle cx="41" cy="31" r="2" fill="#f4c96b" />
          <circle cx="45" cy="35" r="2" fill="#6fe0b5" />
          <path d="M26 14l6-4 6 4" stroke="#f4c96b" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="12" y="16" width="40" height="36" rx="6" stroke="#6fe0b5" />
          <path d="M12 26h40M22 12v8M42 12v8" stroke="#6fe0b5" />
          <circle cx="24" cy="36" r="3" fill="#f4c96b" />
          <path d="M34 36h10M24 44h14" stroke="#f5f2ea" />
        </svg>
      );
    case 'talk':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 28h24v12a12 12 0 0 1-24 0V28z" stroke="#f4c96b" />
          <path d="M40 30h5a5 5 0 0 1 0 10h-5" stroke="#f4c96b" />
          <path d="M22 18c0-3 3-4 3-7M31 18c0-3 3-4 3-7" stroke="#9bb7ff" />
          <path d="M12 52h36" stroke="#b6bfd8" />
        </svg>
      );
    case 'apology':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 18h26v16H22l-8 6v-6h-2V18z" stroke="#9bb7ff" />
          <path d="M28 30h24v16h-2v6l-8-6H28V30z" stroke="#f4c96b" />
          <circle cx="36" cy="38" r="1.5" fill="#ffe194" />
          <circle cx="42" cy="38" r="1.5" fill="#ffe194" />
        </svg>
      );
    case 'travel':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="20" width="36" height="28" rx="6" stroke="#f4c96b" />
          <path d="M24 20v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" stroke="#f4c96b" />
          <path d="M24 20v28M40 20v28" stroke="rgba(244,201,107,0.45)" />
          <circle cx="32" cy="34" r="3" fill="#6fe0b5" />
        </svg>
      );
    case 'overdue':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="34" r="18" stroke="#9bb7ff" />
          <path d="M32 24v10l7 4" stroke="#f4c96b" />
          <path d="M26 11h12" stroke="#ff8b7b" />
        </svg>
      );
    case 'party':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M32 10l4.5 11 11.5 1-8.8 7.6 2.6 11.4L32 35l-9.8 6 2.6-11.4L16 22l11.5-1L32 10z"
            stroke="#f4c96b"
            fill="rgba(244,201,107,0.16)"
          />
          <circle cx="16" cy="48" r="3" fill="#9bb7ff" />
          <circle cx="49" cy="46" r="3" fill="#6fe0b5" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 16h40v26H26l-10 8v-8h-4V16z" stroke="#ff8b7b" />
          <path d="M34 22l-7 10h7l-3 8 9-11h-7l1-7z" fill="#f4c96b" stroke="none" />
        </svg>
      );
    case 'family':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 30L32 14l20 16" stroke="#f4c96b" />
          <path d="M18 28v22h28V28" stroke="#9bb7ff" />
          <rect x="27" y="36" width="10" height="14" rx="2" stroke="#6fe0b5" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="19" stroke="#6fe0b5" />
          <polygon points="32,20 37,32 32,44 27,32" fill="rgba(244,201,107,0.28)" stroke="#f4c96b" />
          <circle cx="32" cy="32" r="2.5" fill="#ffe194" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}
