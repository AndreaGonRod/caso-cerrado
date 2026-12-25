import React from 'react';
import { Search, Eye, FileSearch } from 'lucide-react';
import { PHASES, ROLES, ROLE_LABELS } from '../../../shared/constants.js';

export function CluedoBoard({ caseFile, phase, myRole, investigatedThisTurn, confirmed, onInvestigate }) {
  if (!caseFile) return null;

  const canInvestigateRole =
    myRole === ROLES.PROSECUTION || myRole === ROLES.DEFENSE || myRole === ROLES.JUDGE;
  const isFreeForJudge = myRole === ROLES.JUDGE;
  const canActNow =
    phase === PHASES.DISPUTE &&
    canInvestigateRole &&
    (isFreeForJudge || (!confirmed && !investigatedThisTurn));

  return (
    <section className="flex flex-col gap-3">
      <div className="pb-2 border-b border-stone-800">
        <div className="flex items-center gap-2 text-amber-200">
          <FileSearch className="w-5 h-5 text-amber-400 shrink-0" />
          <h3 className="font-serif-court text-base font-bold">{caseFile.title}</h3>
        </div>
        <p className="mt-1 text-xs text-stone-300">{caseFile.summary}</p>
        <div className="mt-2 flex items-center gap-4 text-xs">
          <span className="text-rose-300 font-semibold">⚖️ Víctima: {caseFile.victim}</span>
          <span className="text-sky-300 font-semibold">🛡️ Acusado: {caseFile.accused}</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {(caseFile.clues || []).map((clue) => (
          <div
            key={clue.id}
            className={`rounded-xl border p-3 transition flex items-center justify-between gap-3 ${
              clue.revealed
                ? 'bg-emerald-950/30 border-emerald-500/50'
                : 'bg-black/35 border-stone-700/70'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-stone-100">{clue.title}</div>
              {clue.revealed ? (
                <div className="text-xs text-emerald-300 font-medium mt-1">
                  «{clue.secret}» — Favorece a <strong>{ROLE_LABELS[clue.favoredRole]}</strong> (+1)
                </div>
              ) : (
                <div className="text-xs text-stone-400 mt-0.5">{clue.hint}</div>
              )}
            </div>

            {clue.revealed ? (
              <Eye className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <button
                type="button"
                disabled={!canActNow}
                onClick={() => onInvestigate(clue.id)}
                className="px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 disabled:opacity-35 border border-amber-400/50 text-amber-200 text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer disabled:cursor-not-allowed"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Investigar</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
