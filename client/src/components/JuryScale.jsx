import React from 'react';
import { MAX_TURNS, PHASES, SCALE_MAX, SCALE_MIN } from '../../../shared/constants.js';

const PHASE_LABELS = {
  [PHASES.WAITING]: 'Esperando',
  [PHASES.PREPARATION]: 'Preparación',
  [PHASES.DISPUTE]: 'Disputa (Boca Abajo)',
  [PHASES.RESOLUTION]: 'Revelación',
  [PHASES.GAME_OVER]: 'Veredicto Final'
};

function JurorSilhouette({ active, side, isPointer }) {
  let fill = 'text-stone-600';
  if (isPointer) {
    fill =
      side === 'defense'
        ? 'text-sky-300 drop-shadow-[0_0_6px_rgba(56,189,248,0.85)]'
        : side === 'prosecution'
          ? 'text-rose-300 drop-shadow-[0_0_6px_rgba(244,63,94,0.85)]'
          : 'text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.85)]';
  } else if (active) {
    fill = side === 'defense' ? 'text-sky-500/80' : 'text-rose-500/80';
  }

  return (
    <svg viewBox="0 0 24 24" className={`w-4 h-4 ${fill} transition-colors duration-300`} aria-hidden="true">
      <circle cx="12" cy="7" r="4" fill="currentColor" />
      <path d="M5 20 C5 14, 19 14, 19 20 Z" fill="currentColor" />
    </svg>
  );
}

export function JuryScale({ juryScale, turn, phase, lastResolution }) {
  const ticks = [];
  for (let v = SCALE_MIN; v <= SCALE_MAX; v++) {
    ticks.push(v);
  }

  const tiltAngle = juryScale * 3.5;

  return (
    <div className="bg-gradient-to-b from-[#24130e]/95 via-[#171214]/95 to-[#101522]/95 border border-amber-500/35 rounded-xl px-3 py-2 shadow-xl shrink-0">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-200 font-mono-code text-[11px] font-bold">
            VISTA {turn}/{MAX_TURNS}
          </span>
          <span className="text-xs font-semibold text-stone-200">
            {PHASE_LABELS[phase] || phase}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {phase === PHASES.RESOLUTION && lastResolution && (
            <span className="px-2 py-0.5 rounded bg-stone-800 border border-stone-600 text-stone-200 font-mono-code text-[11px] font-bold">
              Zonas {lastResolution.prosWins} - {lastResolution.defWins}
            </span>
          )}
          {phase === PHASES.RESOLUTION && lastResolution && lastResolution.scaleDelta !== 0 && (
            <span
              className={`px-2 py-0.5 rounded font-mono-code text-[11px] font-bold animate-bounce ${
                lastResolution.scaleDelta > 0
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              }`}
            >
              {lastResolution.scaleDelta > 0
                ? `+${lastResolution.scaleDelta} Culpable`
                : `${lastResolution.scaleDelta} Inocente`}
            </span>
          )}

          <svg
            width="24"
            height="18"
            viewBox="0 0 36 28"
            className="text-amber-400 shrink-0"
            aria-hidden="true"
          >
            <line x1="18" y1="3" x2="18" y2="25" stroke="currentColor" strokeWidth="2" />
            <line x1="11" y1="25" x2="25" y2="25" stroke="currentColor" strokeWidth="2" />
            <g
              style={{
                transform: `rotate(${tiltAngle}deg)`,
                transformOrigin: '18px 6px',
                transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              <line x1="4" y1="6" x2="32" y2="6" stroke="currentColor" strokeWidth="2" />
              <path d="M2 15 L6 15 L4 6 Z" fill="rgba(56, 189, 248, 0.75)" />
              <path d="M30 15 L34 15 L32 6 Z" fill="rgba(244, 63, 94, 0.75)" />
            </g>
          </svg>

          <span className="text-[11px] font-bold">
            {juryScale === 0 && <span className="text-amber-300">Jurado Dividido (0)</span>}
            {juryScale > 0 && <span className="text-rose-400">Culpable (+{juryScale})</span>}
            {juryScale < 0 && <span className="text-sky-400">Inocente ({juryScale})</span>}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 bg-black/35 border border-amber-500/20 rounded-lg px-2 py-1">
        <span className="text-[9.5px] font-bold uppercase text-sky-400 hidden sm:inline">
          Inocente
        </span>
        <div className="flex-1 grid grid-cols-11 gap-0.5">
          {ticks.map((val) => {
            const isPointer = val === juryScale;
            const side = val < 0 ? 'defense' : val > 0 ? 'prosecution' : 'neutral';
            const active =
              (juryScale < 0 && val < 0 && val >= juryScale) ||
              (juryScale > 0 && val > 0 && val <= juryScale);

            return (
              <div
                key={val}
                title={`Jurado ${val > 0 ? `+${val}` : val}`}
                className={`h-7 rounded flex flex-col items-center justify-center transition-all duration-300 ${
                  isPointer
                    ? 'bg-amber-500/20 border border-amber-400/70 scale-105'
                    : 'border border-transparent'
                }`}
              >
                <JurorSilhouette active={active} side={side} isPointer={isPointer} />
              </div>
            );
          })}
        </div>
        <span className="text-[9.5px] font-bold uppercase text-rose-400 hidden sm:inline">
          Culpable
        </span>
      </div>
    </div>
  );
}
