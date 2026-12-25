import React from 'react';
import { Ban, Lock, Sparkles } from 'lucide-react';
import { ZONE_LABELS } from '../../../shared/constants.js';
import { CardArtwork } from './CardArtwork.jsx';

const BORDER_THEMES = {
  evidencia: 'border-amber-500/75 from-[#2e2318] to-[#151210] hover:border-amber-300',
  testigo: 'border-emerald-500/75 from-[#142b23] to-[#0e1714] hover:border-emerald-300',
  ley: 'border-sky-500/75 from-[#15253d] to-[#0d1420] hover:border-sky-300',
  objecion: 'border-rose-500/80 from-[#38131d] to-[#190b10] hover:border-rose-300'
};

export function CardItem({
  card,
  selected = false,
  compact = false,
  disabled = false,
  draggable = false,
  revealAnimation = false,
  onDragStart,
  onDragEnd,
  onMouseEnter,
  onMouseLeave,
  onClick
}) {
  if (card.hidden) {
    return (
      <div
        className={`${
          compact ? 'w-36 h-48' : 'w-44 h-60'
        } rounded-xl border-2 border-amber-500/60 bg-gradient-to-br from-[#3d1910] via-[#1f120e] to-[#0f172a] flex flex-col items-center justify-center p-3 shadow-xl select-none relative overflow-hidden`}
      >
        <div className="absolute inset-2 rounded-lg border border-amber-400/25 pointer-events-none" />
        <div className="w-12 h-12 rounded-full border border-amber-400/60 bg-amber-500/15 flex items-center justify-center mb-2">
          <Lock className="w-6 h-6 text-amber-300" />
        </div>
        <span className="font-serif-court text-xs tracking-widest uppercase text-amber-200/90 text-center leading-snug">
          Argumento
          <br />
          Reservado
        </span>
      </div>
    );
  }

  const theme = BORDER_THEMES[card.tipo] || BORDER_THEMES.evidencia;
  const zoneText = card.zonaTarget === 'any' ? 'Cualquier Zona' : ZONE_LABELS[card.zonaTarget];
  const displayPower = card.effectivePower ?? card.poder;
  const isBoosted = card.effectivePower !== undefined && card.effectivePower > card.poder;

  return (
    <button
      type="button"
      title={card.descripcionEfecto}
      draggable={draggable && !disabled}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      disabled={disabled && !onClick}
      className={`group relative text-left rounded-xl border-2 transition-all duration-200 flex flex-col justify-between select-none overflow-hidden bg-gradient-to-b ${theme} ${
        compact
          ? 'w-40 h-52 p-2.5 hover:scale-105 hover:z-30'
          : 'w-44 h-60 p-3 hover:-translate-y-3 hover:scale-105 hover:z-30'
      } ${revealAnimation ? 'animate-card-reveal' : ''} ${
        card.cancelled
          ? 'opacity-65 border-rose-500 grayscale-[45%]'
          : selected
            ? 'ring-2 ring-amber-300 border-amber-300 shadow-2xl shadow-amber-500/35 -translate-y-2'
            : disabled
              ? 'opacity-50 cursor-not-allowed grayscale-[25%]'
              : 'shadow-xl cursor-grab active:cursor-grabbing'
      }`}
    >
      {card.cancelled && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/75 rounded-xl pointer-events-none px-2 text-center">
          <Ban className="w-9 h-9 text-rose-500 mb-1" />
          <span className="px-2.5 py-0.5 rounded bg-rose-600 text-white font-mono-code text-xs font-bold uppercase -rotate-6">
            Anulada
          </span>
          {card.cancelledBy && (
            <span className="mt-1.5 text-xs text-rose-200 font-medium leading-tight line-clamp-2">
              por {card.cancelledBy}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-1 z-10">
        <span
          title="Coste de Influencia"
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 text-stone-950 font-mono-code text-sm font-black shadow border border-amber-100"
        >
          {card.coste}
        </span>

        {card.effectKey && <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />}

        <span
          title="Impacto en el Jurado"
          className={`inline-flex items-center justify-center min-w-7 h-7 px-1.5 rounded-md font-mono-code text-sm font-black border shadow ${
            isBoosted
              ? 'bg-emerald-500 text-stone-950 border-emerald-200'
              : 'bg-stone-900/90 text-white border-stone-500'
          }`}
        >
          {displayPower}
        </span>
      </div>

      <div
        className={`my-1.5 rounded-lg bg-black/40 border border-white/10 overflow-hidden flex items-center justify-center shrink-0 ${
          compact ? 'h-14' : 'h-16'
        }`}
      >
        <CardArtwork tipo={card.tipo} />
      </div>

      <div className="flex-1 flex flex-col justify-center px-0.5 overflow-hidden">
        <h4 className="font-serif-court font-bold text-amber-50 leading-tight text-xs sm:text-sm text-center">
          {card.nombre}
        </h4>
        <p className="mt-1 text-xs text-stone-300/95 leading-snug text-center line-clamp-3">
          {card.descripcionEfecto}
        </p>
      </div>

      <div className="pt-1 mt-1 border-t border-white/10 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300/95 truncate block">
          {zoneText}
        </span>
      </div>
    </button>
  );
}
