import React, { useEffect, useRef } from 'react';
import { ScrollText } from 'lucide-react';

const LOG_STYLES = {
  info: 'border-stone-700 text-stone-300 bg-stone-900/50',
  action: 'border-amber-500/30 text-amber-100/90 bg-amber-950/20',
  resolution: 'border-sky-500/30 text-sky-100 bg-sky-950/25',
  victory: 'border-emerald-500/50 text-emerald-200 bg-emerald-950/40 font-semibold'
};

export function AuditLog({ logs }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs.length]);

  return (
    <aside className="bg-[#121621]/95 border border-stone-700/70 rounded-xl flex flex-col flex-1 min-h-0">
      <div className="px-4 py-3 border-b border-stone-800 flex items-center gap-2">
        <ScrollText className="w-4 h-4 text-amber-400" />
        <h3 className="font-serif-court text-sm font-bold text-amber-100 tracking-wide">
          Registro de Auditoría
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 court-scrollbar">
        {logs.length === 0 ? (
          <p className="text-xs text-stone-500 italic text-center py-6">
            Esperando actuaciones del tribunal...
          </p>
        ) : (
          logs.map((entry) => (
            <div
              key={entry.id}
              className={`p-2.5 rounded-lg border text-xs leading-relaxed ${
                LOG_STYLES[entry.type] || LOG_STYLES.info
              }`}
            >
              <span className="font-mono-code text-[10px] text-amber-400/80 mr-1.5">
                [T{entry.turn}]
              </span>
              <span>{entry.text}</span>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </aside>
  );
}
