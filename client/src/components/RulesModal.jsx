import React from 'react';
import { X, Coins, Layers, Scale, ShieldAlert } from 'lucide-react';

export function RulesModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-[#131824] border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-[#28140f] to-[#131824] border-b border-stone-800 flex items-center justify-between">
          <h2 className="font-serif-court text-lg font-bold text-amber-100">
            Cómo se juega a Caso Cerrado
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs sm:text-sm text-stone-300">
          <div className="flex gap-3 p-3 rounded-xl bg-black/30 border border-stone-800">
            <Layers className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-200 mb-0.5">1. Prepara tu Estrategia (Máx. 6 Vistas)</h3>
              <p className="text-stone-400 leading-relaxed">
                En cada vista dispones de <strong>4 nuevas acciones</strong> y ganas <strong>+2 de Influencia</strong> para presentar pruebas, testigos o leyes.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 rounded-xl bg-black/30 border border-stone-800">
            <Coins className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sky-200 mb-0.5">2. Investiga y Actúa en Secreto</h3>
              <p className="text-stone-400 leading-relaxed">
                El círculo dorado es el <strong>Coste en Influencia</strong>; el número de la derecha es su <strong>Impacto</strong>. Arrastra tus acciones a <em>Pruebas Físicas</em>, <em>Testigos</em> o <em>Leyes</em>, interroga pistas del tablón y pulsa <strong>Cerrar Alegato</strong>.
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 rounded-xl bg-black/30 border border-stone-800">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-rose-200 mb-0.5">3. Revelación y Objeciones</h3>
              <p className="text-stone-400 leading-relaxed">
                Al cerrar alegatos ambos bandos, se revelan las jugadas. Las <strong>Objeciones</strong> anulan argumentos rivales en su mesa. Quien gane más mesas inclina al jurado <strong>1 paso</strong> (o <strong>2</strong> si domina las 3).
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 rounded-xl bg-black/30 border border-stone-800">
            <Scale className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-emerald-200 mb-0.5">Victoria</h3>
              <p className="text-stone-400 leading-relaxed">
                Gana quien lleve la balanza a <strong>+5 (Fiscalía)</strong> o <strong>-5 (Defensa)</strong>, deje al rival sin cartas ni credibilidad, o tenga la balanza a su favor al final del <strong>Turno 6</strong>.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold text-sm transition cursor-pointer"
          >
            ¡Entendido, al estrado!
          </button>
        </div>
      </div>
    </div>
  );
}
