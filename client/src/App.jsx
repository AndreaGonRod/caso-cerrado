import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Coins,
  Layers,
  LogOut,
  Scale,
  ArrowRight,
  UserCheck,
  Clock,
  Volume2,
  VolumeX,
  Megaphone,
  ArrowLeftRight,
  HelpCircle,
  Bot,
  User,
  ScrollText,
  X
} from 'lucide-react';
import { ALL_ROLES, PHASES, ROLES, ROLE_LABELS, ZONES } from '../../shared/constants.js';
import { useGameSession } from './hooks/useGameSession.js';
import { courtAudio } from './utils/soundEffects.js';
import { Lobby } from './components/Lobby.jsx';
import { JuryScale } from './components/JuryScale.jsx';
import { CourtroomStage } from './components/CourtroomStage.jsx';
import { CluedoBoard } from './components/CluedoBoard.jsx';
import { JudgeJuryPanel } from './components/JudgeJuryPanel.jsx';
import { RulesModal } from './components/RulesModal.jsx';
import { TrialZone } from './components/TrialZone.jsx';
import { CardItem } from './components/CardItem.jsx';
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
    playCard,
    recallCard,
    confirmCurrentTurn,
    sendJuryVote,
    sendJudgeBreakTie,
    nextTurn,
    rematch,
    leaveMatch,
    sendReaction
  } = useGameSession();

  const [selectedCardId, setSelectedCardId] = useState(null);
  const [draggingCardId, setDraggingCardId] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [gavelLabel, setGavelLabel] = useState(null);
  const [inspectedCard, setInspectedCard] = useState(null);
  const [revealedClueId, setRevealedClueId] = useState(null);
  const prevPhaseRef = useRef(null);
  const prevRevealedCluesRef = useRef({});

  useEffect(() => {
    if (!gameState) return;
    const prevPhase = prevPhaseRef.current;
    if (prevPhase !== gameState.phase) {
      if (gameState.phase === PHASES.RESOLUTION) {
        if (gameState.lastResolution?.objectionsTriggered > 0) {
          courtAudio.playObjectionSound();
        } else {
          courtAudio.playGavelSound();
        }
        setGavelLabel('¡REVELACIÓN DE PRUEBAS!');
        setTimeout(() => setGavelLabel(null), 1300);
      } else if (gameState.phase === PHASES.GAME_OVER) {
        courtAudio.playVerdictSound();
        setGavelLabel('¡CASO CERRADO!');
        setTimeout(() => setGavelLabel(null), 1400);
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
  const rival = isLawyer ? gameState.players[rivalRole] : gameState.players[ROLES.DEFENSE];

  const activeCardId = draggingCardId || selectedCardId;
  const selectedCard = isLawyer
    ? me.hand.find((c) => c.instanceId === activeCardId) || null
    : null;
  const isDispute = gameState.phase === PHASES.DISPUTE;
  const isResolution = gameState.phase === PHASES.RESOLUTION;
  const isWaiting = gameState.phase === PHASES.WAITING;
  const isGameOver = gameState.phase === PHASES.GAME_OVER;

  const myReadyForNext = roomStatus?.nextTurnReady?.[myRole];
  const hasAnyBots = gameState.bots && Object.values(gameState.bots).some(Boolean);

  const handleCopyCode = () => {
    if (!roomStatus?.code) return;
    navigator.clipboard.writeText(roomStatus.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handlePlaceInZone = (zoneKey) => {
    if (!selectedCard || !isLawyer) return;
    const ok = playCard(selectedCard.instanceId, zoneKey);
    if (ok) {
      courtAudio.playCardSound();
      setSelectedCardId(null);
      setDraggingCardId(null);
    }
  };

  const handleDropCard = (instanceId, zoneKey) => {
    if (!isLawyer) return;
    const ok = playCard(instanceId, zoneKey);
    if (ok) {
      courtAudio.playCardSound();
      setSelectedCardId(null);
      setDraggingCardId(null);
    }
  };

  const handleRecallCard = (instanceId, zoneKey) => {
    if (!isLawyer) return;
    courtAudio.playCardSound();
    recallCard(instanceId, zoneKey);
  };

  const handleSwitchSandbox = (role) => {
    setSelectedCardId(null);
    setDraggingCardId(null);
    switchSandboxRole(role);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col text-stone-100 relative courtroom-bg">
      {gavelLabel && <GavelOverlay label={gavelLabel} />}
      {activeReaction && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <div className="animate-objection-pop px-8 py-4 rounded-2xl border-4 border-amber-300 bg-gradient-to-r from-rose-700 via-red-600 to-amber-600 shadow-2xl shadow-red-600/60 text-center">
            <span className="block text-[11px] uppercase tracking-[0.25em] text-amber-100 font-bold mb-1">
              {ROLE_LABELS[activeReaction.role]}
            </span>
            <span className="font-serif-court text-3xl sm:text-5xl font-extrabold text-white tracking-wider drop-shadow-lg">
              {activeReaction.label}
            </span>
          </div>
        </div>
      )}

      <header className="bg-gradient-to-r from-[#24130e]/95 via-[#131722]/95 to-[#0f172a]/95 border-b border-amber-500/25 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 backdrop-blur-md shadow-md">
        <div className="flex items-center gap-3">
          <Scale className="w-5 h-5 text-amber-400" />
          <span className="font-serif-court font-bold text-base sm:text-lg text-amber-100 tracking-wide">
            Caso Cerrado
          </span>

          {roomStatus?.code && (
            <button
              onClick={handleCopyCode}
              title="Copiar código de sala"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono-code text-xs hover:bg-amber-500/20 transition cursor-pointer"
            >
              <span>{roomStatus.code}</span>
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {mode === 'sandbox' && !hasAnyBots && (
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-stone-700">
              {ALL_ROLES.map((r) => (
                <button
                  key={r}
                  onClick={() => handleSwitchSandbox(r)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold transition cursor-pointer ${
                    myRole === r
                      ? 'bg-amber-500 text-stone-950 shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {ROLE_LABELS[r]}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={() => setShowLogs((v) => !v)}
            title="Actas del Juicio"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
              showLogs
                ? 'bg-sky-600 border-sky-400 text-white'
                : 'bg-stone-800/90 hover:bg-stone-700 border-stone-700 text-stone-200'
            }`}
          >
            <ScrollText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Actas</span>
          </button>

          <button
            onClick={() => setShowRules(true)}
            title="Reglas rápidas"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-200 text-xs font-medium transition cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reglas</span>
          </button>

          <button
            onClick={toggleMute}
            title={muted ? 'Activar sonido' : 'Silenciar'}
            className="p-1.5 rounded-lg bg-stone-800/90 hover:bg-stone-700 text-stone-300 transition cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
          </button>

          <button
            onClick={leaveMatch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Salir</span>
          </button>
        </div>
      </header>

      {error && (
        <div
          onClick={clearError}
          className="mx-4 mt-3 p-2.5 rounded-lg bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs text-center cursor-pointer"
        >
          {error} (clic para cerrar)
        </div>
      )}

      {isWaiting ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#131722] border border-amber-500/30 rounded-2xl p-6 sm:p-8 text-center shadow-2xl space-y-5">
            <Clock className="w-10 h-10 text-amber-400 mx-auto animate-pulse" />
            <div>
              <h2 className="font-serif-court text-xl font-bold text-amber-100">
                Sala del Tribunal Abierta
              </h2>
              <p className="mt-1 text-xs text-stone-400">
                Comparte el código para que se unan hasta 4 jugadores, o inicia ya con Bots en los puestos vacíos.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/50 border border-amber-500/40 flex items-center justify-center gap-3">
              <span className="font-mono-code text-2xl font-bold tracking-widest text-amber-300">
                {roomStatus?.code}
              </span>
              <button
                onClick={handleCopyCode}
                className="p-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 transition cursor-pointer"
              >
                {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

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
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-600/20"
            >
              <Bot className="w-4 h-4" />
              <span>Rellenar huecos con Bots e Iniciar Juicio</span>
            </button>
          </div>
        </div>
      ) : (
        <main className="flex-1 w-full px-4 py-3 flex flex-col lg:flex-row gap-4 min-h-0">
          <aside className="w-full lg:w-96 shrink-0 flex flex-col gap-3 min-h-0">
            <CluedoBoard
              caseFile={gameState.caseFile}
              phase={gameState.phase}
              myRole={myRole}
              credibility={isLawyer ? me.credibility : 0}
              confirmed={isLawyer ? me.confirmed : false}
              onInvestigate={investigate}
            />

            <JudgeJuryPanel
              myRole={myRole}
              phase={gameState.phase}
              seats={roomStatus?.seats}
              juryVote={gameState.juryVote}
              judgeUsedTieBreak={gameState.judgeUsedTieBreak}
              zones={gameState.zones}
              onCastJuryVote={sendJuryVote}
              onBreakTie={sendJudgeBreakTie}
            />
          </aside>

          <section className="flex-1 min-w-0 flex flex-col gap-2.5 min-h-0">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-2.5 shrink-0">
              <div className={isLawyer ? 'xl:col-span-8' : 'xl:col-span-12'}>
                <JuryScale
                  juryScale={gameState.juryScale}
                  turn={gameState.turn}
                  phase={gameState.phase}
                  lastResolution={gameState.lastResolution}
                />
              </div>

              {isLawyer && (
                <div className="xl:col-span-4 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#121621]/95 border border-stone-700/80 shadow">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <RoleAvatar role={rivalRole} size="sm" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-stone-100 truncate">
                        {ROLE_LABELS[rivalRole]}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-stone-400 font-mono-code">
                        <span title="Cartas en mano">🃏 {rival.handCount}</span>
                        <span title="Mazo">📚 {rival.deckCount}</span>
                        <span title="Credibilidad" className="text-amber-300">
                          🪙 {rival.credibility}
                        </span>
                      </div>
                    </div>
                  </div>

                  {rival.confirmed ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold shrink-0">
                      <UserCheck className="w-3.5 h-3.5" /> Listo
                    </span>
                  ) : (
                    <span className="text-xs text-amber-300/80 animate-pulse shrink-0">
                      Pensando...
                    </span>
                  )}
                </div>
              )}
            </div>

            <CourtroomStage
              phase={gameState.phase}
              turn={gameState.turn}
              myRole={myRole}
              caseFile={gameState.caseFile}
              confirmed={isLawyer ? me.confirmed : true}
              hasSelectedCard={Boolean(selectedCard)}
              lastResolution={gameState.lastResolution}
              activeEvent={gameState.activeEvent}
              onReaction={sendReaction}
            />

            <div className="flex-1 min-h-0 p-2.5 rounded-2xl bg-gradient-to-b from-[#2f160f]/80 via-[#1a1210]/85 to-[#0c111b]/90 border-2 border-[#542b1e]/90 shadow-2xl flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 flex-1 min-h-0">
                {ZONES.map((zoneKey) => {
                  const canPlaceSelected = Boolean(
                    isLawyer &&
                      isDispute &&
                      selectedCard &&
                      !me.confirmed &&
                      me.credibility >= selectedCard.coste &&
                      (selectedCard.zonaTarget === 'any' || selectedCard.zonaTarget === zoneKey)
                  );

                  return (
                    <TrialZone
                      key={zoneKey}
                      zoneKey={zoneKey}
                      zoneData={gameState.zones[zoneKey]}
                      myRole={isLawyer ? myRole : ROLES.PROSECUTION}
                      phase={gameState.phase}
                      canPlaceSelected={canPlaceSelected}
                      hasSelectedCard={Boolean(selectedCard)}
                      confirmed={!isLawyer || me.confirmed}
                      onPlaceHere={handlePlaceInZone}
                      onDropCard={handleDropCard}
                      onRecallCard={handleRecallCard}
                      onInspectCard={setInspectedCard}
                    />
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#161214]/95 via-[#121622]/95 to-[#101624]/95 border border-amber-500/30 rounded-xl p-2.5 shadow-xl shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <RoleAvatar role={myRole} size="sm" />
                  <span className="font-serif-court text-xs font-bold text-amber-200 uppercase tracking-wide">
                    {ROLE_LABELS[myRole]}
                  </span>

                  {isLawyer && (
                    <div className="flex items-center gap-2">
                      <div
                        title="Credibilidad disponible"
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-black font-mono-code"
                      >
                        <Coins className="w-3.5 h-3.5" />
                        <span>{me.credibility}</span>
                      </div>
                      <div
                        title="Cartas en mazo"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-800 border border-stone-700 text-stone-300 text-xs font-mono-code"
                      >
                        <Layers className="w-3 h-3" />
                        <span>{me.deckCount}</span>
                      </div>
                    </div>
                  )}

                  <div className="hidden sm:flex items-center gap-1">
                    {['¡OBJECIÓN!', '¡PROTESTO!', '¡ES MENTIRA!', '¡SILENCIO!'].map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => sendReaction(label)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-700 border border-rose-500/40 text-rose-100 text-[10px] font-black tracking-wider uppercase transition cursor-pointer"
                      >
                        <Megaphone className="w-3 h-3" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isDispute && mode === 'sandbox' && !hasAnyBots && isLawyer && me.confirmed && (
                    <button
                      onClick={() => handleSwitchSandbox(rivalRole)}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>Pasar a {ROLE_LABELS[rivalRole]}</span>
                    </button>
                  )}

                  {isDispute && isLawyer && (
                    <button
                      onClick={() => {
                        setSelectedCardId(null);
                        confirmCurrentTurn();
                      }}
                      disabled={me.confirmed}
                      className={`px-4 py-1.5 rounded-lg font-bold text-xs sm:text-sm flex items-center gap-1.5 transition cursor-pointer ${
                        me.confirmed
                          ? 'bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 cursor-default'
                          : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-lg shadow-amber-500/25'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{me.confirmed ? 'Esperando...' : 'Confirmar Turno'}</span>
                    </button>
                  )}

                  {isResolution && (
                    <button
                      onClick={nextTurn}
                      disabled={mode === 'online' && myReadyForNext && myRole !== ROLES.JUDGE}
                      className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-60 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition cursor-pointer shadow-lg shadow-sky-500/25"
                    >
                      <span>
                        {mode === 'online' && myReadyForNext && myRole !== ROLES.JUDGE
                          ? 'Esperando...'
                          : 'Siguiente Turno'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {isLawyer && (
                <div className="flex items-center justify-center gap-3 overflow-x-auto pt-2 pb-1 px-2 court-scrollbar">
                  {me.hand.length === 0 ? (
                    <p className="text-xs text-stone-500 italic py-4 mx-auto">
                      Sin cartas en mano.
                    </p>
                  ) : (
                    me.hand.map((card) => {
                      const affordable = me.credibility >= card.coste;
                      const canSelect = isDispute && !me.confirmed && affordable;

                      return (
                        <div key={card.instanceId} className="shrink-0">
                          <CardItem
                            card={card}
                            selected={selectedCardId === card.instanceId}
                            disabled={!canSelect}
                            draggable={canSelect}
                            onDragStart={(e) => {
                              if (!canSelect) return;
                              e.dataTransfer.setData('text/plain', card.instanceId);
                              setDraggingCardId(card.instanceId);
                            }}
                            onDragEnd={() => setDraggingCardId(null)}
                            onMouseEnter={() => setInspectedCard(card)}
                            onMouseLeave={() => setInspectedCard(null)}
                            onClick={
                              canSelect
                                ? () =>
                                    setSelectedCardId((prev) =>
                                      prev === card.instanceId ? null : card.instanceId
                                    )
                                : undefined
                            }
                          />
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </section>

          {inspectedCard && !inspectedCard.hidden && (
            <div className="fixed bottom-4 left-4 z-40 w-72 bg-[#121622]/95 border-2 border-amber-400/60 rounded-2xl p-3.5 shadow-2xl pointer-events-none backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-serif-court text-sm font-bold text-amber-100">
                  {inspectedCard.nombre}
                </span>
                <span className="font-mono-code text-xs font-bold text-amber-300">
                  Coste {inspectedCard.coste} · Poder {inspectedCard.effectivePower ?? inspectedCard.poder}
                </span>
              </div>
              <p className="text-xs text-stone-200 leading-relaxed">
                {inspectedCard.descripcionEfecto}
              </p>
              {inspectedCard.cancelled && (
                <p className="mt-1.5 text-xs font-semibold text-rose-400">
                  Anulada {inspectedCard.cancelledBy ? `por ${inspectedCard.cancelledBy}` : ''}
                </p>
              )}
            </div>
          )}

          {showLogs && (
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
        </main>
      )}

      {isGameOver && (
        <GameOverModal
          winner={gameState.winner}
          winReason={gameState.winReason}
          juryScale={gameState.juryScale}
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
