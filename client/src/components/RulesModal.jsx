import React from 'react';
import { X, MessageSquare, Search, Scale } from 'lucide-react';

export function RulesModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-[#131824] border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-[#28140f] to-[#131824] border-b border-stone-800 flex items-center justify-between">
          <h2 className="font-serif-court text-lg font-bold text-amber-100">
            Cómo jugar a Caso Cerrado
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm text-stone-300">
          <div className="flex gap-3 p-3.5 rounded-xl bg-black/30 border border-stone-800">
            <MessageSquare className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-200 mb-0.5">1. Escucha al Testigo</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                En cada turno sube un testigo al estrado y hace una declaración sobre el caso.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3.5 rounded-xl bg-black/30 border border-stone-800">
            <Search className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-sky-200 mb-0.5">2. Investiga Pistas y Elige tu Respuesta</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Cada testimonio señala una pista concreta. Ábrela desde el testimonio o el <em>Expediente</em>; puedes investigar <strong>1 pista por turno</strong>. Si la descubres, el jurado la tendrá en cuenta cuando valore ese tema. Después eliges tu alegato; ambos bandos lo revelan a la vez.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3.5 rounded-xl bg-black/30 border border-stone-800">
            <Scale className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-emerald-200 mb-0.5">3. Veredicto del Jurado</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                La acusación y la defensa presentan un alegato. El juez resuelve los empates y el jurado vota <strong>culpable, inocente o neutral</strong>. Cada decisión inclina la balanza; si no llega a un extremo, su posición al final del sexto turno decide el veredicto.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-sm transition cursor-pointer"
          >
            ¡Entendido!
          </button>
        </div>
      </div>
    </div>
  );
}
