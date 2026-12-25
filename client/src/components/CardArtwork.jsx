import React from 'react';

export function CardArtwork({ tipo, className = 'w-full h-full' }) {
  if (tipo === 'evidencia') {
    return (
      <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
        <defs>
          <radialGradient id="evGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1e1b18" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="120" height="80" fill="url(#evGlow)" />
        <circle cx="52" cy="38" r="20" fill="none" stroke="#fbbf24" strokeWidth="3.5" />
        <circle cx="52" cy="38" r="14" fill="#fbbf24" fillOpacity="0.12" />
        <line x1="67" y1="52" x2="86" y2="70" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
        <path d="M46 34 Q52 26 58 34 M44 40 Q52 30 60 40 M47 45 Q52 38 57 45" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (tipo === 'testigo') {
    return (
      <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
        <defs>
          <radialGradient id="witGlow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="120" height="80" fill="url(#witGlow)" />
        <polygon points="60,4 22,76 98,76" fill="#34d399" fillOpacity="0.12" />
        <circle cx="60" cy="28" r="12" fill="#6ee7b7" />
        <path d="M36 68 C36 50, 84 50, 84 68 Z" fill="#10b981" />
        <circle cx="60" cy="28" r="16" fill="none" stroke="#a7f3d0" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (tipo === 'ley') {
    return (
      <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
        <defs>
          <radialGradient id="lawGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="120" height="80" fill="url(#lawGlow)" />
        <line x1="60" y1="14" x2="60" y2="66" stroke="#bae6fd" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="42" y1="66" x2="78" y2="66" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="28" y1="24" x2="92" y2="24" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 46 L36 46 L28 24 Z" fill="#38bdf8" fillOpacity="0.75" />
        <path d="M84 46 L100 46 L92 24 Z" fill="#38bdf8" fillOpacity="0.75" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="objGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1f0a10" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="120" height="80" fill="url(#objGlow)" />
      <polygon points="60,8 70,28 92,22 78,40 96,56 72,54 64,74 52,54 28,60 42,40 24,24 48,28" fill="#fb7185" fillOpacity="0.28" stroke="#fda4af" strokeWidth="2" />
      <text x="60" y="47" textAnchor="middle" fill="#fff1f2" fontSize="22" fontWeight="900" fontFamily="sans-serif">
        !
      </text>
    </svg>
  );
}

export function RoleAvatar({ role, size = 'md' }) {
  const dims = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const styles = {
    prosecution: 'from-rose-600 to-rose-950 border-rose-400 text-rose-100',
    defense: 'from-sky-600 to-sky-950 border-sky-400 text-sky-100',
    jury: 'from-emerald-600 to-emerald-950 border-emerald-400 text-emerald-100',
    judge: 'from-amber-500 to-amber-900 border-amber-300 text-amber-100'
  };
  const symbols = {
    prosecution: '⚖️',
    defense: '🛡️',
    jury: '👥',
    judge: '🔨'
  };

  return (
    <div
      className={`${dims} rounded-xl bg-gradient-to-br ${styles[role] || styles.judge} border-2 flex items-center justify-center shadow-lg shrink-0 select-none`}
    >
      <span className={size === 'sm' ? 'text-sm' : 'text-lg'}>{symbols[role] || '⚖️'}</span>
    </div>
  );
}
