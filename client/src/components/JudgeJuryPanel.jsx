import React from 'react';
import { Gavel, Users, Bot, User } from 'lucide-react';
import { PHASES, ROLES, ROLE_LABELS } from '../../../shared/constants.js';

export function JudgeJuryPanel({
  myRole,
  phase,
  seats,
  juryVote,
  judgeUsedTieBreak,
  lastResolution,
  onCastJuryVote,
  onBreakTie
}) {
  const isResolution = phase === PHASES.RESOLUTION;
  const isTie = lastResolution?.winner === 'tie';

  return (
    <div className="bg-[#121622]/95 border border-stone-700/80 rounded-xl p-3 flex flex-col gap-2.5 shrink-0">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-stone-200">Roles en Sala:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[ROLES.PROSECUTION, ROLES.DEFENSE, ROLES.JURY, ROLES.JUDGE].map((r) => {
            const seatType = seats?.[r] || 'empty';
            return (
              <span
                key={r}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-medium ${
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
          <div className="text-xs text-stone-200">
            {isResolution
              ? juryVote === null
                ? 'Has escuchado ambos alegatos. ¿Hacia dónde inclinas el veredicto?'
                : `Voto emitido (${juryVote > 0 ? '+1 Culpable' : juryVote < 0 ? '-1 Inocente' : '0 Neutral'}).`
              : 'Escucha a los testigos y espera a que ambas partes presenten su alegato.'}
          </div>

          {isResolution && juryVote === null && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onCastJuryVote(-1)}
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
              >
                Inocente (-1)
              </button>
              <button
                onClick={() => onCastJuryVote(0)}
                className="px-3 py-1.5 rounded-lg bg-stone-700 hover:bg-stone-600 text-stone-100 text-xs font-bold cursor-pointer"
              >
                Neutral (0)
              </button>
              <button
                onClick={() => onCastJuryVote(1)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Culpable (+1)
              </button>
            </div>
          )}
        </div>
      )}

      {myRole === ROLES.JUDGE && (
        <div className="p-3 rounded-lg bg-sky-950/25 border border-sky-500/35 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-stone-200">
            <Gavel className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              {isResolution
                ? isTie && !judgeUsedTieBreak
                  ? 'El asalto terminó en empate. Decide quién tiene la razón o pasa al siguiente testimonio.'
                  : 'Revisa el resultado y pulsa SIGUIENTE para llamar al próximo testigo.'
                : 'Puedes abrir "Pistas" arriba para ordenar un peritaje durante el interrogatorio.'}
            </span>
          </div>

          {isResolution && isTie && !judgeUsedTieBreak && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onBreakTie(ROLES.PROSECUTION)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Favorecer Víctima (+1)
              </button>
              <button
                onClick={() => onBreakTie(ROLES.DEFENSE)}
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
              >
                Favorecer Acusado (-1)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
