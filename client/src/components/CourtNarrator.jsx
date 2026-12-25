import React from 'react';
import { Gavel, Zap } from 'lucide-react';
import { PHASES, ROLE_LABELS } from '../../../shared/constants.js';

export function CourtNarrator({
  phase,
  turn,
  myRole,
  confirmed,
  hasSelectedCard,
  activeEvent,
  lastResolution
}) {
  let message = '';
  let hint = '';

  if (phase === PHASES.DISPUTE) {
    if (confirmed) {
      message = `Has sellado tus pruebas del Turno ${turn}.`;
      hint = 'Esperando a la otra parte para revelar.';
    } else if (hasSelectedCard) {
      message = 'Carta lista para jugar.';
      hint = 'Suelta o haz clic en una zona iluminada.';
    } else {
      message = `Turno ${turn}: Juega tus cartas boca abajo.`;
      hint = 'Arrastra cartas a las zonas o investiga pistas.';
    }
  } else if (phase === PHASES.RESOLUTION) {
    const delta = lastResolution?.scaleDelta || 0;
    if (delta > 0) {
      message = `¡La Víctima domina el asalto (+${delta})!`;
    } else if (delta < 0) {
      message = `¡El Acusado inclina la balanza (${delta})!`;
    } else {
      message = 'Fuerzas igualadas en el estrado.';
    }
    hint = 'Revisa las zonas y pulsa "Siguiente Turno".';
  } else if (phase === PHASES.GAME_OVER) {
    message = '¡El jurado ha dictado sentencia!';
    hint = 'El caso ha quedado cerrado.';
  }

  return (
    <div className="bg-gradient-to-r from-[#241410] via-[#171b28] to-[#121622] border border-amber-500/35 rounded-xl p-3.5 shadow-md flex flex-col gap-2 shrink-0">
      <div className="flex items-center gap-3">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center">
          <Gavel className="w-5 h-5 text-amber-300" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-serif-court font-bold text-amber-400 uppercase tracking-wider">
            Magistrado Thorne · {ROLE_LABELS[myRole]}
          </div>
          <p className="text-sm text-stone-100 font-semibold leading-snug truncate mt-0.5">{message}</p>
          <p className="text-xs text-amber-200/75 leading-snug truncate">{hint}</p>
        </div>
      </div>

      {activeEvent && (
        <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 flex items-center gap-2 text-xs text-amber-100">
          <Zap className="w-4 h-4 text-amber-300 shrink-0" />
          <div className="min-w-0">
            <strong className="text-amber-300">{activeEvent.title}:</strong>{' '}
            <span>{activeEvent.description}</span>
          </div>
        </div>
      )}
    </div>
  );
}
