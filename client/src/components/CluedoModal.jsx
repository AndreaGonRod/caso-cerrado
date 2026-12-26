import React from 'react';
import { Search, Sparkles, CheckCircle2 } from 'lucide-react';
import { ROLE_LABELS } from '../../../shared/constants.js';

export function CluedoModal({ clue, investigatorRole, onClose }) {
  if (!clue) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-gradient-to-b from-[#1f1512] to-[#111622] border-2 border-amber-400/60 rounded-2xl shadow-2xl overflow-hidden animate-card-reveal">
        <div className="px-6 py-4 bg-gradient-to-r from-[#2e1710] via-[#1c1820] to-[#11192b] border-b border-amber-500/30 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/60 flex items-center justify-center shrink-0">
            <Search className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <span className="text-xs font-mono-code uppercase tracking-widest text-amber-300">
              Hallazgo incorporado al expediente
            </span>
            <h3 className="font-serif-court text-lg font-bold text-amber-50">
              {clue.title}
            </h3>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-4 rounded-xl bg-black/40 border border-amber-500/25">
            <div className="text-xs uppercase tracking-wider text-stone-400 mb-1">
              Investigado por {ROLE_LABELS[investigatorRole]}:
            </div>
            <p className="text-base text-stone-100 font-medium leading-relaxed italic">
              «{clue.secret}»
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-2.5 text-emerald-200 text-sm font-semibold">
            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              El jurado la tendrá en cuenta cuando vuelva al estrado un testimonio relacionado con este hallazgo.
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-base flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Continuar Juicio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
