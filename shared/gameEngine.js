import {
  CARDS_PER_DRAW,
  COURT_EVENTS,
  CREDIBILITY_PER_TURN,
  MAX_TURNS,
  PHASES,
  ROLE_LABELS,
  ROLES,
  SCALE_MAX,
  SCALE_MIN,
  ZONE_LABELS,
  ZONES
} from './constants.js';
import { PRESET_CASES } from './cases.js';
import { buildDeckForRole } from './cards.js';

let logCounter = 1;

function createLog(turn, text, type = 'info') {
  return {
    id: `log_${Date.now()}_${logCounter++}`,
    turn,
    text,
    type
  };
}

function createEmptyZones() {
  return {
    physical: { prosecution: [], defense: [], winner: null, prosecutionPower: 0, defensePower: 0 },
    witnesses: { prosecution: [], defense: [], winner: null, prosecutionPower: 0, defensePower: 0 },
    procedure: { prosecution: [], defense: [], winner: null, prosecutionPower: 0, defensePower: 0 }
  };
}

function buildClueState(caseFile) {
  const clueState = {};
  for (const clue of caseFile.clues || []) {
    clueState[clue.id] = {
      revealed: false,
      investigatedBy: []
    };
  }
  return clueState;
}

export function createInitialGameState(customCase = null) {
  const caseFile = customCase || PRESET_CASES[0];
  return {
    turn: 1,
    phase: PHASES.WAITING,
    juryScale: 0,
    caseFile,
    clueState: buildClueState(caseFile),
    activeEvent: null,
    juryVote: null,
    judgeUsedTieBreak: false,
    bots: {
      prosecution: false,
      defense: false,
      jury: false,
      judge: false
    },
    players: {
      prosecution: {
        role: ROLES.PROSECUTION,
        credibility: 0,
        deck: buildDeckForRole(ROLES.PROSECUTION),
        hand: [],
        confirmed: false
      },
      defense: {
        role: ROLES.DEFENSE,
        credibility: 0,
        deck: buildDeckForRole(ROLES.DEFENSE),
        hand: [],
        confirmed: false
      }
    },
    zones: createEmptyZones(),
    logs: [],
    winner: null,
    winReason: null,
    lastResolution: null
  };
}

export function startMatch(state, selectedCase = null, botsConfig = null) {
  const chosenCase =
    selectedCase ||
    state?.caseFile ||
    PRESET_CASES[Math.floor(Math.random() * PRESET_CASES.length)];
  const next = createInitialGameState(chosenCase);
  if (botsConfig) {
    next.bots = { ...next.bots, ...botsConfig };
  } else if (state?.bots) {
    next.bots = { ...state.bots };
  }

  next.logs.push(
    createLog(1, `Se abre la sesión: "${chosenCase.title}" (${chosenCase.victim} vs ${chosenCase.accused}).`, 'info')
  );
  return runPreparationPhase(next);
}

export function runPreparationPhase(state) {
  state.phase = PHASES.PREPARATION;
  state.zones = createEmptyZones();
  state.juryVote = null;
  state.judgeUsedTieBreak = false;
  state.activeEvent = null;

  if (state.turn % 2 === 0) {
    state.activeEvent = COURT_EVENTS[Math.floor(Math.random() * COURT_EVENTS.length)];
    state.logs.push(
      createLog(
        state.turn,
        `¡Giro en la Sala! ${state.activeEvent.title}: ${state.activeEvent.description}`,
        'info'
      )
    );
  }

  for (const role of [ROLES.PROSECUTION, ROLES.DEFENSE]) {
    const player = state.players[role];
    player.confirmed = false;
    player.credibility += CREDIBILITY_PER_TURN;
    if (state.activeEvent?.effectKey === 'extra_cred_1') {
      player.credibility += 1;
    }

    const drawn = player.deck.splice(0, CARDS_PER_DRAW);
    player.hand.push(...drawn);
  }

  state.logs.push(
    createLog(
      state.turn,
      `Vista ${state.turn} — Preparación: Ambos bandos disponen de ${CARDS_PER_DRAW} acciones nuevas y +${CREDIBILITY_PER_TURN} Influencia.`,
      'info'
    )
  );

  if (checkBankruptcy(state)) {
    return state;
  }

  state.phase = PHASES.DISPUTE;
  return state;
}

function checkBankruptcy(state) {
  const pros = state.players.prosecution;
  const def = state.players.defense;
  const prosBankrupt = pros.credibility <= 0 && pros.hand.length === 0 && pros.deck.length === 0;
  const defBankrupt = def.credibility <= 0 && def.hand.length === 0 && def.deck.length === 0;

  if (prosBankrupt && defBankrupt) {
    state.phase = PHASES.GAME_OVER;
    state.winner = 'draw';
    state.winReason = 'Ambos bandos quedaron sin credibilidad ni cartas (Empate procesal).';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }

  if (prosBankrupt) {
    state.phase = PHASES.GAME_OVER;
    state.winner = ROLES.DEFENSE;
    state.winReason = 'La Defensa de la Víctima sufrió bancarrota procesal.';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }

  if (defBankrupt) {
    state.phase = PHASES.GAME_OVER;
    state.winner = ROLES.PROSECUTION;
    state.winReason = 'La Defensa del Acusado sufrió bancarrota procesal.';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }

  return false;
}

export function investigateClue(state, role, clueId) {
  if (state.phase !== PHASES.DISPUTE) {
    return { error: 'Solo puedes investigar pistas durante la fase de disputa.' };
  }
  const clue = state.caseFile?.clues?.find((c) => c.id === clueId);
  if (!clue) {
    return { error: 'Pista no encontrada en el expediente.' };
  }
  const status = state.clueState[clueId];
  if (!status || status.revealed) {
    return { error: 'Esta pista ya ha sido investigada y revelada.' };
  }

  if (role === ROLES.PROSECUTION || role === ROLES.DEFENSE) {
    const player = state.players[role];
    if (player.confirmed) return { error: 'Ya confirmaste tu turno.' };
    if (player.credibility < 1) {
      return { error: 'Necesitas 1 punto de Credibilidad para investigar una pista.' };
    }
    player.credibility -= 1;
  } else if (role !== ROLES.JUDGE) {
    return { error: 'Tu rol no puede iniciar investigaciones directas.' };
  }

  status.revealed = true;
  status.investigatedBy.push(role);

  state.logs.push(
    createLog(
      state.turn,
      `[Cluedo] ${ROLE_LABELS[role]} investigó "${clue.title}": ${clue.secretTruth} (+${clue.bonusPower} poder en ${ZONE_LABELS[clue.zone]} para ${ROLE_LABELS[clue.favoredRole]}).`,
      'resolution'
    )
  );

  return { ok: true, clue };
}

export function playCardToZone(state, role, instanceId, zone) {
  if (state.phase !== PHASES.DISPUTE) {
    return { error: 'Solo puedes jugar cartas durante la fase de disputa.' };
  }
  if (!ZONES.includes(zone)) {
    return { error: 'Zona de juicio inválida.' };
  }

  const player = state.players[role];
  if (!player || player.confirmed) {
    return { error: 'Ya confirmaste tu turno.' };
  }

  const cardIndex = player.hand.findIndex((c) => c.instanceId === instanceId);
  if (cardIndex === -1) {
    return { error: 'La carta no está en tu mano.' };
  }

  const card = player.hand[cardIndex];
  if (card.zonaTarget !== 'any' && card.zonaTarget !== zone) {
    return { error: `Esta carta solo puede jugarse en ${ZONE_LABELS[card.zonaTarget]}.` };
  }

  if (player.credibility < card.coste) {
    return { error: 'Credibilidad insuficiente para jugar esta carta.' };
  }

  player.credibility -= card.coste;
  player.hand.splice(cardIndex, 1);
  state.zones[zone][role].push({
    ...card,
    cancelled: false,
    cancelledBy: null
  });

  state.logs.push(
    createLog(
      state.turn,
      `${ROLE_LABELS[role]} preparó una acción reservada en ${ZONE_LABELS[zone]}.`,
      'action'
    )
  );

  return { ok: true };
}

export function recallCardFromZone(state, role, instanceId, zone) {
  if (state.phase !== PHASES.DISPUTE) {
    return { error: 'Solo puedes retirar cartas durante la fase de disputa.' };
  }
  if (!ZONES.includes(zone)) {
    return { error: 'Zona de juicio inválida.' };
  }

  const player = state.players[role];
  if (!player || player.confirmed) {
    return { error: 'Ya confirmaste tu turno.' };
  }

  const zoneCards = state.zones[zone][role];
  const cardIndex = zoneCards.findIndex((c) => c.instanceId === instanceId);
  if (cardIndex === -1) {
    return { error: 'La carta no está en esa zona.' };
  }

  const [card] = zoneCards.splice(cardIndex, 1);
  player.credibility += card.coste;
  const { cancelled, cancelledBy, ...cleanCard } = card;
  player.hand.push(cleanCard);

  state.logs.push(
    createLog(
      state.turn,
      `${ROLE_LABELS[role]} retiró su acción de ${ZONE_LABELS[zone]}.`,
      'action'
    )
  );

  return { ok: true };
}

export function confirmTurn(state, role) {
  if (state.phase !== PHASES.DISPUTE) {
    return { error: 'No estás en fase de disputa.' };
  }
  const player = state.players[role];
  if (!player || player.confirmed) {
    return { error: 'El turno ya fue confirmado.' };
  }

  player.confirmed = true;
  state.logs.push(
    createLog(state.turn, `${ROLE_LABELS[role]} ha confirmado sus jugadas.`, 'action')
  );

  if (state.players.prosecution.confirmed && state.players.defense.confirmed) {
    resolveTurn(state);
    return { ok: true, resolved: true };
  }

  return { ok: true, resolved: false };
}

function applyObjections(attackerCards, defenderCards) {
  for (const objCard of attackerCards) {
    if (objCard.tipo !== 'objecion' || objCard.cancelled) continue;

    if (objCard.effectKey === 'cancel_all_non_obj') {
      for (const target of defenderCards) {
        if (target.tipo !== 'objecion' && !target.cancelled) {
          target.cancelled = true;
          target.cancelledBy = objCard.nombre;
        }
      }
    } else if (objCard.effectKey === 'cancel_highest') {
      const candidates = defenderCards.filter((c) => !c.cancelled && c.tipo !== 'objecion');
      if (candidates.length > 0) {
        candidates.sort((a, b) => b.poder - a.poder);
        candidates[0].cancelled = true;
        candidates[0].cancelledBy = objCard.nombre;
      }
    }
  }
}

function applyZoneEffects(cards) {
  const active = cards.filter((c) => !c.cancelled);
  for (const card of active) {
    card.effectivePower = card.poder;
  }

  for (const card of active) {
    if (card.effectKey === 'double_if_alone' && active.length === 1) {
      card.effectivePower = card.poder * 2;
    }
    if (card.effectKey === 'boost_allies_2') {
      for (const ally of active) {
        if (ally.instanceId !== card.instanceId) {
          ally.effectivePower += 2;
        }
      }
    }
  }

  return active.reduce((sum, c) => sum + c.effectivePower, 0);
}

function getRevealedClueBonus(state, zone, role) {
  let bonus = 0;
  for (const clue of state.caseFile?.clues || []) {
    if (clue.zone === zone && clue.favoredRole === role && state.clueState[clue.id]?.revealed) {
      bonus += clue.bonusPower || 0;
    }
  }
  return bonus;
}

export function resolveTurn(state) {
  state.phase = PHASES.RESOLUTION;
  let prosWins = 0;
  let defWins = 0;
  let objectionsTriggered = 0;

  for (const zone of ZONES) {
    const z = state.zones[zone];
    applyObjections(z.prosecution, z.defense);
    applyObjections(z.defense, z.prosecution);

    objectionsTriggered +=
      z.prosecution.filter((c) => c.cancelled).length +
      z.defense.filter((c) => c.cancelled).length;

    const witnessBoostPros =
      state.activeEvent?.effectKey === 'witness_boost_1' && zone === 'witnesses'
        ? z.prosecution.filter((c) => !c.cancelled).length
        : 0;
    const witnessBoostDef =
      state.activeEvent?.effectKey === 'witness_boost_1' && zone === 'witnesses'
        ? z.defense.filter((c) => !c.cancelled).length
        : 0;

    z.prosecutionPower =
      applyZoneEffects(z.prosecution) +
      getRevealedClueBonus(state, zone, ROLES.PROSECUTION) +
      witnessBoostPros;
    z.defensePower =
      applyZoneEffects(z.defense) +
      getRevealedClueBonus(state, zone, ROLES.DEFENSE) +
      witnessBoostDef;

    for (const role of [ROLES.PROSECUTION, ROLES.DEFENSE]) {
      const drawCount = z[role].filter(
        (c) => !c.cancelled && c.effectKey === 'draw_1_card'
      ).length;
      if (drawCount > 0) {
        const extra = state.players[role].deck.splice(0, drawCount);
        state.players[role].hand.push(...extra);
      }
    }

    if (z.prosecutionPower > z.defensePower) {
      z.winner = ROLES.PROSECUTION;
      prosWins += 1;
      const bonusCred = z.prosecution.filter(
        (c) => !c.cancelled && c.effectKey === 'steal_credibility_1'
      ).length;
      if (bonusCred > 0) {
        state.players.prosecution.credibility += bonusCred;
      }
      const drainCred = z.prosecution.filter(
        (c) => !c.cancelled && c.effectKey === 'drain_rival_cred_1'
      ).length;
      if (drainCred > 0) {
        state.players.defense.credibility = Math.max(0, state.players.defense.credibility - drainCred);
      }
    } else if (z.defensePower > z.prosecutionPower) {
      z.winner = ROLES.DEFENSE;
      defWins += 1;
      const bonusCred = z.defense.filter(
        (c) => !c.cancelled && c.effectKey === 'steal_credibility_1'
      ).length;
      if (bonusCred > 0) {
        state.players.defense.credibility += bonusCred;
      }
      const drainCred = z.defense.filter(
        (c) => !c.cancelled && c.effectKey === 'drain_rival_cred_1'
      ).length;
      if (drainCred > 0) {
        state.players.prosecution.credibility = Math.max(0, state.players.prosecution.credibility - drainCred);
      }
    } else {
      z.winner = 'tie';
    }

    if (
      state.activeEvent?.effectKey === 'physical_draw_1' &&
      zone === 'physical' &&
      (z.winner === ROLES.PROSECUTION || z.winner === ROLES.DEFENSE)
    ) {
      const extra = state.players[z.winner].deck.splice(0, 1);
      state.players[z.winner].hand.push(...extra);
    }

    const winnerText =
      z.winner === 'tie' ? 'Empate' : `Gana ${ROLE_LABELS[z.winner]}`;
    state.logs.push(
      createLog(
        state.turn,
        `Resolución ${ZONE_LABELS[zone]}: Víctima (${z.prosecutionPower}) vs Acusado (${z.defensePower}) — ${winnerText}.`,
        'resolution'
      )
    );
  }

  let scaleDelta = 0;
  if (prosWins > defWins) {
    scaleDelta = prosWins === 3 ? 2 : 1;
  } else if (defWins > prosWins) {
    scaleDelta = defWins === 3 ? -2 : -1;
  }

  const prevScale = state.juryScale;
  state.juryScale = Math.max(SCALE_MIN, Math.min(SCALE_MAX, state.juryScale + scaleDelta));
  state.lastResolution = {
    turn: state.turn,
    scaleDelta,
    prosWins,
    defWins,
    prevScale,
    newScale: state.juryScale,
    objectionsTriggered
  };

  if (scaleDelta !== 0) {
    const side = scaleDelta > 0 ? ROLE_LABELS.prosecution : ROLE_LABELS.defense;
    const steps = Math.abs(scaleDelta);
    state.logs.push(
      createLog(
        state.turn,
        `La balanza se mueve ${steps} casilla${steps > 1 ? 's' : ''} hacia ${side} (Actual: ${state.juryScale > 0 ? `+${state.juryScale}` : state.juryScale}).`,
        'resolution'
      )
    );
  } else {
    state.logs.push(
      createLog(state.turn, 'Empate en zonas: la balanza permanece igual.', 'resolution')
    );
  }

  checkScaleVictory(state) || checkBankruptcy(state);
  return state;
}

function checkScaleVictory(state) {
  if (state.juryScale >= SCALE_MAX) {
    state.phase = PHASES.GAME_OVER;
    state.winner = ROLES.PROSECUTION;
    state.winReason = 'El Marcador de Jurado alcanzó +5 (Veredicto: Culpable).';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }
  if (state.juryScale <= SCALE_MIN) {
    state.phase = PHASES.GAME_OVER;
    state.winner = ROLES.DEFENSE;
    state.winReason = 'El Marcador de Jurado alcanzó -5 (Veredicto: Inocente).';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }
  return false;
}

export function castJuryVote(state, vote) {
  if (state.phase !== PHASES.RESOLUTION) {
    return { error: 'El Jurado solo puede votar durante la fase de resolución.' };
  }
  if (state.juryVote !== null) {
    return { error: 'El Jurado ya emitió su voto este turno.' };
  }
  if (![-1, 0, 1].includes(vote)) {
    return { error: 'Voto inválido.' };
  }

  state.juryVote = vote;
  if (vote !== 0) {
    state.juryScale = Math.max(SCALE_MIN, Math.min(SCALE_MAX, state.juryScale + vote));
  }

  const voteText =
    vote === 1
      ? 'a favor de la Defensa de la Víctima (+1)'
      : vote === -1
        ? 'a favor de la Defensa del Acusado (-1)'
        : 'Neutral (0)';
  state.logs.push(createLog(state.turn, `El Jurado emite su voto ${voteText}.`, 'resolution'));

  checkScaleVictory(state);
  return { ok: true };
}

export function judgeBreakTie(state, zone, favoredRole) {
  if (state.phase !== PHASES.RESOLUTION) {
    return { error: 'Solo se puede desempatar en fase de resolución.' };
  }
  if (state.judgeUsedTieBreak) {
    return { error: 'El Juez ya intervino este turno.' };
  }
  const z = state.zones[zone];
  if (!z || z.winner !== 'tie') {
    return { error: 'Esa zona no está empatada.' };
  }
  if (favoredRole !== ROLES.PROSECUTION && favoredRole !== ROLES.DEFENSE) {
    return { error: 'Rol inválido para desempate.' };
  }

  state.judgeUsedTieBreak = true;
  z.winner = favoredRole;
  const delta = favoredRole === ROLES.PROSECUTION ? 1 : -1;
  state.juryScale = Math.max(SCALE_MIN, Math.min(SCALE_MAX, state.juryScale + delta));

  state.logs.push(
    createLog(
      state.turn,
      `El Juez desempata ${ZONE_LABELS[zone]} a favor de ${ROLE_LABELS[favoredRole]} (${delta > 0 ? '+1' : '-1'}).`,
      'resolution'
    )
  );

  checkScaleVictory(state);
  return { ok: true };
}

export function advanceToNextTurn(state) {
  if (state.phase !== PHASES.RESOLUTION) {
    return { error: 'No se puede avanzar de turno en esta fase.' };
  }

  if (state.turn >= MAX_TURNS) {
    state.phase = PHASES.GAME_OVER;
    if (state.juryScale > 0) {
      state.winner = ROLES.PROSECUTION;
      state.winReason = `Fin del Turno ${MAX_TURNS}: La balanza favorece a la Defensa de la Víctima (+${state.juryScale}).`;
    } else if (state.juryScale < 0) {
      state.winner = ROLES.DEFENSE;
      state.winReason = `Fin del Turno ${MAX_TURNS}: La balanza favorece a la Defensa del Acusado (${state.juryScale}).`;
    } else {
      state.winner = 'draw';
      state.winReason = `Fin del Turno ${MAX_TURNS}: Empate absoluto en el jurado (0).`;
    }
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return { ok: true };
  }

  state.turn += 1;
  state.lastResolution = null;
  runPreparationPhase(state);
  return { ok: true };
}

export function runBotActions(state) {
  if (state.phase === PHASES.DISPUTE) {
    for (const role of [ROLES.PROSECUTION, ROLES.DEFENSE]) {
      if (!state.bots[role] || state.players[role].confirmed) continue;

      const player = state.players[role];
      const unrevealedClues = (state.caseFile?.clues || []).filter(
        (c) => !state.clueState[c.id]?.revealed
      );
      if (player.credibility >= 2 && unrevealedClues.length > 0 && Math.random() < 0.55) {
        const clue = unrevealedClues[Math.floor(Math.random() * unrevealedClues.length)];
        investigateClue(state, role, clue.id);
      }

      const handCopy = [...player.hand].sort((a, b) => b.poder - a.poder);
      let playedCount = 0;
      for (const card of handCopy) {
        if (playedCount >= 2) break;
        if (player.credibility < card.coste) continue;
        const targetZone =
          card.zonaTarget === 'any'
            ? ZONES[Math.floor(Math.random() * ZONES.length)]
            : card.zonaTarget;
        const res = playCardToZone(state, role, card.instanceId, targetZone);
        if (res.ok) playedCount += 1;
      }

      confirmTurn(state, role);
    }
  }

  if (state.phase === PHASES.RESOLUTION) {
    if (state.bots.jury && state.juryVote === null) {
      let totalPros = 0;
      let totalDef = 0;
      for (const z of Object.values(state.zones)) {
        totalPros += z.prosecutionPower;
        totalDef += z.defensePower;
      }
      const vote = totalPros > totalDef ? 1 : totalDef > totalPros ? -1 : 0;
      castJuryVote(state, vote);
    }

    if (state.phase === PHASES.RESOLUTION && state.bots.judge && !state.judgeUsedTieBreak) {
      const tiedZone = ZONES.find((zk) => state.zones[zk].winner === 'tie');
      if (tiedZone) {
        const clue = state.caseFile?.clues?.find((c) => c.zone === tiedZone);
        if (clue && state.clueState[clue.id]?.revealed) {
          judgeBreakTie(state, tiedZone, clue.favoredRole);
        }
      }
    }
  }

  return state;
}

export function sanitizeStateForRole(state, viewerRole) {
  const hideCardsInDispute = state.phase === PHASES.DISPUTE;

  const sanitizedZones = {};
  for (const zone of ZONES) {
    const z = state.zones[zone];
    sanitizedZones[zone] = {
      winner: z.winner,
      prosecutionPower: z.prosecutionPower,
      defensePower: z.defensePower,
      prosecution:
        hideCardsInDispute && viewerRole !== ROLES.PROSECUTION
          ? z.prosecution.map((c) => ({ instanceId: c.instanceId, hidden: true }))
          : z.prosecution,
      defense:
        hideCardsInDispute && viewerRole !== ROLES.DEFENSE
          ? z.defense.map((c) => ({ instanceId: c.instanceId, hidden: true }))
          : z.defense
    };
  }

  const sanitizedClues = (state.caseFile?.clues || []).map((c) => {
    const revealed = Boolean(state.clueState[c.id]?.revealed);
    return {
      id: c.id,
      zone: c.zone,
      title: c.title,
      surfaceHint: c.surfaceHint,
      revealed,
      secretTruth: revealed ? c.secretTruth : null,
      favoredRole: revealed ? c.favoredRole : null,
      bonusPower: revealed ? c.bonusPower : null
    };
  });

  return {
    turn: state.turn,
    phase: state.phase,
    juryScale: state.juryScale,
    caseFile: {
      ...state.caseFile,
      clues: sanitizedClues
    },
    clueState: state.clueState,
    activeEvent: state.activeEvent,
    juryVote: state.juryVote,
    judgeUsedTieBreak: state.judgeUsedTieBreak,
    bots: state.bots,
    players: {
      prosecution: {
        role: ROLES.PROSECUTION,
        credibility: state.players.prosecution.credibility,
        hand: viewerRole === ROLES.PROSECUTION ? state.players.prosecution.hand : [],
        handCount: state.players.prosecution.hand.length,
        deckCount: state.players.prosecution.deck.length,
        confirmed: state.players.prosecution.confirmed
      },
      defense: {
        role: ROLES.DEFENSE,
        credibility: state.players.defense.credibility,
        hand: viewerRole === ROLES.DEFENSE ? state.players.defense.hand : [],
        handCount: state.players.defense.hand.length,
        deckCount: state.players.defense.deck.length,
        confirmed: state.players.defense.confirmed
      }
    },
    zones: sanitizedZones,
    logs: state.logs,
    winner: state.winner,
    winReason: state.winReason,
    lastResolution: state.lastResolution
  };
}
