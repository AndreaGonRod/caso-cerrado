import React from 'react';
import { Ban, Lock } from 'lucide-react';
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
  onClick
}) {
  if (card.hidden) {
    return (
      <div
        className={`${
          compact ? 'w-28 h-36' : 'w-36 h-48'
        } rounded-2xl border-2 border-amber-500/50 bg-gradient-to-br from-[#3d1910] to-[#0f172a] flex flex-col items-center justify-center p-2 shadow-lg select-none`}
      >
        <Lock className="w-7 h-7 text-amber-300/80 mb-1" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200/80">
          Oculta
        </span>
      </div>
    );
  }

  const theme = BORDER_THEMES[card.tipo] || BORDER_THEMES.evidencia;
  const displayPower = card.effectivePower ?? card.poder;
  const isBoosted = card.effectivePower !== undefined && card.effectivePower > card.poder;

  return (
    <button
      type="button"
      title={card.descripcionEfecto}
      draggable={draggable && !disabled}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      disabled={disabled && !onClick}
      className={`group relative rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between select-none overflow-hidden bg-gradient-to-b ${theme} ${
        compact
          ? 'w-28 h-36 p-2'
          : 'w-36 h-48 p-2.5 hover:-translate-y-2 hover:scale-105'
      } ${revealAnimation ? 'animate-card-reveal' : ''} ${
        card.cancelled
          ? 'opacity-55 border-rose-500 grayscale-[50%]'
          : selected
            ? 'ring-3 ring-amber-300 border-amber-300 shadow-2xl shadow-amber-500/40 -translate-y-2'
            : disabled
              ? 'opacity-40 cursor-not-allowed grayscale-[30%]'
              : 'shadow-xl cursor-grab active:cursor-grabbing'
      }`}
    >
      {card.cancelled && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 rounded-2xl pointer-events-none">
          <Ban className="w-8 h-8 text-rose-500" />
          <span className="mt-1 px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold uppercase">
            Anulada
          </span>
        </div>
      )}

      <div className="flex items-center justify-between w-full z-10">
        <span
          title="Coste"
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-400 text-stone-950 font-mono-code text-sm font-black shadow"
        >
          {card.coste}
        </span>

        <span
          title="Fuerza"
          className={`inline-flex items-center justify-center min-w-7 h-7 px-1.5 rounded-lg font-mono-code text-sm font-black border ${
            isBoosted
              ? 'bg-emerald-400 text-stone-950 border-emerald-200'
              : 'bg-stone-900 text-white border-stone-500'
          }`}
        >
          {displayPower}
        </span>
      </div>

      <div className="flex-1 my-1 rounded-xl bg-black/35 overflow-hidden flex items-center justify-center">
        <CardArtwork tipo={card.tipo} />
      </div>

      <div className="text-center px-0.5">
        <h4 className="font-serif-court font-bold text-amber-50 leading-tight text-xs line-clamp-2">
          {card.nombre}
        </h4>
      </div>
    </button>
  );
}
