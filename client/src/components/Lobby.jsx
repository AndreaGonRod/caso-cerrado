import React, { useState } from 'react';
import {
  Scale,
  Users,
  PlusCircle,
  LogIn,
  Wrench,
  Wifi,
  WifiOff,
  HelpCircle,
  Bot,
  FilePlus2,
  Shuffle
} from 'lucide-react';
import { ALL_ROLES, ROLE_DESCRIPTIONS, ROLE_LABELS, ROLES } from '../../../shared/constants.js';
import { createCustomCase, PRESET_CASES } from '../../../shared/cases.js';
import { RulesModal } from './RulesModal.jsx';

export function Lobby({ connected, error, onCreateRoom, onJoinRoom, onStartSandbox }) {
  const [joinCode, setJoinCode] = useState('');
  const [selectedRole, setSelectedRole] = useState(ROLES.PROSECUTION);
  const [selectedCaseId, setSelectedCaseId] = useState(PRESET_CASES[0].id);
  const [isCustomCase, setIsCustomCase] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customVictim, setCustomVictim] = useState('');
  const [customAccused, setCustomAccused] = useState('');
  const [customSummary, setCustomSummary] = useState('');
  const [customProsecutionClue, setCustomProsecutionClue] = useState('');
  const [customDefenseClue, setCustomDefenseClue] = useState('');
  const [showRules, setShowRules] = useState(false);

  const buildChosenCase = () => {
    if (isCustomCase) {
      return createCustomCase({
        title: customTitle,
        victim: customVictim,
        accused: customAccused,
        summary: customSummary,
        prosecutionClue: customProsecutionClue,
        defenseClue: customDefenseClue
      });
    }
    return PRESET_CASES.find((c) => c.id === selectedCaseId) || PRESET_CASES[0];
  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    onJoinRoom(joinCode, selectedRole);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-10 courtroom-bg">
      <div className="courtroom-panel w-full max-w-6xl bg-[#131722]/95 border border-amber-500/30 rounded-3xl shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-md">
        <div className="courtroom-hero bg-gradient-to-r from-[#2b140e] via-[#1c1411] to-[#0f172a] px-8 py-8 border-b border-amber-500/20 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500/10 border border-amber-400/40 mb-4">
            <Scale className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-amber-100 uppercase">
            Caso Cerrado
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Juicio narrativo para hasta 4 jugadores o con bots: Acusación, Defensa, Jurado y Juez. Investiga el expediente, cruza testimonios y decide el veredicto.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm border border-stone-700 bg-black/35">
              {connected ? (
                <>
                  <Wifi className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Servidor conectado</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-300">Conectando...</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowRules(true)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 transition cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>¿Cómo se juega?</span>
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-sm text-center">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="courtroom-lobby-card p-5 sm:p-6 rounded-2xl bg-[#181d2a] border border-stone-700/70 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-court text-base sm:text-lg font-bold text-amber-200 flex items-center gap-2">
                  <FilePlus2 className="w-5 h-5 text-amber-400" />
                  <span>1. Propón un Caso</span>
                </h2>
                <div className="flex items-center gap-3">
                  {!isCustomCase && (
                    <button
                      type="button"
                      onClick={() => {
                        const others = PRESET_CASES.filter((c) => c.id !== selectedCaseId);
                        const pick = others[Math.floor(Math.random() * others.length)];
                        if (pick) setSelectedCaseId(pick.id);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline cursor-pointer font-medium"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      Aleatorio
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsCustomCase((v) => !v)}
                    className="text-xs sm:text-sm text-sky-300 hover:underline cursor-pointer font-medium"
                  >
                    {isCustomCase ? 'Usar caso predefinido' : '+ Escribir caso propio'}
                  </button>
                </div>
              </div>

              {isCustomCase ? (
                <div className="space-y-3 text-sm">
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Título del caso (ej. El Enigma del Reloj)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-stone-600 text-stone-100"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={customVictim}
                      onChange={(e) => setCustomVictim(e.target.value)}
                      placeholder="Víctima"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-stone-600 text-stone-100"
                    />
                    <input
                      type="text"
                      value={customAccused}
                      onChange={(e) => setCustomAccused(e.target.value)}
                      placeholder="Acusado"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-stone-600 text-stone-100"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={customSummary}
                    onChange={(e) => setCustomSummary(e.target.value)}
                    placeholder="¿Qué ocurrió? (ej. Desapareció el trofeo durante la gala)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-stone-600 text-stone-100 resize-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <textarea
                      rows={2}
                      maxLength={180}
                      value={customProsecutionClue}
                      onChange={(e) => setCustomProsecutionClue(e.target.value)}
                      placeholder="Prueba a favor de la acusación"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-rose-500/30 text-stone-100 resize-none placeholder:text-rose-200/50"
                    />
                    <textarea
                      rows={2}
                      maxLength={180}
                      value={customDefenseClue}
                      onChange={(e) => setCustomDefenseClue(e.target.value)}
                      placeholder="Detalle que siembra duda"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-sky-500/30 text-stone-100 resize-none placeholder:text-sky-200/50"
                    />
                  </div>
                  <p className="text-[11px] text-stone-500">Cada hallazgo se vincula a testimonios concretos; al descubrirlo, el jurado lo tendrá en cuenta cuando ese tema vuelva al estrado.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1.5 court-scrollbar">
                  {PRESET_CASES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCaseId(c.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                        selectedCaseId === c.id
                          ? 'bg-amber-500/15 border-amber-400 text-amber-100 shadow-md'
                          : 'bg-black/25 border-stone-700/70 text-stone-300 hover:border-stone-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{c.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                            c.tone === 'absurdo'
                              ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40'
                              : 'bg-stone-700/70 text-stone-200 border border-stone-600'
                          }`}
                        >
                          {c.tone === 'absurdo' ? 'Absurdo' : 'Serio'}
                        </span>
                      </div>
                      <div className="text-xs sm:text-[13px] text-stone-400 mt-1 leading-relaxed line-clamp-2">
                        {c.summary}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="courtroom-lobby-card p-5 sm:p-6 rounded-2xl bg-[#181d2a] border border-stone-700/70 space-y-4">
              <h2 className="font-serif-court text-base sm:text-lg font-bold text-amber-200">
                2. Elige tu Rol en el Tribunal
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ALL_ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRole(r)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      selectedRole === r
                        ? 'bg-sky-500/20 border-sky-400 text-white shadow-md'
                        : 'bg-black/25 border-stone-700/70 text-stone-300 hover:border-stone-500'
                    }`}
                  >
                    <div className="text-sm font-bold">{ROLE_LABELS[r]}</div>
                    <div className="text-xs text-stone-400 mt-1 leading-relaxed">
                      {ROLE_DESCRIPTIONS[r]}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onCreateRoom({ role: selectedRole, caseFile: buildChosenCase() })}
              disabled={!connected}
              className="py-3.5 px-5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-stone-950 font-bold text-base transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Crear Sala Multijugador (4 Roles)</span>
            </button>

            <form onSubmit={handleJoinSubmit} className="flex gap-3">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="Código (ej. CASE-8492)"
                maxLength={10}
                className="flex-1 px-4 py-3 rounded-xl bg-black/40 border border-stone-600 focus:border-sky-400 focus:outline-none font-mono-code text-base uppercase text-stone-100"
              />
              <button
                type="submit"
                disabled={!connected || !joinCode.trim()}
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-semibold text-base transition flex items-center gap-2 cursor-pointer"
              >
                <LogIn className="w-5 h-5" />
                <span>Unirse</span>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-800">
            <button
              onClick={() =>
                onStartSandbox({ role: selectedRole, caseFile: buildChosenCase(), withBots: true })
              }
              className="py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-800/70 to-teal-900/70 hover:from-emerald-700/80 hover:to-teal-800/80 border border-emerald-500/40 text-emerald-100 font-semibold text-base transition flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Bot className="w-5 h-5 text-emerald-300" />
              <span>Probar Solo con 3 Bots ({ROLE_LABELS[selectedRole]})</span>
            </button>

            <button
              onClick={() =>
                onStartSandbox({ role: selectedRole, caseFile: buildChosenCase(), withBots: false })
              }
              className="py-3.5 px-5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-amber-500/30 text-amber-200 font-medium text-base transition flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Wrench className="w-5 h-5 text-amber-400" />
              <span>Modo Sandbox (Controlar los 4 Roles)</span>
            </button>
          </div>
        </div>
      </div>

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
    </div>
  );
}
