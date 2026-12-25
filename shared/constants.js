export const ROLES = {
  PROSECUTION: 'prosecution',
  DEFENSE: 'defense',
  JURY: 'jury',
  JUDGE: 'judge'
};

export const ALL_ROLES = [
  ROLES.PROSECUTION,
  ROLES.DEFENSE,
  ROLES.JURY,
  ROLES.JUDGE
];

export const ROLE_LABELS = {
  prosecution: 'Defensa de la Víctima',
  defense: 'Defensa del Acusado',
  jury: 'Jurado',
  judge: 'Juez'
};

export const ROLE_DESCRIPTIONS = {
  prosecution: 'Acusación: presenta pruebas y testigos para lograr la condena (+5).',
  defense: 'Defensa: demuestra la duda razonable y coartadas para absolver (-5).',
  jury: 'Jurado: analiza las pruebas reveladas y vota la inclinación del veredicto.',
  judge: 'Juez: modera el tribunal, resuelve empates y dirige el avance de cada fase.'
};

export const ZONES = ['physical', 'witnesses', 'procedure'];

export const ZONE_LABELS = {
  physical: 'Pruebas Físicas',
  witnesses: 'Testigos',
  procedure: 'Leyes / Procedimiento'
};

export const PHASES = {
  WAITING: 'waiting',
  PREPARATION: 'preparation',
  DISPUTE: 'dispute',
  RESOLUTION: 'resolution',
  GAME_OVER: 'game_over'
};

export const MAX_TURNS = 6;
export const SCALE_MIN = -5;
export const SCALE_MAX = 5;
export const CREDIBILITY_PER_TURN = 2;
export const CARDS_PER_DRAW = 4;

export const COURT_EVENTS = [
  {
    id: 'evt_blackout',
    title: '¡Apagón en la Sala!',
    description: 'Todos reciben +1 de Credibilidad extra este turno.',
    effectKey: 'extra_cred_1'
  },
  {
    id: 'evt_press',
    title: '¡Prensa en Directo!',
    description: 'Quien gane Pruebas Físicas roba 1 carta extra.',
    effectKey: 'physical_draw_1'
  },
  {
    id: 'evt_nervous_witness',
    title: '¡Testigo Nervioso!',
    description: 'Las cartas en Testigos reciben +1 Poder este turno.',
    effectKey: 'witness_boost_1'
  }
];
