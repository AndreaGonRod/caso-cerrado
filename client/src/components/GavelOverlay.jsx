import React from 'react';

export function GavelOverlay({ label = '¡ORDEN EN LA SALA!' }) {
  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      <div className="animate-gavel-strike flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-amber-500/20 border-2 border-amber-400/70 flex items-center justify-center shadow-2xl shadow-amber-500/40 backdrop-blur-sm">
          <svg viewBox="0 0 64 64" className="w-14 h-14 text-amber-300" aria-hidden="true">
            <rect x="14" y="14" width="24" height="12" rx="3" fill="currentColor" transform="rotate(-35 26 20)" />
            <rect x="25" y="22" width="6" height="30" rx="2" fill="#d97706" transform="rotate(-35 28 37)" />
            <rect x="16" y="50" width="32" height="6" rx="2" fill="#92400e" />
          </svg>
        </div>
        <span className="mt-2 px-4 py-1 rounded-full bg-[#1f120d]/95 border border-amber-400/60 font-serif-court text-sm font-extrabold tracking-widest text-amber-200 uppercase shadow-lg">
          {label}
        </span>
      </div>
    </div>
  );
}
