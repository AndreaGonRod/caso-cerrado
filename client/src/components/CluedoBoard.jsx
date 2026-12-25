import React from 'react';
import { Search, Eye, Fingerprint, Users, BookOpen, Coins } from 'lucide-react';
import { PHASES, ROLES, ROLE_LABELS, ZONE_LABELS } from '../../../shared/constants.js';

const CLUE_ICONS = {
  physical: Fingerprint,
  witnesses: Users,
  procedure: BookOpen
};

export function CluedoBoard({ caseFile, phase, myRole, credibility, confirmed, onInvestigate }) {
  if (!caseFile) return null;

  const canInvestigateRole =
    myRole === ROLES.PROSECUTION || myRole === ROLES.DEFENSE || myRole === ROLES.JUDGE;
  const isFreeForJudge = myRole === ROLES.JUDGE;
  const canActNow =
    phase === PHASES.DISPUTE &&
    canInvestigateRole &&
    (isFreeForJudge || (!confirmed && credibility >= 1));

  return (
    <section className="bg-[#111520]/95 border border-amber-500/30 rounded-xl p-3.5 shadow-lg flex flex-col gap-3 min-h-0 flex-1">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-800 shrink-0">
        <span className="font-serif-court text-sm font-bold text-amber-200 truncate">
          🔎 {caseFile.title}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs px-1 shrink-0">
        <span className="text-rose-300 font-semibold truncate">⚔️ {caseFile.victim}</span>
        <span className="text-stone-500 mx-1">vs</span>
        <span className="text-sky-300 font-semibold truncate">🛡️ {caseFile.accused}</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 court-scrollbar">
        {(caseFile.clues || []).map((clue) => {
          const Icon = CLUE_ICONS[clue.zone] || Fingerprint;
          return (
            <div
              key={clue.id}
              title={clue.revealed ? clue.secretTruth : clue.surfaceHint}
              className={`rounded-xl border p-3 transition flex items-center gap-3 ${
                clue.revealed
                  ? 'bg-emerald-950/30 border-emerald-500/50'
                  : 'bg-black/35 border-stone-700/70 hover:border-amber-500/40'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                  clue.revealed
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-stone-100 leading-snug">{clue.title}</div>
                {clue.revealed ? (
                  <div className="text-xs text-emerald-300 font-semibold leading-snug mt-1">
                    {clue.secretTruth} (+{clue.bonusPower} {ROLE_LABELS[clue.favoredRole]})
                  </div>
                ) : (
                  <div className="text-xs text-stone-400 leading-snug mt-1">{clue.surfaceHint}</div>
                )}
              </div>

              {clue.revealed ? (
                <Eye className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <button
                  type="button"
                  disabled={!canActNow}
                  onClick={() => onInvestigate(clue.id)}
                  title={isFreeForJudge ? 'Ordenar peritaje gratis' : 'Investigar pista (-1 Credibilidad)'}
                  className="px-2.5 py-2 rounded-lg bg-amber-600/25 hover:bg-amber-500/40 disabled:opacity-35 border border-amber-500/50 text-amber-200 text-xs font-bold flex items-center gap-1 shrink-0 transition cursor-pointer disabled:cursor-not-allowed"
                >
                  <Search className="w-3.5 h-3.5" />
                  {!isFreeForJudge && (
                    <span className="inline-flex items-center gap-0.5 font-mono-code">
                      1<Coins className="w-3.5 h-3.5 text-amber-300" />
                    </span>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
