import { ALL_ROLES, ROLES } from '../shared/constants.js';
import { createInitialGameState, runBotActions, startMatch } from '../shared/gameEngine.js';

const rooms = new Map();

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  const fullCode = `CASE-${code}`;
  return rooms.has(fullCode) ? generateRoomCode() : fullCode;
}

export function createRoom(socketId, { role = ROLES.PROSECUTION, caseFile = null } = {}) {
  const code = generateRoomCode();
  const validRole = ALL_ROLES.includes(role) ? role : ROLES.PROSECUTION;
  const room = {
    code,
    hostSocketId: socketId,
    sockets: {
      [ROLES.PROSECUTION]: null,
      [ROLES.DEFENSE]: null,
      [ROLES.JURY]: null,
      [ROLES.JUDGE]: null
    },
    nextTurnReady: {
      [ROLES.PROSECUTION]: false,
      [ROLES.DEFENSE]: false,
      [ROLES.JURY]: false,
      [ROLES.JUDGE]: false
    },
    gameState: createInitialGameState(caseFile)
  };
  room.sockets[validRole] = socketId;
  rooms.set(code, room);
  return { room, role: validRole };
}

export function joinRoom(rawCode, socketId, preferredRole = null) {
  const normalized = (rawCode || '').trim().toUpperCase();
  const room = rooms.get(normalized);
  if (!room) {
    return { error: 'Sala no encontrada. Verifica el código.' };
  }

  for (const r of ALL_ROLES) {
    if (room.sockets[r] === socketId) {
      return { room, role: r };
    }
  }

  let assignedRole = null;
  if (preferredRole && ALL_ROLES.includes(preferredRole) && !room.sockets[preferredRole]) {
    assignedRole = preferredRole;
  } else {
    const priorityOrder = [ROLES.DEFENSE, ROLES.PROSECUTION, ROLES.JURY, ROLES.JUDGE];
    assignedRole = priorityOrder.find((r) => !room.sockets[r]) || null;
  }

  if (!assignedRole) {
    return { error: 'La sala ya está completa (4/4 roles ocupados).' };
  }

  room.sockets[assignedRole] = socketId;
  room.gameState.bots[assignedRole] = false;

  const allHumanFilled = ALL_ROLES.every((r) => Boolean(room.sockets[r]));
  if (allHumanFilled && room.gameState.phase === 'waiting') {
    room.gameState = startMatch(room.gameState, room.gameState.caseFile, room.gameState.bots);
  }

  return { room, role: assignedRole };
}

export function startRoomWithBots(room) {
  const bots = {};
  for (const r of ALL_ROLES) {
    bots[r] = !room.sockets[r];
  }
  room.gameState = startMatch(room.gameState, room.gameState.caseFile, bots);
  runBotActions(room.gameState);
  return room;
}

export function getRoomBySocket(socketId) {
  for (const room of rooms.values()) {
    for (const r of ALL_ROLES) {
      if (room.sockets[r] === socketId) {
        return { room, role: r };
      }
    }
  }
  return null;
}

export function removeSocketFromRooms(socketId) {
  const found = getRoomBySocket(socketId);
  if (!found) return null;

  const { room, role } = found;
  room.sockets[role] = null;

  const anyHumanLeft = ALL_ROLES.some((r) => Boolean(room.sockets[r]));
  if (!anyHumanLeft) {
    rooms.delete(room.code);
    return null;
  }

  if (room.hostSocketId === socketId) {
    room.hostSocketId = ALL_ROLES.map((r) => room.sockets[r]).find(Boolean);
  }

  return { room, disconnectedRole: role };
}

export function getRoomConnectionStatus(room) {
  return {
    code: room.code,
    seats: {
      prosecution: room.sockets.prosecution
        ? 'human'
        : room.gameState.bots.prosecution
          ? 'bot'
          : 'empty',
      defense: room.sockets.defense
        ? 'human'
        : room.gameState.bots.defense
          ? 'bot'
          : 'empty',
      jury: room.sockets.jury
        ? 'human'
        : room.gameState.bots.jury
          ? 'bot'
          : 'empty',
      judge: room.sockets.judge
        ? 'human'
        : room.gameState.bots.judge
          ? 'bot'
          : 'empty'
    },
    nextTurnReady: room.nextTurnReady
  };
}
