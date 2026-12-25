import React, { useState } from 'react';
import { PHASES, ROLES, ROLE_LABELS } from '../../../shared/constants.js';

const RPG_DIALOGUES = [
  {
    id: 'press',
    label: '🗣️ «¡Exijo que el testigo aclare esto!»',
    reply: 'Magistrado Thorne: «Tiene la palabra, letrado. El jurado toma nota de su insistencia.»'
  },
  {
    id: 'logic',
    label: '🧠 «Señores del jurado, usen la lógica»',
    reply: 'Portavoz del Jurado: «Escuchamos sus argumentos con máxima atención.»'
  },
  {
    id: 'calm',
    label: '⚖️ «Los hechos hablan por sí solos»',
    reply: 'Magistrado Thorne: «Mantengamos el decoro en la sala. Presenten sus alegatos.»'
  }
];

export function CourtroomStage({
  phase,
  turn,
  myRole,
  caseFile,
  confirmed,
  hasSelectedCard,
  lastResolution,
  activeEvent,
  onReaction
}) {
  const [customReply, setCustomReply] = useState(null);

  let speaker = 'Magistrado Thorne (Juez)';
  let speakerSide = 'judge';
  let line = '';
  let stepBadge = '';

  if (customReply) {
    speaker = 'Diálogo en Sala';
    line = customReply;
    stepBadge = phase === PHASES.DISPUTE ? 'Tu turno de actuar' : 'Resolución';
  } else if (phase === PHASES.DISPUTE) {
    if (confirmed) {
      speakerSide = myRole;
      speaker = ROLE_LABELS[myRole];
      line = `«Señoría, he presentado mis alegatos de la Vista ${turn}. Esperando réplica.»`;
      stepBadge = 'Esperando al rival...';
    } else if (hasSelectedCard) {
      speakerSide = 'judge';
      line = '«Adelante, letrado. Elige en qué mesa del estrado quieres presentar esa acción.»';
      stepBadge = 'Paso 2: Elige mesa (Pruebas, Testigos o Leyes)';
    } else {
      speakerSide = 'judge';
      line = `«Vista ${turn} de "${caseFile?.title}". Elige una acción abajo o investiga una pista del caso.»`;
      stepBadge = 'Paso 1: Elige acción o investiga pista';
    }
  } else if (phase === PHASES.RESOLUTION) {
    const delta = lastResolution?.scaleDelta || 0;
    speakerSide = 'judge';
    if (delta > 0) {
      line = `«¡La Defensa de la Víctima convence al jurado en este asalto! (+${delta} hacia Culpable)»`;
    } else if (delta < 0) {
      line = `«¡La Defensa del Acusado siembra la duda! (${delta} hacia Inocente)»`;
    } else {
      line = '«Empate en este asalto. Ningún bando logra mover al jurado.»';
    }
    stepBadge = 'Pulsa "Siguiente Vista" para continuar';
  } else {
    speakerSide = 'judge';
    line = '«¡Orden! El jurado ha emitido su veredicto definitivo. Caso cerrado.»';
    stepBadge = 'Fin del juicio';
  }

  const bubbleBorder =
    speakerSide === ROLES.PROSECUTION
      ? 'border-rose-500/60 bg-rose-950/25'
      : speakerSide === ROLES.DEFENSE
        ? 'border-sky-500/60 bg-sky-950/25'
        : 'border-amber-500/50 bg-[#1a1310]/90';

  return (
    <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-b from-[#29150e]/90 via-[#151926]/95 to-[#0f1420]/95 p-3 shadow-xl shrink-0">
      <div className="flex items-center justify-between gap-3">
        <div className="hidden sm:flex flex-col items-center w-24 shrink-0">
          <div
            className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center text-2xl shadow-lg ${
              myRole === ROLES.PROSECUTION
                ? 'bg-rose-900/60 border-rose-400 ring-2 ring-rose-400/40'
                : 'bg-rose-950/50 border-rose-600/50'
            }`}
          >
            ⚖️
          </div>
          <span className="mt-1 text-[10px] font-bold text-rose-300 text-center leading-tight">
            Víctima
          </span>
        </div>

        <div className={`flex-1 rounded-xl border-2 px-3.5 py-2.5 ${bubbleBorder}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span className="font-serif-court text-xs font-bold text-amber-300 uppercase tracking-wide">
              🔨 {speaker}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[11px] font-semibold">
              {stepBadge}
            </span>
          </div>

          <p className="text-sm text-stone-100 font-medium leading-snug">{line}</p>

          {activeEvent && (
            <div className="mt-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/40 text-xs text-amber-200">
              ⚡ <strong>{activeEvent.title}:</strong> {activeEvent.description}
            </div>
          )}
        </div>

        <div className="hidden sm:flex flex-col items-center w-24 shrink-0">
          <div
            className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center text-2xl shadow-lg ${
              myRole === ROLES.DEFENSE
                ? 'bg-sky-900/60 border-sky-400 ring-2 ring-sky-400/40'
                : 'bg-sky-950/50 border-sky-600/50'
            }`}
          >
            🛡️
          </div>
          <span className="mt-1 text-[10px] font-bold text-sky-300 text-center leading-tight">
            Acusado
          </span>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {RPG_DIALOGUES.map((dlg) => (
            <button
              key={dlg.id}
              type="button"
              onClick={() => {
                setCustomReply(dlg.reply);
                setTimeout(() => setCustomReply(null), 4000);
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/25 border border-amber-500/30 text-amber-100 text-[11px] font-medium transition cursor-pointer"
            >
              {dlg.label}
            </button>
          ))}
        </div>

        {onReaction && (
          <div className="flex flex-wrap items-center gap-1.5">
            {['¡OBJECIÓN!', '¡PROTESTO!'].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => onReaction(label)}
                className="px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-700 border border-rose-500/40 text-rose-100 text-[11px] font-bold tracking-wide transition cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
