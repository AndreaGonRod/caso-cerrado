import { useCallback, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { ALL_ROLES, PHASES, ROLES } from '../../../shared/constants.js';
import {
  advanceToNextTurn,
  castJuryVote,
  confirmTurn,
  createInitialGameState,
  investigateClue,
  judgeBreakTie,
  playCardToZone,
  recallCardFromZone,
  runBotActions,
  sanitizeStateForRole,
  startMatch
} from '../../../shared/gameEngine.js';

export function useGameSession() {
  const socketRef = useRef(null);
  const sandboxFullStateRef = useRef(null);

  const [mode, setMode] = useState('lobby'); // 'lobby' | 'online' | 'sandbox'
  const [myRole, setMyRole] = useState(ROLES.PROSECUTION);
  const [roomStatus, setRoomStatus] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [error, setError] = useState(null);
  const [connected, setConnected] = useState(false);
  const [activeReaction, setActiveReaction] = useState(null);
  const reactionTimerRef = useRef(null);

  const triggerReactionBanner = useCallback((reaction) => {
    setActiveReaction(reaction);
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = setTimeout(() => {
      setActiveReaction(null);
    }, 2000);
  }, []);

  useEffect(() => {
    const socket = io('/', { autoConnect: true });
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('game_sync', ({ roomStatus: status, myRole: role, gameState: state }) => {
      setRoomStatus(status);
      setMyRole(role);
      setGameState(state);
      setMode('online');
    });

    socket.on('court_reaction', (payload) => {
      triggerReactionBanner(payload);
    });

    return () => {
      socket.disconnect();
    };
  }, [triggerReactionBanner]);

  const clearError = useCallback(() => setError(null), []);

  const buildSandboxStatus = useCallback((full) => {
    const seats = {};
    for (const r of ALL_ROLES) {
      seats[r] = full.bots[r] ? 'bot' : 'human';
    }
    return {
      code: full.bots && Object.values(full.bots).some(Boolean) ? 'BOT-MATCH' : 'SANDBOX-4P',
      seats,
      nextTurnReady: { prosecution: false, defense: false, jury: false, judge: false }
    };
  }, []);

  const syncSandboxView = useCallback(
    (roleOverride) => {
      const full = sandboxFullStateRef.current;
      if (!full) return;
      const activeRole = roleOverride || myRole;
      setGameState(sanitizeStateForRole(full, activeRole));
      setRoomStatus(buildSandboxStatus(full));
    },
    [myRole, buildSandboxStatus]
  );

  const startSandbox = useCallback(
    ({ role = ROLES.PROSECUTION, caseFile = null, withBots = false } = {}) => {
      setError(null);
      const bots = withBots
        ? {
            prosecution: role !== ROLES.PROSECUTION,
            defense: role !== ROLES.DEFENSE,
            jury: role !== ROLES.JURY,
            judge: role !== ROLES.JUDGE
          }
        : { prosecution: false, defense: false, jury: false, judge: false };

      const initial = startMatch(createInitialGameState(caseFile), caseFile, bots);
      runBotActions(initial);
      sandboxFullStateRef.current = initial;
      setMyRole(role);
      setMode('sandbox');
      setGameState(sanitizeStateForRole(initial, role));
      setRoomStatus(buildSandboxStatus(initial));
    },
    [buildSandboxStatus]
  );

  const switchSandboxRole = useCallback(
    (targetRole) => {
      if (mode !== 'sandbox') return;
      setMyRole(targetRole);
      syncSandboxView(targetRole);
    },
    [mode, syncSandboxView]
  );

  const createRoom = useCallback((opts = {}) => {
    setError(null);
    socketRef.current?.emit('create_room', opts, (res) => {
      if (!res?.ok) setError(res?.error || 'No se pudo crear la sala.');
    });
  }, []);

  const joinRoom = useCallback((code, preferredRole = null) => {
    setError(null);
    if (!code.trim()) {
      setError('Introduce un código de sala válido.');
      return;
    }
    socketRef.current?.emit('join_room', { code, preferredRole }, (res) => {
      if (!res?.ok) setError(res?.error || 'No se pudo unir a la sala.');
    });
  }, []);

  const startWithBots = useCallback(() => {
    setError(null);
    socketRef.current?.emit('start_with_bots', (res) => {
      if (res && !res.ok) setError(res.error);
    });
  }, []);

  const investigate = useCallback(
    (clueId) => {
      setError(null);
      if (mode === 'sandbox') {
        const full = structuredClone(sandboxFullStateRef.current);
        const res = investigateClue(full, myRole, clueId);
        if (res.error) {
          setError(res.error);
          return false;
        }
        sandboxFullStateRef.current = full;
        syncSandboxView(myRole);
        return true;
      }

      socketRef.current?.emit('investigate_clue', { clueId }, (res) => {
        if (res && !res.ok) setError(res.error);
      });
      return true;
    },
    [mode, myRole, syncSandboxView]
  );

  const playCard = useCallback(
    (instanceId, zone) => {
      setError(null);
      if (mode === 'sandbox') {
        const full = structuredClone(sandboxFullStateRef.current);
        const res = playCardToZone(full, myRole, instanceId, zone);
        if (res.error) {
          setError(res.error);
          return false;
        }
        sandboxFullStateRef.current = full;
        syncSandboxView(myRole);
        return true;
      }

      socketRef.current?.emit('play_card', { instanceId, zone }, (res) => {
        if (res && !res.ok) setError(res.error);
      });
      return true;
    },
    [mode, myRole, syncSandboxView]
  );

  const recallCard = useCallback(
    (instanceId, zone) => {
      setError(null);
      if (mode === 'sandbox') {
        const full = structuredClone(sandboxFullStateRef.current);
        const res = recallCardFromZone(full, myRole, instanceId, zone);
        if (res.error) {
          setError(res.error);
          return;
        }
        sandboxFullStateRef.current = full;
        syncSandboxView(myRole);
        return;
      }

      socketRef.current?.emit('recall_card', { instanceId, zone }, (res) => {
        if (res && !res.ok) setError(res.error);
      });
    },
    [mode, myRole, syncSandboxView]
  );

  const confirmCurrentTurn = useCallback(() => {
    setError(null);
    if (mode === 'sandbox') {
      const full = structuredClone(sandboxFullStateRef.current);
      const res = confirmTurn(full, myRole);
      if (res.error) {
        setError(res.error);
        return;
      }
      runBotActions(full);
      sandboxFullStateRef.current = full;
      syncSandboxView(myRole);
      return;
    }

    socketRef.current?.emit('confirm_turn', (res) => {
      if (res && !res.ok) setError(res.error);
    });
  }, [mode, myRole, syncSandboxView]);

  const sendJuryVote = useCallback(
    (vote) => {
      setError(null);
      if (mode === 'sandbox') {
        const full = structuredClone(sandboxFullStateRef.current);
        const res = castJuryVote(full, vote);
        if (res.error) {
          setError(res.error);
          return;
        }
        runBotActions(full);
        sandboxFullStateRef.current = full;
        syncSandboxView(myRole);
        return;
      }
      socketRef.current?.emit('cast_jury_vote', { vote }, (res) => {
        if (res && !res.ok) setError(res.error);
      });
    },
    [mode, myRole, syncSandboxView]
  );

  const sendJudgeBreakTie = useCallback(
    (zone, favoredRole) => {
      setError(null);
      if (mode === 'sandbox') {
        const full = structuredClone(sandboxFullStateRef.current);
        const res = judgeBreakTie(full, zone, favoredRole);
        if (res.error) {
          setError(res.error);
          return;
        }
        sandboxFullStateRef.current = full;
        syncSandboxView(myRole);
        return;
      }
      socketRef.current?.emit('judge_break_tie', { zone, favoredRole }, (res) => {
        if (res && !res.ok) setError(res.error);
      });
    },
    [mode, myRole, syncSandboxView]
  );

  const nextTurn = useCallback(() => {
    setError(null);
    if (mode === 'sandbox') {
      const full = structuredClone(sandboxFullStateRef.current);
      if (full.phase !== PHASES.RESOLUTION) return;
      const res = advanceToNextTurn(full);
      if (res.error) {
        setError(res.error);
        return;
      }
      runBotActions(full);
      sandboxFullStateRef.current = full;
      syncSandboxView(myRole);
      return;
    }

    socketRef.current?.emit('next_turn', (res) => {
      if (res && !res.ok) setError(res.error);
    });
  }, [mode, myRole, syncSandboxView]);

  const rematch = useCallback(() => {
    setError(null);
    if (mode === 'sandbox') {
      const prev = sandboxFullStateRef.current;
      const initial = startMatch(prev, prev?.caseFile, prev?.bots);
      runBotActions(initial);
      sandboxFullStateRef.current = initial;
      syncSandboxView(myRole);
      return;
    }
    socketRef.current?.emit('rematch', (res) => {
      if (res && !res.ok) setError(res.error);
    });
  }, [mode, myRole, syncSandboxView]);

  const leaveMatch = useCallback(() => {
    setError(null);
    if (mode === 'online') {
      socketRef.current?.emit('leave_room');
    }
    sandboxFullStateRef.current = null;
    setGameState(null);
    setRoomStatus(null);
    setMode('lobby');
  }, [mode]);

  const sendReaction = useCallback(
    (label) => {
      if (mode === 'sandbox') {
        triggerReactionBanner({ id: Date.now(), role: myRole, label });
        return;
      }
      socketRef.current?.emit('court_reaction', { label });
    },
    [mode, myRole, triggerReactionBanner]
  );

  return {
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
  };
}
