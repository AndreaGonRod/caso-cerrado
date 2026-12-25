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
                Puedes investigar <strong>1 pista Cluedo</strong> por turno (botón <em>Pistas</em>) para descubrir secretos que fortalecen a tu bando, y luego elegir <strong>tu alegato u objeción</strong> en la parte inferior.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3.5 rounded-xl bg-black/30 border border-stone-800">
            <Scale className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-emerald-200 mb-0.5">3. Veredicto del Jurado</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Quien presente el argumento más sólido inclina la balanza hacia <strong>Culpable (+5)</strong> o <strong>Inocente (-5)</strong>. Gana quien alcance su extremo o domine al final del Turno 6.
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
