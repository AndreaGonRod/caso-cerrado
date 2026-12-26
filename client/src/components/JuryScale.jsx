import React from 'react';
import { MAX_TURNS, PHASES, SCALE_MAX, SCALE_MIN } from '../../../shared/constants.js';

export function JuryScale({ juryScale, turn, phase }) {
  const ticks = [];
  for (let v = SCALE_MIN; v <= SCALE_MAX; v++) {
    ticks.push(v);
  }

  return (
    <div className="courtroom-panel bg-[#131824]/95 border border-amber-500/30 rounded-2xl px-4 py-2.5 shadow-lg shrink-0 flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
        <span className="text-sky-400">🛡️ INOCENTE</span>
        <span className="px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-200 font-mono-code">
          TURNO {turn} / {MAX_TURNS} · {phase === PHASES.RESOLUTION ? 'RESULTADO' : 'EN JUEGO'}
        </span>
        <span className="text-rose-400">CULPABLE ⚖️</span>
      </div>

      <div className="grid grid-cols-11 gap-1.5">
        {ticks.map((val) => {
          const isCurrent = val === juryScale;
          let cls = 'bg-stone-800/70 text-stone-500 border-stone-700/60';
          if (isCurrent) {
            if (val < 0) cls = 'bg-sky-500 text-stone-950 border-sky-200 scale-110 shadow-lg shadow-sky-500/40';
            else if (val > 0) cls = 'bg-rose-500 text-white border-rose-200 scale-110 shadow-lg shadow-rose-500/40';
            else cls = 'bg-amber-400 text-stone-950 border-amber-100 scale-110 shadow-lg shadow-amber-400/40';
          }
          return (
            <div
              key={val}
              aria-label={isCurrent ? `Balanza inclinada hacia ${val > 0 ? 'culpable' : val < 0 ? 'inocente' : 'equilibrio'}` : undefined}
              className={`h-7 rounded-lg border flex items-center justify-center text-xs font-black transition-all ${cls}`}
            >
              {isCurrent ? '◆' : '·'}
            </div>
          );
        })}
      </div>
    </div>
  );
}
