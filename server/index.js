import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'socket.io';
import cors from 'cors';
import { ALL_ROLES, PHASES, ROLES } from '../shared/constants.js';
import {
  advanceToNextTurn,
  castJuryVote,
  confirmTurn,
  investigateClue,
  judgeBreakTie,
  playCardToZone,
  recallCardFromZone,
  runBotActions,
  sanitizeStateForRole,
  startMatch
} from '../shared/gameEngine.js';
import {
  createRoom,
  getRoomBySocket,
  getRoomConnectionStatus,
  joinRoom,
  removeSocketFromRooms,
  startRoomWithBots
} from './roomManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

function broadcastRoomState(room) {
  const status = getRoomConnectionStatus(room);

  for (const role of ALL_ROLES) {
    const targetSocketId = room.sockets[role];
    if (!targetSocketId) continue;

    io.to(targetSocketId).emit('game_sync', {
      roomStatus: status,
      myRole: role,
      isHost: room.hostSocketId === targetSocketId,
      gameState: sanitizeStateForRole(room.gameState, role)
    });
  }
}

io.on('connection', (socket) => {
  socket.on('create_room', (payload, callback) => {
    const cb = typeof payload === 'function' ? payload : callback;
    const opts = typeof payload === 'function' ? {} : payload || {};

    const existing = getRoomBySocket(socket.id);
    if (existing) {
      removeSocketFromRooms(socket.id);
    }

    const { room, role } = createRoom(socket.id, opts);
    broadcastRoomState(room);
    if (typeof cb === 'function') {
      cb({ ok: true, code: room.code, role });
    }
  });

  socket.on('join_room', ({ code, preferredRole }, callback) => {
    const result = joinRoom(code, socket.id, preferredRole);
    if (result.error) {
      if (typeof callback === 'function') {
        callback({ ok: false, error: result.error });
      }
      return;
    }

    if (result.room.gameState.phase !== PHASES.WAITING) {
      runBotActions(result.room.gameState);
    }
    broadcastRoomState(result.room);
    if (typeof callback === 'function') {
      callback({ ok: true, code: result.room.code, role: result.role });
    }
  });

  socket.on('start_with_bots', (callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    startRoomWithBots(found.room);
    broadcastRoomState(found.room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('investigate_clue', ({ clueId }, callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;
    const res = investigateClue(room.gameState, role, clueId);
    if (res.error) {
      if (typeof callback === 'function') callback({ ok: false, error: res.error });
      return;
    }
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('play_card', ({ instanceId, zone }, callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;
    const res = playCardToZone(room.gameState, role, instanceId, zone);
    if (res.error) {
      if (typeof callback === 'function') callback({ ok: false, error: res.error });
      return;
    }
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('recall_card', ({ instanceId, zone }, callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;
    const res = recallCardFromZone(room.gameState, role, instanceId, zone);
    if (res.error) {
      if (typeof callback === 'function') callback({ ok: false, error: res.error });
      return;
    }
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('confirm_turn', (callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;
    const res = confirmTurn(room.gameState, role);
    if (res.error) {
      if (typeof callback === 'function') callback({ ok: false, error: res.error });
      return;
    }
    runBotActions(room.gameState);
    for (const r of ALL_ROLES) room.nextTurnReady[r] = false;
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('cast_jury_vote', ({ vote }, callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;
    if (role !== ROLES.JURY) {
      if (typeof callback === 'function') callback({ ok: false, error: 'Solo el Jurado puede votar.' });
      return;
    }
    const res = castJuryVote(room.gameState, vote);
    if (res.error) {
      if (typeof callback === 'function') callback({ ok: false, error: res.error });
      return;
    }
    runBotActions(room.gameState);
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('judge_break_tie', ({ zone, favoredRole }, callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;
    if (role !== ROLES.JUDGE) {
      if (typeof callback === 'function') callback({ ok: false, error: 'Solo el Juez puede desempatar.' });
      return;
    }
    const res = judgeBreakTie(room.gameState, zone, favoredRole);
    if (res.error) {
      if (typeof callback === 'function') callback({ ok: false, error: res.error });
      return;
    }
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('next_turn', (callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room, role } = found;

    const judgeIsHuman = Boolean(room.sockets[ROLES.JUDGE]);
    if (judgeIsHuman && role === ROLES.JUDGE) {
      const res = advanceToNextTurn(room.gameState);
      if (res.error) {
        if (typeof callback === 'function') callback({ ok: false, error: res.error });
        return;
      }
      runBotActions(room.gameState);
      for (const r of ALL_ROLES) room.nextTurnReady[r] = false;
      broadcastRoomState(room);
      if (typeof callback === 'function') callback({ ok: true });
      return;
    }

    room.nextTurnReady[role] = true;
    const activeHumans = [ROLES.PROSECUTION, ROLES.DEFENSE, ROLES.JURY].filter((r) =>
      Boolean(room.sockets[r])
    );
    const allHumansReady =
      activeHumans.length === 0 || activeHumans.every((r) => room.nextTurnReady[r]);

    if (!judgeIsHuman && allHumansReady) {
      const res = advanceToNextTurn(room.gameState);
      if (res.error) {
        if (typeof callback === 'function') callback({ ok: false, error: res.error });
        return;
      }
      runBotActions(room.gameState);
      for (const r of ALL_ROLES) room.nextTurnReady[r] = false;
    }

    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('rematch', (callback) => {
    const found = getRoomBySocket(socket.id);
    if (!found) return;
    const { room } = found;
    for (const r of ALL_ROLES) room.nextTurnReady[r] = false;
    room.gameState = startMatch(room.gameState, room.gameState.caseFile, room.gameState.bots);
    runBotActions(room.gameState);
    broadcastRoomState(room);
    if (typeof callback === 'function') callback({ ok: true });
  });

  socket.on('court_reaction', ({ label }) => {
    const found = getRoomBySocket(socket.id);
    if (!found || !label) return;
    const { room, role } = found;
    const payload = { id: Date.now(), role, label };
    for (const r of ALL_ROLES) {
      const targetId = room.sockets[r];
      if (targetId) {
        io.to(targetId).emit('court_reaction', payload);
      }
    }
  });

  socket.on('leave_room', () => {
    const removed = removeSocketFromRooms(socket.id);
    if (removed) {
      broadcastRoomState(removed.room);
    }
  });

  socket.on('disconnect', () => {
    const removed = removeSocketFromRooms(socket.id);
    if (removed) {
      broadcastRoomState(removed.room);
    }
  });
});

if (process.env.NODE_ENV === 'production') {
  const distPath = path.resolve(__dirname, '../dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Caso Cerrado server listening on http://localhost:${PORT}`);
});
