import React, { useState } from 'react';
import { Fingerprint, Users, BookOpen, Trophy, Swords } from 'lucide-react';
import { PHASES, ROLES, ZONE_LABELS } from '../../../shared/constants.js';
import { CardItem } from './CardItem.jsx';

const ZONE_ICONS = {
  physical: Fingerprint,
  witnesses: Users,
  procedure: BookOpen
};

export function TrialZone({
  zoneKey,
  zoneData,
  myRole,
  phase,
  canPlaceSelected,
  hasSelectedCard,
  confirmed,
  onPlaceHere,
  onDropCard,
  onRecallCard,
  onInspectCard
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const rivalRole = myRole === ROLES.PROSECUTION ? ROLES.DEFENSE : ROLES.PROSECUTION;
  const Icon = ZONE_ICONS[zoneKey] || Fingerprint;
  const isResolution = phase === PHASES.RESOLUTION || phase === PHASES.GAME_OVER;

  const myCards = zoneData[myRole] || [];
  const rivalCards = zoneData[rivalRole] || [];

  const myPower =
    myRole === ROLES.PROSECUTION ? zoneData.prosecutionPower : zoneData.defensePower;
  const rivalPower =
    rivalRole === ROLES.PROSECUTION ? zoneData.prosecutionPower : zoneData.defensePower;

  const handleDragOver = (e) => {
    if (phase !== PHASES.DISPUTE || confirmed) return;
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (phase !== PHASES.DISPUTE || confirmed) return;
    const instanceId = e.dataTransfer.getData('text/plain');
    if (instanceId && onDropCard) onDropCard(instanceId, zoneKey);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={() => {
        if (canPlaceSelected && !confirmed) onPlaceHere(zoneKey);
      }}
      className={`relative rounded-xl border-2 p-2 flex flex-col justify-between transition-all h-full min-h-[200px] overflow-hidden ${
        isDragOver && canPlaceSelected
          ? 'border-amber-300 bg-amber-500/20 ring-2 ring-amber-300/70 scale-[1.01]'
          : canPlaceSelected && !confirmed
            ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-400/40 cursor-pointer'
            : hasSelectedCard && !confirmed
              ? 'border-stone-800 bg-[#0d121c]/60 opacity-50'
              : isResolution && zoneData.winner === myRole
                ? 'border-emerald-500/60 bg-gradient-to-b from-emerald-950/30 to-[#0d131f]'
                : 'border-amber-500/25 bg-gradient-to-b from-[#131b2b]/95 to-[#0b1019]/95'
      }`}
    >
      <Icon className="w-24 h-24 text-amber-500/[0.05] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="flex items-center justify-between bg-gradient-to-r from-[#2c1a0e]/85 via-[#3d2614]/65 to-[#2c1a0e]/85 border border-amber-500/35 rounded-lg px-2 py-1 z-10 shadow">
        <div className="flex items-center gap-1.5">
          <Icon className="w-3.5 h-3.5 text-amber-300" />
          <h3 className="font-serif-court text-[11px] font-bold text-amber-100 tracking-wide uppercase">
            {ZONE_LABELS[zoneKey]}
          </h3>
        </div>

        {isResolution && zoneData.winner && (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
              zoneData.winner === 'tie'
                ? 'bg-stone-700 text-stone-200'
                : zoneData.winner === myRole
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {zoneData.winner !== 'tie' && <Trophy className="w-3 h-3" />}
            {zoneData.winner === 'tie'
              ? 'Empate'
              : zoneData.winner === myRole
                ? 'Ganada'
                : 'Perdida'}
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between gap-1.5 py-1.5 z-10">
        <div className="flex-1 rounded-lg bg-black/30 border border-white/5 p-1.5 flex flex-wrap gap-1.5 items-center justify-center relative">
          {isResolution && (
            <span className="absolute top-1 right-1.5 inline-flex items-center gap-0.5 font-mono-code text-xs font-black text-rose-300 bg-black/60 px-1.5 py-0.5 rounded">
              <Swords className="w-3 h-3" /> {rivalPower}
            </span>
          )}
          {rivalCards.map((card) => (
            <CardItem
              key={card.instanceId}
              card={card}
              compact
              revealAnimation={isResolution}
              onMouseEnter={() => !card.hidden && onInspectCard?.(card)}
              onMouseLeave={() => onInspectCard?.(null)}
            />
          ))}
        </div>

        <div className="flex-1 rounded-lg bg-black/35 border border-white/5 p-1.5 flex flex-wrap gap-1.5 items-center justify-center relative">
          {isResolution && (
            <span className="absolute top-1 right-1.5 inline-flex items-center gap-0.5 font-mono-code text-xs font-black text-amber-300 bg-black/60 px-1.5 py-0.5 rounded">
              <Swords className="w-3 h-3" /> {myPower}
            </span>
          )}
          {myCards.map((card) => (
            <CardItem
              key={card.instanceId}
              card={card}
              compact
              revealAnimation={isResolution}
              onMouseEnter={() => onInspectCard?.(card)}
              onMouseLeave={() => onInspectCard?.(null)}
              onClick={
                phase === PHASES.DISPUTE && !confirmed
                  ? (e) => {
                      e.stopPropagation();
                      onRecallCard(card.instanceId, zoneKey);
                    }
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
