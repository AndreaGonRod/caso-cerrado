import React, { useState } from 'react';
import { Fingerprint, Users, BookOpen, Trophy } from 'lucide-react';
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
  clueBonus,
  canPlaceSelected,
  hasSelectedCard,
  confirmed,
  onPlaceHere,
  onDropCard,
  onRecallCard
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
      className={`relative rounded-2xl border-2 p-3 flex flex-col justify-between transition-all h-full min-h-[220px] overflow-hidden ${
        isDragOver && canPlaceSelected
          ? 'border-amber-300 bg-amber-500/20 ring-2 ring-amber-300/70'
          : canPlaceSelected && !confirmed
            ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-400/50 cursor-pointer'
            : hasSelectedCard && !confirmed
              ? 'border-stone-800 bg-[#0d121c]/50 opacity-45'
              : isResolution && zoneData.winner === myRole
                ? 'border-emerald-500/65 bg-emerald-950/20'
                : 'border-amber-500/25 bg-[#111726]/90'
      }`}
    >
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-amber-400" />
          <h3 className="font-serif-court text-sm font-bold text-amber-100 uppercase tracking-wide">
            {ZONE_LABELS[zoneKey]}
          </h3>
        </div>

        {isResolution && (
          <div className="flex items-center gap-2 font-mono-code text-xs font-black">
            <span className="text-emerald-300">Tú {myPower}</span>
            <span className="text-stone-500">-</span>
            <span className="text-rose-300">{rivalPower} Rival</span>
            {zoneData.winner === myRole && <Trophy className="w-4 h-4 text-emerald-400" />}
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between gap-2 py-2">
        <div className="flex-1 rounded-xl bg-black/25 p-2 flex flex-col items-center justify-center relative">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300/70 mb-1">
            Rival {clueBonus?.rival > 0 ? `(🔎 +${clueBonus.rival} pista)` : ''}
          </span>
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {rivalCards.map((card) => (
              <CardItem
                key={card.instanceId}
                card={card}
                compact
                revealAnimation={isResolution}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 rounded-xl bg-black/35 border border-white/5 p-2 flex flex-col items-center justify-center relative">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/70 mb-1">
            Tú {clueBonus?.mine > 0 ? `(🔎 +${clueBonus.mine} pista)` : ''}
          </span>
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {myCards.length === 0 && canPlaceSelected && !confirmed && (
              <span className="text-sm font-semibold text-amber-300 animate-pulse">
                + Colocar aquí
              </span>
            )}
            {myCards.map((card) => (
              <CardItem
                key={card.instanceId}
                card={card}
                compact
                revealAnimation={isResolution}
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
    </div>
  );
}
