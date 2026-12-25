import React from 'react';
import { Gavel, Users, Bot, User } from 'lucide-react';
import { PHASES, ROLES, ROLE_LABELS, ZONES, ZONE_LABELS } from '../../../shared/constants.js';

export function JudgeJuryPanel({
  myRole,
  phase,
  seats,
  juryVote,
  judgeUsedTieBreak,
  zones,
  onCastJuryVote,
  onBreakTie
}) {
  const tiedZones = ZONES.filter((zk) => zones[zk]?.winner === 'tie');
  const isResolution = phase === PHASES.RESOLUTION;

  return (
    <div className="bg-[#121622]/95 border border-stone-700/80 rounded-xl p-3 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-stone-200">Mesa del Tribunal (4 Roles):</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[ROLES.PROSECUTION, ROLES.DEFENSE, ROLES.JURY, ROLES.JUDGE].map((r) => {
            const seatType = seats?.[r] || 'empty';
            return (
              <span
                key={r}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-medium ${
                  r === myRole
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-black/30 border-stone-700 text-stone-300'
                }`}
              >
                {seatType === 'bot' ? (
                  <Bot className="w-3 h-3 text-sky-400" />
                ) : (
                  <User className="w-3 h-3 text-emerald-400" />
                )}
                <span>{ROLE_LABELS[r]}</span>
              </span>
            );
          })}
        </div>
      </div>

      {myRole === ROLES.JURY && (
        <div className="p-3 rounded-lg bg-amber-950/25 border border-amber-500/35 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wide">
              Deliberación del Jurado
            </h4>
            <p className="text-[11px] text-stone-300">
              {isResolution
                ? juryVote === null
                  ? 'Evalúa las pruebas reveladas y emite tu voto de este turno:'
                  : `Voto emitido este turno (${juryVote > 0 ? '+1 Víctima' : juryVote < 0 ? '-1 Acusado' : '0 Neutral'}).`
                : 'Observa las jugadas y pistas investigadas. Votarás al revelarse las cartas.'}
            </p>
          </div>

          {isResolution && juryVote === null && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onCastJuryVote(-1)}
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
              >
                Inocente (-1)
              </button>
              <button
                onClick={() => onCastJuryVote(0)}
                className="px-3 py-1.5 rounded-lg bg-stone-700 hover:bg-stone-600 text-stone-100 text-xs font-semibold cursor-pointer"
              >
                Neutral (0)
              </button>
              <button
                onClick={() => onCastJuryVote(1)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
              >
                Culpable (+1)
              </button>
            </div>
          )}
        </div>
      )}

      {myRole === ROLES.JUDGE && (
        <div className="p-3 rounded-lg bg-sky-950/25 border border-sky-500/35 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Gavel className="w-4 h-4 text-amber-300 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wide">
                Estrado del Juez
              </h4>
              <p className="text-[11px] text-stone-300">
                {isResolution
                  ? tiedZones.length > 0 && !judgeUsedTieBreak
                    ? 'Hay zonas empatadas. Puedes desempatar una zona o avanzar al siguiente turno.'
                    : 'Revisa el veredicto del turno y pulsa "Siguiente Turno" cuando estés listo.'
                  : 'Puedes ordenar un peritaje gratis en el Tablón Cluedo mientras las partes juegan.'}
              </p>
            </div>
          </div>

          {isResolution && tiedZones.length > 0 && !judgeUsedTieBreak && (
            <div className="flex flex-wrap items-center gap-2">
              {tiedZones.map((zk) => (
                <div key={zk} className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-stone-700">
                  <span className="text-[10px] text-stone-300 px-1.5">{ZONE_LABELS[zk]}:</span>
                  <button
                    onClick={() => onBreakTie(zk, ROLES.PROSECUTION)}
                    className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-semibold cursor-pointer"
                  >
                    +1 Víctima
                  </button>
                  <button
                    onClick={() => onBreakTie(zk, ROLES.DEFENSE)}
                    className="px-2 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-semibold cursor-pointer"
                  >
                    -1 Acusado
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
