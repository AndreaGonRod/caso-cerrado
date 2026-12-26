import React, { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Check,
  LogOut,
  Scale,
  ArrowRight,
  Clock,
  Volume2,
  VolumeX,
  ArrowLeftRight,
  HelpCircle,
  Bot,
  User,
  ScrollText,
  Search,
  ShieldAlert,
  Sparkles,
  MessageSquare,
  ChevronDown,
  X
} from 'lucide-react';
import { ALL_ROLES, PHASES, ROLES, ROLE_LABELS } from '../../shared/constants.js';
import { useGameSession } from './hooks/useGameSession.js';
import { courtAudio } from './utils/soundEffects.js';
import { Lobby } from './components/Lobby.jsx';
import { JuryScale } from './components/JuryScale.jsx';
import { CluedoBoard } from './components/CluedoBoard.jsx';
import { JudgeJuryPanel } from './components/JudgeJuryPanel.jsx';
import { RulesModal } from './components/RulesModal.jsx';
import { RoleAvatar } from './components/CardArtwork.jsx';
import { GavelOverlay } from './components/GavelOverlay.jsx';
import { CluedoModal } from './components/CluedoModal.jsx';
import { AuditLog } from './components/AuditLog.jsx';
import { GameOverModal } from './components/GameOverModal.jsx';

export default function App() {
  const {
    mode,
    connected,
    myRole,
    roomStatus,
    gameState,
    error,
    activeReaction,
    clearError,
    createRoom,
    joinRoom,
    startWithBots,
    startSandbox,
    switchSandboxRole,
    investigate,
    selectAction,
    sendJuryVote,
    sendJudgeBreakTie,
    nextTurn,
    rematch,
    leaveMatch
  } = useGameSession();

  const [copiedCode, setCopiedCode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [showCluedo, setShowCluedo] = useState(false);
  const [showCaseDetails, setShowCaseDetails] = useState(false);
  const [gavelLabel, setGavelLabel] = useState(null);
  const [revealedClueId, setRevealedClueId] = useState(null);
  const [pendingActionId, setPendingActionId] = useState(null);
  const prevPhaseRef = useRef(null);
  const prevRevealedCluesRef = useRef({});

  useEffect(() => {
    if (!gameState) return;
    const prevPhase = prevPhaseRef.current;
    if (prevPhase !== gameState.phase) {
      if (gameState.phase === PHASES.RESOLUTION) {
        courtAudio.playGavelSound();
        setGavelLabel('¡RESOLUCIÓN DEL ESTRADO!');
        setTimeout(() => setGavelLabel(null), 1100);
      } else if (gameState.phase === PHASES.GAME_OVER) {
        courtAudio.playVerdictSound();
        setGavelLabel('¡CASO CERRADO!');
        setTimeout(() => setGavelLabel(null), 1300);
      } else if (gameState.phase === PHASES.DISPUTE && prevPhase === PHASES.RESOLUTION) {
        courtAudio.playGavelSound();
      }
      prevPhaseRef.current = gameState.phase;
    }

    const clues = gameState.caseFile?.clues || [];
    for (const c of clues) {
      if (c.revealed && !prevRevealedCluesRef.current[c.id]) {
        prevRevealedCluesRef.current[c.id] = true;
        if (prevPhase !== null) {
          setRevealedClueId(c.id);
        }
      } else if (!c.revealed) {
        prevRevealedCluesRef.current[c.id] = false;
      }
    }
  }, [gameState]);

  useEffect(() => {
    if (activeReaction) {
      courtAudio.playObjectionSound();
    }
  }, [activeReaction]);

  useEffect(() => {
    setPendingActionId(null);
  }, [gameState?.turn, gameState?.phase, myRole]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    courtAudio.setMuted(next);
  };

  if (mode === 'lobby' || !gameState) {
    return (
      <Lobby
        connected={connected}
        error={error}
        onCreateRoom={createRoom}
        onJoinRoom={joinRoom}
        onStartSandbox={startSandbox}
      />
    );
  }

  const isLawyer = myRole === ROLES.PROSECUTION || myRole === ROLES.DEFENSE;
  const rivalRole = myRole === ROLES.PROSECUTION ? ROLES.DEFENSE : ROLES.PROSECUTION;
  const me = isLawyer ? gameState.players[myRole] : gameState.players[ROLES.PROSECUTION];

  const isDispute = gameState.phase === PHASES.DISPUTE;
  const isResolution = gameState.phase === PHASES.RESOLUTION;
  const isWaiting = gameState.phase === PHASES.WAITING;
  const isGameOver = gameState.phase === PHASES.GAME_OVER;

  const myReadyForNext = roomStatus?.nextTurnReady?.[myRole];
  const hasAnyBots = gameState.bots && Object.values(gameState.bots).some(Boolean);
  const unrevealedCount = (gameState.caseFile?.clues || []).filter((c) => !c.revealed).length;

  const scene = gameState.currentScene;
  const caseWitnesses = [...new Set((gameState.caseFile?.scenes || []).map((item) => item.witness).filter(Boolean))];
  const linkedClue = (gameState.caseFile?.clues || []).find((clue) => clue.id === scene?.clueId);
  const hasInvestigatedThisTurn = isLawyer
    ? me.investigatedThisTurn
    : myRole === ROLES.JUDGE && gameState.judgeInvestigatedThisTurn;
  const canInvestigateLinkedClue = Boolean(
    isDispute && linkedClue && !linkedClue.revealed &&
    (isLawyer ? !me.confirmed && !me.investigatedThisTurn : myRole === ROLES.JUDGE && !hasInvestigatedThisTurn)
  );
  const myActions = isLawyer
    ? myRole === ROLES.PROSECUTION
      ? scene?.prosecutionActions || []
      : scene?.defenseActions || []
    : [];
  const pendingAction = myActions.find((action) => action.id === pendingActionId);
  const activeFlowStep = isResolution || isGameOver
    ? 4
    : isDispute
      ? isLawyer && !me.confirmed && !pendingAction && !hasInvestigatedThisTurn ? 2 : 3
      : 1;

  const handleCopyCode = () => {
    if (!roomStatus?.code) return;
    navigator.clipboard.writeText(roomStatus.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col text-stone-100 relative courtroom-bg">
      {gavelLabel && <GavelOverlay label={gavelLabel} />}

      {activeReaction && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <div className="animate-objection-pop px-8 py-4 rounded-2xl border-4 border-amber-300 bg-gradient-to-r from-rose-700 via-red-600 to-amber-600 shadow-2xl text-center">
            <span className="block text-xs uppercase tracking-widest text-amber-100 font-bold mb-1">
              {ROLE_LABELS[activeReaction.role]}
            </span>
            <span className="font-serif-court text-4xl font-extrabold text-white">
              {activeReaction.label}
            </span>
          </div>
        </div>
      )}

      <header className="courtroom-header bg-[#111520]/95 border-b border-amber-500/25 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-3">
          <Scale className="w-5 h-5 text-amber-400" />
          <span className="font-serif-court font-bold text-base text-amber-100">
            Caso Cerrado
          </span>
          {gameState.caseFile && (
            <span className="hidden md:inline text-xs text-stone-300 border-l border-stone-700 pl-3">
              {gameState.caseFile.title}
            </span>
          )}
          {roomStatus?.code && (
            <button
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono-code text-xs cursor-pointer"
            >
              <span>{roomStatus.code}</span>
              {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {mode === 'sandbox' && !hasAnyBots && (
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-stone-700">
              {ALL_ROLES.map((r) => (
                <button
                  key={r}
                  onClick={() => switchSandboxRole(r)}
                  className={`px-2 py-0.5 rounded text-xs font-semibold cursor-pointer ${
                    myRole === r ? 'bg-amber-500 text-stone-950' : 'text-stone-400'
                  }`}
                >
                  {ROLE_LABELS[r]}
                </button>
              ))}
            </div>
          )}

          {!isWaiting && (
            <button
              onClick={() => setShowCluedo((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-xs font-bold transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Expediente · {unrevealedCount} sin investigar</span>
            </button>
          )}

          <button
            onClick={() => setShowLogs((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium cursor-pointer"
          >
            <ScrollText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Actas</span>
          </button>

          <button
            onClick={() => setShowRules(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ayuda</span>
          </button>

          <button
            onClick={toggleMute}
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
          </button>

          <button
            onClick={leaveMatch}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Salir</span>
          </button>
        </div>
      </header>

      {error && (
        <div
          onClick={clearError}
          className="mx-4 mt-2 p-2 rounded-lg bg-rose-950/85 border border-rose-500/40 text-rose-200 text-xs text-center cursor-pointer"
        >
          {error}
        </div>
      )}

      {isWaiting ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#131722] border border-amber-500/30 rounded-2xl p-6 text-center shadow-2xl space-y-5">
            <Clock className="w-10 h-10 text-amber-400 mx-auto animate-pulse" />
            <h2 className="font-serif-court text-xl font-bold text-amber-100">
              Sala Abierta: {roomStatus?.code}
            </h2>

            <div className="grid grid-cols-2 gap-2 text-left">
              {ALL_ROLES.map((r) => {
                const seat = roomStatus?.seats?.[r] || 'empty';
                return (
                  <div
                    key={r}
                    className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                      seat === 'human'
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                        : 'bg-black/30 border-stone-800 text-stone-400'
                    }`}
                  >
                    <span className="font-medium truncate">{ROLE_LABELS[r]}</span>
                    {seat === 'human' ? (
                      <User className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="text-[10px] text-stone-500">Libre</span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={startWithBots}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Empezar con Bots</span>
            </button>
          </div>
        </div>
      ) : (
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3 min-h-0">
          <JuryScale
            juryScale={gameState.juryScale}
            turn={gameState.turn}
            phase={gameState.phase}
          />

          <div className="courtroom-panel flex items-center justify-between gap-1 rounded-xl border border-stone-700/70 bg-[#10141e]/90 px-2 py-1.5">
            {['Testimonio', 'Pista opcional', 'Alegatos', 'Veredicto'].map((step, index) => {
              const stepNumber = index + 1;
              const complete = stepNumber < activeFlowStep;
              const active = stepNumber === activeFlowStep;
              return (
                <React.Fragment key={step}>
                  <div
                    className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg px-1.5 py-1 text-[9px] sm:text-[11px] font-semibold ${
                    active
                      ? 'bg-amber-500/20 text-amber-100 border border-amber-400/40'
                      : complete
                        ? 'text-emerald-300 bg-emerald-950/20'
                        : 'text-stone-500'
                  }`}
                  >
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] ${complete ? 'bg-emerald-400 text-stone-950' : active ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                      {complete ? '✓' : stepNumber}
                    </span>
                    <span className="truncate">{step}</span>
                  </div>
                  {index < 3 && <span className="text-[10px] text-stone-600">›</span>}
                </React.Fragment>
              );
            })}
          </div>

          {(myRole === ROLES.JURY || myRole === ROLES.JUDGE) && (
            <JudgeJuryPanel
              myRole={myRole}
              phase={gameState.phase}
              seats={roomStatus?.seats}
              juryVote={gameState.juryVote}
              judgeUsedTieBreak={gameState.judgeUsedTieBreak}
              lastResolution={gameState.lastResolution}
              onCastJuryVote={sendJuryVote}
              onBreakTie={sendJudgeBreakTie}
            />
          )}

          <div className="courtroom-stage flex-1 min-h-0 rounded-3xl border-2 border-[#542b1e] bg-gradient-to-b from-[#24130d]/90 via-[#121726]/95 to-[#0b101b]/95 p-5 shadow-2xl flex flex-col justify-between gap-4 overflow-y-auto">
            <div className="courtroom-case w-full max-w-3xl mx-auto rounded-xl border border-stone-700/70 bg-black/25 px-3 py-2.5 text-left">
              <button
                type="button"
                aria-expanded={showCaseDetails}
                onClick={() => setShowCaseDetails((open) => !open)}
                className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-amber-400">{gameState.caseFile.title}</div>
                  <p className="mt-0.5 truncate text-xs text-stone-200">{gameState.caseFile.summary}</p>
                </div>
                <ChevronDown className={`h-4 w-4 shrink-0 text-stone-400 transition-transform ${showCaseDetails ? 'rotate-180' : ''}`} />
              </button>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px]">
                <span className="text-rose-200"><strong>Parte afectada:</strong> {gameState.caseFile.victim}</span>
                <span className="text-sky-200"><strong>Acusado:</strong> {gameState.caseFile.accused}</span>
              </div>
              {showCaseDetails && (
                <div className="mt-2 border-t border-white/10 pt-2 text-[10px] text-stone-300">
                  <strong className="text-amber-200">Testigos:</strong> {caseWitnesses.join(' · ')}
                </div>
              )}
            </div>
            {scene && (
              <div className="flex flex-col items-center text-center gap-3 my-auto">
                <div className="w-20 h-20 rounded-full bg-amber-500/15 border-2 border-amber-400/60 flex items-center justify-center text-5xl shadow-xl">
                  {scene.avatar}
                </div>
                <div className="px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold uppercase tracking-wider">
                  Estrado · {scene.witness}
                </div>
                <blockquote className="max-w-3xl text-lg sm:text-2xl font-serif-court text-amber-50 leading-relaxed">
                  {scene.statement}
                </blockquote>
                {linkedClue && (
                  <div className="courtroom-evidence w-full max-w-2xl mt-1 rounded-2xl border border-amber-400/35 bg-[#0d121c]/85 p-4 text-left shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-amber-400">Pista conectada a este testimonio</div>
                        <div className="mt-1 font-serif-court text-sm font-bold text-amber-100">{linkedClue.title}</div>
                      </div>
                      {linkedClue.revealed ? (
                        <span className="rounded-full border border-emerald-500/35 bg-emerald-950/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-200">Hallazgo confirmado</span>
                      ) : canInvestigateLinkedClue ? (
                        <button
                          type="button"
                          onClick={() => investigate(linkedClue.id)}
                          className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-stone-950 hover:bg-amber-400 cursor-pointer"
                        >
                          Investigar ahora
                        </button>
                      ) : (
                        <span className="text-[10px] text-stone-400">Consulta el expediente para investigarla</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-stone-300">
                      {linkedClue.revealed
                        ? <>«{linkedClue.secret}» · Favorece a <strong className="text-amber-200">{ROLE_LABELS[linkedClue.favoredRole]}</strong>. El jurado la tendrá en cuenta al valorar este testimonio.</>
                        : <>{linkedClue.hint} Investigarla confirma el hallazgo; después, el jurado lo tendrá en cuenta cada vez que este tema vuelva al estrado.</>}
                    </p>
                  </div>
                )}
              </div>
            )}

            {isResolution && gameState.lastResolution && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div
                  className={`p-4 rounded-2xl border-2 ${
                    gameState.lastResolution.winner === ROLES.PROSECUTION
                      ? 'bg-rose-950/40 border-rose-400'
                      : 'bg-black/35 border-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold uppercase text-rose-300">
                      ⚖️ Acusación
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-amber-200">
                      {gameState.lastResolution.prosScore >= 2 ? 'Alegato convincente' : 'Alegato moderado'}
                    </span>
                  </div>
                  <div className="text-base font-bold text-stone-100">
                    {gameState.lastResolution.prosecutionAction?.label}
                  </div>
                  <p className="text-xs text-stone-300 mt-1">
                    {gameState.lastResolution.prosecutionAction?.detail}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-2xl border-2 ${
                    gameState.lastResolution.winner === ROLES.DEFENSE
                      ? 'bg-sky-950/40 border-sky-400'
                      : 'bg-black/35 border-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold uppercase text-sky-300">
                      🛡️ Defensa
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-amber-200">
                      {gameState.lastResolution.defScore >= 2 ? 'Alegato convincente' : 'Alegato moderado'}
                    </span>
                  </div>
                  <div className="text-base font-bold text-stone-100">
                    {gameState.lastResolution.defenseAction?.label}
                  </div>
                  <p className="text-xs text-stone-300 mt-1">
                    {gameState.lastResolution.defenseAction?.detail}
                  </p>
                </div>
              </div>
            )}
            {isResolution && gameState.lastResolution && (
              <div className="rounded-xl border border-amber-400/25 bg-amber-950/20 px-4 py-3 text-sm text-amber-100">
                <strong>Qué inclinó la balanza:</strong>{' '}
                {gameState.lastResolution.winner === 'tie'
                  ? 'Ambos bandos convencieron por igual; el juez puede desempatar.'
                  : `${gameState.lastResolution.winner === ROLES.PROSECUTION ? 'La acusación' : 'La defensa'} presentó el alegato más convincente y la balanza se inclinó a su favor.`}
                {(gameState.lastResolution.prosClueBonus || gameState.lastResolution.defClueBonus) > 0 && (
                  <span> El hallazgo «{gameState.lastResolution.linkedClue?.title}» respaldó a {[
                    gameState.lastResolution.prosClueBonus ? 'la acusación' : '',
                    gameState.lastResolution.defClueBonus ? 'la defensa' : ''
                  ].filter(Boolean).join(' y ')}.</span>
                )}
                {gameState.lastResolution.prosecutionAction?.type === 'objection' && gameState.lastResolution.defenseAction?.type !== 'objection' && <span> La objeción de la acusación debilitó el alegato de la defensa.</span>}
                {gameState.lastResolution.defenseAction?.type === 'objection' && gameState.lastResolution.prosecutionAction?.type !== 'objection' && <span> La objeción de la defensa debilitó el alegato de la acusación.</span>}
              </div>
            )}
          </div>

            <div className="courtroom-panel bg-[#121622]/95 border border-amber-500/30 rounded-2xl p-4 shadow-xl shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <RoleAvatar role={myRole} size="sm" />
                <span className="font-serif-court text-sm font-bold text-amber-100">
                  Tu Rol: {ROLE_LABELS[myRole]}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isDispute && mode === 'sandbox' && !hasAnyBots && isLawyer && me.confirmed && (
                  <button
                    onClick={() => switchSandboxRole(rivalRole)}
                    className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                    <span>Pasar a {ROLE_LABELS[rivalRole]}</span>
                  </button>
                )}

                {isResolution && (
                  <button
                    onClick={nextTurn}
                    disabled={mode === 'online' && myReadyForNext && myRole !== ROLES.JUDGE}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-60 text-white font-black text-sm flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <span>
                      {mode === 'online' && myReadyForNext && myRole !== ROLES.JUDGE
                        ? 'ESPERANDO...'
                        : gameState.juryVote === null && !gameState.bots.jury
                          ? 'ESPERANDO VOTO DEL JURADO'
                          : 'SIGUIENTE TESTIMONIO'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {isDispute && isLawyer && (
              <section>
                <div className="mb-2">
                  <h3 className="font-serif-court text-sm font-bold text-amber-100">Tu respuesta a {scene?.witness}</h3>
                  <p className="text-[11px] text-stone-400">Elige qué argumento presentar al jurado.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {myActions.map((act) => {
                  const chosen = (me.confirmed ? me.selectedActionId : pendingActionId) === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      disabled={me.confirmed}
                      onClick={() => {
                        courtAudio.playCardSound();
                        setPendingActionId(act.id);
                      }}
                      aria-pressed={chosen}
                      className={`courtroom-action p-3.5 rounded-xl border-2 text-left transition flex items-start gap-3 ${
                        chosen
                          ? 'bg-emerald-950/50 border-emerald-400 ring-2 ring-emerald-400/40'
                          : me.confirmed
                            ? 'opacity-45 border-stone-800 bg-black/20 cursor-not-allowed'
                            : 'bg-[#1a2133] hover:bg-[#222c44] border-amber-500/35 hover:border-amber-300 cursor-pointer'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-amber-500/15 text-amber-300 shrink-0 mt-0.5">
                        {act.type === 'objection' ? (
                          <ShieldAlert className="w-5 h-5 text-rose-400" />
                        ) : act.type === 'contradiction' ? (
                          <Sparkles className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <MessageSquare className="w-5 h-5 text-amber-300" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-sm text-amber-50">{act.label}</span>
                          {act.type !== 'objection' && (
                            <span className="px-2 py-0.5 rounded bg-black/40 text-amber-300 text-[10px] font-bold uppercase tracking-wide shrink-0">
                              {act.impact >= 2 ? 'Convincente' : 'Moderado'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-300 mt-1">{act.detail}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-black/35 border border-white/10 text-[10px] uppercase tracking-wide text-stone-300">
                            {act.type === 'objection' ? 'Objeción' : act.type === 'evidence' ? 'Prueba' : act.type === 'contradiction' ? 'Contradicción' : 'Argumento'}
                          </span>
                          {act.type === 'objection' && (
                            <span className="text-[10px] text-rose-200">Debilita el alegato rival, salvo que también objete.</span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                  })}
                </div>
              </section>
            )}

            {isDispute && isLawyer && !me.confirmed && pendingAction && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/35 bg-emerald-950/25 p-3">
                <p className="text-xs text-emerald-100">Vas a presentar: <strong>{pendingAction.label}</strong>. Puedes cambiar de elección antes de confirmar.</p>
                <button
                  type="button"
                  onClick={() => {
                    courtAudio.playCardSound();
                    selectAction(pendingAction.id);
                    setPendingActionId(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-black text-stone-950 hover:bg-emerald-400 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Presentar alegato
                </button>
              </div>
            )}

            {isDispute && isLawyer && me.confirmed && (
              <p className="mt-2 text-center text-xs text-emerald-300 font-semibold">
                Has presentado tu alegato. Esperando a {ROLE_LABELS[rivalRole]}...
              </p>
            )}
          </div>
        </main>
      )}

      {showCluedo && gameState && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#111520] border border-amber-500/40 rounded-2xl p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="font-serif-court text-base font-bold text-amber-200">
                Expediente del caso
              </span>
              <button
                onClick={() => setShowCluedo(false)}
                className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <CluedoBoard
              caseFile={gameState.caseFile}
              phase={gameState.phase}
              myRole={myRole}
                investigatedThisTurn={isLawyer ? me.investigatedThisTurn : myRole === ROLES.JUDGE && gameState.judgeInvestigatedThisTurn}
              confirmed={isLawyer ? me.confirmed : false}
              onInvestigate={(id) => {
                investigate(id);
                setShowCluedo(false);
              }}
            />
          </div>
        </div>
      )}

      {showLogs && gameState && (
        <div className="fixed inset-y-0 right-0 z-40 w-80 bg-[#0d111a] border-l border-amber-500/30 shadow-2xl p-3 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="font-serif-court text-sm font-bold text-amber-200">
              Actas del Tribunal
            </span>
            <button
              onClick={() => setShowLogs(false)}
              className="p-1 rounded hover:bg-stone-800 text-stone-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <AuditLog logs={gameState.logs} />
        </div>
      )}

      {isGameOver && (
        <GameOverModal
          winner={gameState.winner}
          winReason={gameState.winReason}
          juryScale={gameState.juryScale}
          lastResolution={gameState.lastResolution}
          juryVote={gameState.juryVote}
          myRole={myRole}
          onRematch={rematch}
          onLeave={leaveMatch}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}

      {revealedClueId && gameState?.caseFile?.clues && (
        <CluedoModal
          clue={gameState.caseFile.clues.find((c) => c.id === revealedClueId)}
          investigatorRole={myRole}
          onClose={() => setRevealedClueId(null)}
        />
      )}
    </div>
  );
}
