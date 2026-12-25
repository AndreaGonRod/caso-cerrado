import React from 'react';
import { Award, RotateCcw, LogOut } from 'lucide-react';
import { ROLE_LABELS } from '../../../shared/constants.js';

export function GameOverModal({ winner, winReason, juryScale, myRole, onRematch, onLeave }) {
  const isDraw = winner === 'draw';
  const iWon = winner === myRole;

  let title = 'Empate Técnico';
  let accent = 'text-amber-300';
  if (!isDraw) {
    title = `Victoria de la ${ROLE_LABELS[winner]}`;
    accent = iWon ? 'text-emerald-400' : 'text-rose-400';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-[#131824] border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 text-center bg-gradient-to-b from-[#261410] to-[#131824] border-b border-stone-800 relative overflow-hidden">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500/15 border border-amber-400/40 mb-3">
            <Award className="w-7 h-7 text-amber-400" />
          </div>
          <div className="mb-2">
            <span
              className={`inline-block px-3 py-1 rounded border-2 font-mono-code text-xs font-black tracking-[0.2em] uppercase -rotate-3 ${
                isDraw
                  ? 'border-amber-400/70 text-amber-300 bg-amber-500/10'
                  : winner === 'prosecution'
                    ? 'border-rose-500 text-rose-400 bg-rose-500/10'
                    : 'border-sky-400 text-sky-300 bg-sky-500/10'
              }`}
            >
              {isDraw ? 'CASO CERRADO · EMPATE' : winner === 'prosecution' ? 'CULPABLE' : 'INOCENTE'}
            </span>
          </div>
          <h2 className={`font-serif-court text-2xl font-bold ${accent}`}>{title}</h2>
          <p className="mt-2 text-sm text-stone-300">{winReason}</p>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-black/35 border border-stone-800 text-sm">
            <span className="text-stone-400">Marcador Final del Jurado</span>
            <span className="font-mono-code font-bold text-lg text-amber-300">
              {juryScale > 0 ? `+${juryScale}` : juryScale}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onRematch}
              className="py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Revancha</span>
            </button>

            <button
              onClick={onLeave}
              className="py-2.5 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Salir al Lobby</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
