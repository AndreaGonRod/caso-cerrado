import {
  MAX_TURNS,
  PHASES,
  ROLE_LABELS,
  ROLES,
  SCALE_MAX,
  SCALE_MIN
} from './constants.js';
import { PRESET_CASES } from './cases.js';

let logCounter = 1;

const PRESET_CLUE_ORDER = {
  case_opera: ['clue_camaras', 'clue_guantes', 'clue_seguro'],
  case_tupper: ['clue_micro', 'clue_migas', 'clue_corbata'],
  case_loro: ['clue_audio', 'clue_pipas', 'clue_caja'],
  case_muelle: ['clue_tarjeta', 'clue_tenazas', 'clue_poliza'],
  case_karaoke: ['clue_cable', 'clue_decibelios', 'clue_playlist']
};

function getLinkedClue(caseFile, turn) {
  const clues = caseFile?.clues || [];
  if (!clues.length) return null;
  const preferredOrder = PRESET_CLUE_ORDER[caseFile.id];
  const preferredId = preferredOrder?.[(turn - 1) % preferredOrder.length];
  return clues.find((clue) => clue.id === preferredId) || clues[(turn - 1) % clues.length];
}

function createLog(turn, text, type = 'info') {
  return {
    id: `log_${Date.now()}_${logCounter++}`,
    turn,
    text,
    type
  };
}

function buildClueState(caseFile) {
  const clueState = {};
  for (const clue of caseFile.clues || []) {
    clueState[clue.id] = { revealed: false, investigatedBy: null, revealedTurn: null };
  }
  return clueState;
}

function getSceneForTurn(caseFile, turn) {
  const scenes = caseFile?.scenes || [];
  if (scenes.length === 0) return null;
  const clues = caseFile.clues || [];
  const linkedClue = getLinkedClue(caseFile, turn);
  const linkClue = (scene) => ({
    ...scene,
    clueId: linkedClue?.id || null
  });
  if (turn <= scenes.length) return linkClue(scenes[turn - 1]);

  const followUpIndex = turn - scenes.length - 1;
  const clue = linkedClue;
  const clueTitle = clue?.title || 'el indicio principal';
  const clueHint = clue?.hint || 'la evidencia recogida';
  const accused = caseFile.accused || 'la persona acusada';
  const victim = caseFile.victim || 'la parte demandante';
  const summary = caseFile.summary || 'los hechos del caso';
  const openingWitness = scenes[0]?.witness || 'el testigo principal';

  const followUps = [
    {
      witness: 'Perito complementario',
      avatar: '🔎',
      statement: `«Volvemos sobre “${clueTitle}”: ${clueHint} ¿Qué demuestra realmente sobre ${accused}?»`,
      prosecutionActions: [
        { id: 'f1p1', label: 'Conectar el hallazgo', detail: `Relaciona “${clueTitle}” con la versión de ${victim}.`, impact: 2, type: 'evidence' },
        { id: 'f1p2', label: 'Reforzar la cronología', detail: 'Insiste en que la secuencia de los hechos señala al acusado.', impact: 1, type: 'argument' }
      ],
      defenseActions: [
        { id: 'f1d1', label: 'Cuestionar el indicio', detail: `Pide demostrar que “${clueTitle}” identifica a ${accused}.`, impact: 2, type: 'contradiction' },
        { id: 'f1d2', label: 'Objeción: inferencia apresurada', detail: 'Una coincidencia por sí sola no prueba quién cometió el hecho.', impact: 1, type: 'objection' }
      ]
    },
    {
      witness: 'Testigo de contexto',
      avatar: '🗣️',
      statement: `«Sobre ${summary} todavía hay detalles que no encajan del todo.»`,
      prosecutionActions: [
        { id: 'f2p1', label: 'Aclarar el contexto', detail: `Explica cómo encaja “${clueTitle}” en el caso.`, impact: 2, type: 'argument' },
        { id: 'f2p2', label: 'Pedir que conste la prueba', detail: 'Vuelve a poner el hallazgo central ante el jurado.', impact: 1, type: 'evidence' }
      ],
      defenseActions: [
        { id: 'f2d1', label: 'Señalar una alternativa', detail: 'Presenta otra explicación compatible con los hechos.', impact: 2, type: 'contradiction' },
        { id: 'f2d2', label: 'Objeción: falta contexto', detail: 'El testimonio omite información necesaria para concluir.', impact: 1, type: 'objection' }
      ]
    },
    {
      witness: `Contrainterrogatorio de ${openingWitness}`,
      avatar: '⚡',
      statement: '«Al revisar mi declaración, hay un detalle que quiero precisar ante el tribunal.»',
      prosecutionActions: [
        { id: 'f3p1', label: 'Aclarar la declaración', detail: `Reafirma el testimonio sobre ${accused}.`, impact: 2, type: 'evidence' },
        { id: 'f3p2', label: 'Presionar por una respuesta', detail: 'Exige una explicación concreta de la contradicción.', impact: 1, type: 'argument' }
      ],
      defenseActions: [
        { id: 'f3d1', label: 'Exhibir la contradicción', detail: 'Compara la declaración con el resto del expediente.', impact: 2, type: 'contradiction' },
        { id: 'f3d2', label: 'Objeción: pregunta capciosa', detail: 'Impide que una pregunta sugiera la respuesta.', impact: 1, type: 'objection' }
      ]
    },
    {
      witness: 'Alegatos finales',
      avatar: '⚖️',
      statement: `«La vista oral llega a su fin. El tribunal debe decidir qué versión explica mejor: ${summary}»`,
      prosecutionActions: [
        { id: 'f4p1', label: 'Pedir veredicto de culpabilidad', detail: `La acusación sostiene que ${accused} es responsable.`, impact: 2, type: 'argument' },
        { id: 'f4p2', label: 'Sintetizar los indicios', detail: 'Resume cómo las pruebas sostienen la acusación.', impact: 2, type: 'evidence' }
      ],
      defenseActions: [
        { id: 'f4d1', label: 'Invocar duda razonable', detail: `La evidencia no descarta otra explicación para ${accused}.`, impact: 2, type: 'contradiction' },
        { id: 'f4d2', label: 'Pedir absolución', detail: `Solicita un veredicto favorable a ${accused}.`, impact: 1, type: 'argument' }
      ]
    }
  ];

  return followUps[followUpIndex] ? linkClue(followUps[followUpIndex]) : null;
}

export function createInitialGameState(customCase = null) {
  const caseFile = customCase || PRESET_CASES[0];
  return {
    turn: 1,
    phase: PHASES.WAITING,
    juryScale: 0,
    caseFile,
    clueState: buildClueState(caseFile),
    currentScene: getSceneForTurn(caseFile, 1),
    juryVote: null,
    judgeUsedTieBreak: false,
    judgeInvestigatedThisTurn: false,
    bots: {
      prosecution: false,
      defense: false,
      jury: false,
      judge: false
    },
    players: {
      prosecution: {
        role: ROLES.PROSECUTION,
        selectedActionId: null,
        confirmed: false,
        investigatedThisTurn: false
      },
      defense: {
        role: ROLES.DEFENSE,
        selectedActionId: null,
        confirmed: false,
        investigatedThisTurn: false
      }
    },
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
    createLog(1, `Se abre la vista oral: "${chosenCase.title}" (${chosenCase.victim} vs ${chosenCase.accused}).`, 'info')
  );
  return runPreparationPhase(next);
}

export function runPreparationPhase(state) {
  state.phase = PHASES.DISPUTE;
  state.currentScene = getSceneForTurn(state.caseFile, state.turn);
  state.juryVote = null;
  state.judgeUsedTieBreak = false;
  state.judgeInvestigatedThisTurn = false;

  for (const role of [ROLES.PROSECUTION, ROLES.DEFENSE]) {
    state.players[role].selectedActionId = null;
    state.players[role].confirmed = false;
    state.players[role].investigatedThisTurn = false;
  }

  if (state.currentScene) {
    state.logs.push(
      createLog(
        state.turn,
        `Turno ${state.turn}: Declara ${state.currentScene.witness} — ${state.currentScene.statement}`,
        'info'
      )
    );
  }

  return state;
}

export function investigateClue(state, role, clueId) {
  if (state.phase !== PHASES.DISPUTE) {
    return { error: 'Solo puedes investigar pistas durante el interrogatorio.' };
  }
  const clue = state.caseFile?.clues?.find((c) => c.id === clueId);
  if (!clue) {
    return { error: 'Pista no encontrada.' };
  }
  const status = state.clueState[clueId];
  if (!status || status.revealed) {
    return { error: 'Esta pista ya fue investigada.' };
  }

  if (role === ROLES.PROSECUTION || role === ROLES.DEFENSE) {
    const player = state.players[role];
    if (player.confirmed) return { error: 'Ya presentaste tu alegato.' };
    if (player.investigatedThisTurn) {
      return { error: 'Solo puedes investigar 1 pista por turno.' };
    }
    player.investigatedThisTurn = true;
  } else if (role === ROLES.JUDGE) {
    if (state.judgeInvestigatedThisTurn) {
      return { error: 'El Juez solo puede ordenar 1 peritaje por turno.' };
    }
    state.judgeInvestigatedThisTurn = true;
  } else {
    return { error: 'Tu rol no puede investigar directamente.' };
  }

  status.revealed = true;
  status.investigatedBy = role;
  status.revealedTurn = state.turn;

  state.logs.push(
    createLog(
      state.turn,
      `Se incorpora al expediente «${clue.title}»: ${clue.secret} Favorece a ${ROLE_LABELS[clue.favoredRole]}.`,
      'resolution'
    )
  );

  return { ok: true, clue };
}

export function chooseAction(state, role, actionId) {
  if (state.phase !== PHASES.DISPUTE) {
    return { error: 'No estamos en fase de debate.' };
  }
  if (role !== ROLES.PROSECUTION && role !== ROLES.DEFENSE) {
    return { error: 'Solo las defensas presentan alegatos.' };
  }
  const player = state.players[role];
  if (player.confirmed) {
    return { error: 'Ya elegiste tu acción este turno.' };
  }

  const available =
    role === ROLES.PROSECUTION
      ? state.currentScene?.prosecutionActions || []
      : state.currentScene?.defenseActions || [];

  const action = available.find((a) => a.id === actionId);
  if (!action) {
    return { error: 'Acción no válida para esta escena.' };
  }

  player.selectedActionId = actionId;
  player.confirmed = true;

  state.logs.push(
    createLog(state.turn, `${ROLE_LABELS[role]} ha preparado su intervención.`, 'action')
  );

  if (state.players.prosecution.confirmed && state.players.defense.confirmed) {
    resolveTurn(state);
    return { ok: true, resolved: true };
  }

  return { ok: true, resolved: false };
}

export function resolveTurn(state) {
  state.phase = PHASES.RESOLUTION;
  const scene = state.currentScene;

  const prosAction = (scene?.prosecutionActions || []).find(
    (a) => a.id === state.players.prosecution.selectedActionId
  );
  const defAction = (scene?.defenseActions || []).find(
    (a) => a.id === state.players.defense.selectedActionId
  );

  let prosScore = prosAction?.impact || 0;
  let defScore = defAction?.impact || 0;

  if (prosAction?.type === 'objection' && defAction?.type !== 'objection') {
    defScore = Math.max(0, defScore - 1);
  }
  if (defAction?.type === 'objection' && prosAction?.type !== 'objection') {
    prosScore = Math.max(0, prosScore - 1);
  }

  const linkedClue = (state.caseFile?.clues || []).find((clue) => clue.id === scene?.clueId);
  const linkedClueRevealed = Boolean(linkedClue && state.clueState[linkedClue.id]?.revealed);
  const prosClueBonus = linkedClueRevealed && linkedClue.favoredRole === ROLES.PROSECUTION ? 1 : 0;
  const defClueBonus = linkedClueRevealed && linkedClue.favoredRole === ROLES.DEFENSE ? 1 : 0;

  prosScore += prosClueBonus;
  defScore += defClueBonus;

  let scaleDelta = 0;
  let winner = 'tie';
  if (prosScore > defScore) {
    winner = ROLES.PROSECUTION;
    scaleDelta = prosScore - defScore >= 2 ? 2 : 1;
  } else if (defScore > prosScore) {
    winner = ROLES.DEFENSE;
    scaleDelta = defScore - prosScore >= 2 ? -2 : -1;
  }

  const prevScale = state.juryScale;
  state.juryScale = Math.max(SCALE_MIN, Math.min(SCALE_MAX, state.juryScale + scaleDelta));

  state.lastResolution = {
    turn: state.turn,
    witness: scene?.witness || '',
    prosecutionAction: prosAction || null,
    defenseAction: defAction || null,
    prosScore,
    defScore,
    prosClueBonus,
    defClueBonus,
    linkedClue: linkedClue ? { id: linkedClue.id, title: linkedClue.title, favoredRole: linkedClue.favoredRole, revealed: linkedClueRevealed } : null,
    winner,
    scaleDelta,
    prevScale,
    newScale: state.juryScale
  };

  if (prosAction) {
    state.logs.push(
      createLog(state.turn, `Defensa de la Víctima: "${prosAction.label}" — ${prosAction.detail}`, 'action')
    );
  }
  if (defAction) {
    state.logs.push(
      createLog(state.turn, `Defensa del Acusado: "${defAction.label}" — ${defAction.detail}`, 'action')
    );
  }

  if (winner === 'tie') {
    state.logs.push(createLog(state.turn, 'Empate en el estrado: el juez puede desempatar y el jurado aún debe votar.', 'resolution'));
  } else {
    state.logs.push(
      createLog(state.turn, `Convence ${ROLE_LABELS[winner]}. La balanza se inclina a su favor.`, 'resolution')
    );
  }

  return state;
}

function checkScaleVictory(state) {
  if (state.juryScale >= SCALE_MAX) {
    state.phase = PHASES.GAME_OVER;
    state.winner = ROLES.PROSECUTION;
    state.winReason = 'La balanza llegó al extremo CULPABLE.';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }
  if (state.juryScale <= SCALE_MIN) {
    state.phase = PHASES.GAME_OVER;
    state.winner = ROLES.DEFENSE;
    state.winReason = 'La balanza llegó al extremo INOCENTE.';
    state.logs.push(createLog(state.turn, state.winReason, 'victory'));
    return true;
  }
  return false;
}

export function castJuryVote(state, vote) {
  if (state.phase !== PHASES.RESOLUTION) {
    return { error: 'El Jurado vota al finalizar el testimonio.' };
  }
  if (state.juryVote !== null) {
    return { error: 'El Jurado ya votó en este turno.' };
  }
  if (![-1, 0, 1].includes(vote)) {
    return { error: 'Voto inválido.' };
  }

  state.juryVote = vote;
  if (vote !== 0) {
    state.juryScale = Math.max(SCALE_MIN, Math.min(SCALE_MAX, state.juryScale + vote));
  }

  const voteText = vote === 1 ? 'Culpable' : vote === -1 ? 'Inocente' : 'Neutral';
  state.logs.push(createLog(state.turn, `El Jurado vota: ${voteText}.`, 'resolution'));

  return { ok: true };
}

export function judgeBreakTie(state, favoredRole) {
  if (state.phase !== PHASES.RESOLUTION) {
    return { error: 'Solo se puede desempatar en resolución.' };
  }
  if (state.judgeUsedTieBreak) {
    return { error: 'El Juez ya intervino en este turno.' };
  }
  if (state.lastResolution?.winner !== 'tie') {
    return { error: 'Este turno no terminó en empate.' };
  }
  if (favoredRole !== ROLES.PROSECUTION && favoredRole !== ROLES.DEFENSE) {
    return { error: 'Rol inválido.' };
  }

  state.judgeUsedTieBreak = true;
  state.lastResolution.winner = favoredRole;
  const delta = favoredRole === ROLES.PROSECUTION ? 1 : -1;
  state.juryScale = Math.max(SCALE_MIN, Math.min(SCALE_MAX, state.juryScale + delta));

  state.logs.push(
    createLog(
      state.turn,
      `El Juez desempata a favor de ${ROLE_LABELS[favoredRole]}.`,
      'resolution'
    )
  );

  return { ok: true };
}

export function advanceToNextTurn(state) {
  if (state.phase !== PHASES.RESOLUTION) {
    return { error: 'No se puede avanzar de turno en esta fase.' };
  }

  if (state.juryVote === null && !state.bots.jury) {
    return { error: 'El jurado debe votar antes de continuar.' };
  }

  if (checkScaleVictory(state)) return { ok: true };

  if (state.turn >= MAX_TURNS) {
    state.phase = PHASES.GAME_OVER;
    if (state.juryScale > 0) {
      state.winner = ROLES.PROSECUTION;
      state.winReason = `Fin del juicio: la balanza se inclina hacia CULPABLE.`;
    } else if (state.juryScale < 0) {
      state.winner = ROLES.DEFENSE;
      state.winReason = `Fin del juicio: la balanza se inclina hacia INOCENTE.`;
    } else {
      state.winner = 'draw';
      state.winReason = `Fin del juicio: la balanza termina en equilibrio.`;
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

      const unrevealed = (state.caseFile?.clues || []).filter(
        (c) => !state.clueState[c.id]?.revealed
      );
      if (unrevealed.length > 0 && Math.random() < 0.5) {
        const clue = unrevealed[Math.floor(Math.random() * unrevealed.length)];
        investigateClue(state, role, clue.id);
      }

      const actions =
        role === ROLES.PROSECUTION
          ? state.currentScene?.prosecutionActions || []
          : state.currentScene?.defenseActions || [];

      if (actions.length > 0) {
        const pick = actions[Math.floor(Math.random() * actions.length)];
        chooseAction(state, role, pick.id);
      }
    }
  }

  if (state.phase === PHASES.RESOLUTION) {
    if (state.bots.jury && state.juryVote === null) {
      const w = state.lastResolution?.winner;
      const vote = w === ROLES.PROSECUTION ? 1 : w === ROLES.DEFENSE ? -1 : 0;
      castJuryVote(state, vote);
    }

    if (
      state.phase === PHASES.RESOLUTION &&
      state.bots.judge &&
      !state.judgeUsedTieBreak &&
      state.lastResolution?.winner === 'tie'
    ) {
      const pick = Math.random() < 0.5 ? ROLES.PROSECUTION : ROLES.DEFENSE;
      judgeBreakTie(state, pick);
    }
  }

  return state;
}

export function sanitizeStateForRole(state, viewerRole) {
  const hideChoice = state.phase === PHASES.DISPUTE;

  const sanitizedClues = (state.caseFile?.clues || []).map((c) => {
    const revealed = Boolean(state.clueState[c.id]?.revealed);
    return {
      id: c.id,
      title: c.title,
      hint: c.hint,
      revealed,
      secret: revealed ? c.secret : null,
      favoredRole: revealed ? c.favoredRole : null,
      activeThisTurn: state.currentScene?.clueId === c.id && revealed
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
    currentScene: state.currentScene,
    clueState: state.clueState,
    juryVote: state.juryVote,
    judgeUsedTieBreak: state.judgeUsedTieBreak,
    judgeInvestigatedThisTurn: state.judgeInvestigatedThisTurn,
    bots: state.bots,
    players: {
      prosecution: {
        role: ROLES.PROSECUTION,
        confirmed: state.players.prosecution.confirmed,
        investigatedThisTurn: state.players.prosecution.investigatedThisTurn,
        selectedActionId:
          !hideChoice || viewerRole === ROLES.PROSECUTION
            ? state.players.prosecution.selectedActionId
            : null
      },
      defense: {
        role: ROLES.DEFENSE,
        confirmed: state.players.defense.confirmed,
        investigatedThisTurn: state.players.defense.investigatedThisTurn,
        selectedActionId:
          !hideChoice || viewerRole === ROLES.DEFENSE
            ? state.players.defense.selectedActionId
            : null
      }
    },
    logs: state.logs,
    winner: state.winner,
    winReason: state.winReason,
    lastResolution: state.lastResolution
  };
}
