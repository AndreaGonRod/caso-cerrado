import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Coins,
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
  X
} from 'lucide-react';
import { ALL_ROLES, PHASES, ROLES, ROLE_LABELS, ZONES } from '../../shared/constants.js';
import { useGameSession } from './hooks/useGameSession.js';
import { courtAudio } from './utils/soundEffects.js';
import { Lobby } from './components/Lobby.jsx';
import { JuryScale } from './components/JuryScale.jsx';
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
    leaveMatch
  } = useGameSession();

  const [selectedCardId, setSelectedCardId] = useState(null);
  const [draggingCardId, setDraggingCardId] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [showCluedo, setShowCluedo] = useState(false);
  const [gavelLabel, setGavelLabel] = useState(null);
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
        setGavelLabel('¡REVELACIÓN!');
        setTimeout(() => setGavelLabel(null), 1200);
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
  const unrevealedCount = (gameState.caseFile?.clues || []).filter((c) => !c.revealed).length;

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

  let stepHint = '';
  if (isDispute && isLawyer) {
    if (me.confirmed) stepHint = 'Esperando al rival...';
    else if (selectedCard) stepHint = `Toca una mesa iluminada para colocar "${selectedCard.nombre}"`;
    else stepHint = '1. Elige una acción abajo  →  2. Ponla en una mesa  →  3. Pulsa LISTO';
  } else if (isResolution) {
    stepHint = 'Resultado de la vista. Pulsa SIGUIENTE para continuar.';
  }

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col text-stone-100 relative courtroom-bg">
      {gavelLabel && <GavelOverlay label={gavelLabel} />}

      <header className="bg-[#111520]/95 border-b border-amber-500/25 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-3">
          <Scale className="w-5 h-5 text-amber-400" />
          <span className="font-serif-court font-bold text-base text-amber-100">
            Caso Cerrado
          </span>
          {gameState.caseFile && (
            <span className="hidden md:inline text-xs text-stone-400 border-l border-stone-700 pl-3">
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
                  onClick={() => handleSwitchSandbox(r)}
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
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                showCluedo
                  ? 'bg-amber-500 text-stone-950 border-amber-300'
                  : 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-500/40 text-amber-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Pistas ({unrevealedCount})</span>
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
        <main className="flex-1 w-full max-w-[1500px] mx-auto px-4 py-3 flex flex-col gap-3 min-h-0">
          <JuryScale
            juryScale={gameState.juryScale}
            turn={gameState.turn}
            phase={gameState.phase}
          />

          {(myRole === ROLES.JURY || myRole === ROLES.JUDGE) && (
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
          )}

          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-3 gap-3">
            {ZONES.map((zoneKey) => {
              const canPlaceSelected = Boolean(
                isLawyer &&
                  isDispute &&
                  selectedCard &&
                  !me.confirmed &&
                  me.credibility >= selectedCard.coste &&
                  (selectedCard.zonaTarget === 'any' || selectedCard.zonaTarget === zoneKey)
              );

              const zoneClue = (gameState.caseFile?.clues || []).find(
                (c) => c.zone === zoneKey && c.revealed
              );
              const clueBonus = zoneClue
                ? {
                    mine: zoneClue.favoredRole === (isLawyer ? myRole : ROLES.PROSECUTION) ? zoneClue.bonusPower : 0,
                    rival: zoneClue.favoredRole === rivalRole ? zoneClue.bonusPower : 0
                  }
                : null;

              return (
                <TrialZone
                  key={zoneKey}
                  zoneKey={zoneKey}
                  zoneData={gameState.zones[zoneKey]}
                  myRole={isLawyer ? myRole : ROLES.PROSECUTION}
                  phase={gameState.phase}
                  clueBonus={clueBonus}
                  canPlaceSelected={canPlaceSelected}
                  hasSelectedCard={Boolean(selectedCard)}
                  confirmed={!isLawyer || me.confirmed}
                  onPlaceHere={handlePlaceInZone}
                  onDropCard={handleDropCard}
                  onRecallCard={handleRecallCard}
                />
              );
            })}
          </div>

          <div className="bg-[#121622]/95 border border-amber-500/30 rounded-2xl p-3 shadow-xl shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-3">
                <RoleAvatar role={myRole} size="sm" />
                <span className="font-serif-court text-sm font-bold text-amber-100">
                  {ROLE_LABELS[myRole]}
                </span>
                {isLawyer && (
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-sm font-black font-mono-code">
                    <Coins className="w-4 h-4" />
                    {me.credibility}
                  </span>
                )}
              </div>

              {stepHint && (
                <span className="text-xs sm:text-sm font-medium text-amber-200/90">
                  {stepHint}
                </span>
              )}

              <div className="flex items-center gap-2">
                {isDispute && mode === 'sandbox' && !hasAnyBots && isLawyer && me.confirmed && (
                  <button
                    onClick={() => handleSwitchSandbox(rivalRole)}
                    className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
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
                    className={`px-5 py-2 rounded-xl font-black text-sm flex items-center gap-2 transition cursor-pointer ${
                      me.confirmed
                        ? 'bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 cursor-default'
                        : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-stone-950 shadow-lg shadow-emerald-500/25'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{me.confirmed ? 'ESPERANDO...' : 'LISTO'}</span>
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
                        : 'SIGUIENTE'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {isLawyer && (
              <div className="flex items-center justify-center gap-3 overflow-x-auto pt-2 pb-1 court-scrollbar">
                {me.hand.map((card) => {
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
                })}
              </div>
            )}
          </div>
        </main>
      )}

      {showCluedo && gameState && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#111520] border border-amber-500/40 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between mb-3">
              <span className="font-serif-court text-base font-bold text-amber-200">
                Pistas del Caso (Cluedo)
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
              credibility={isLawyer ? me.credibility : 0}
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
