export const PROSECUTION_CARDS = [
  {
    id: 'pros_prueba_incriminatoria',
    nombre: 'Prueba Clave',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 5,
    descripcionEfecto: 'Prueba física directa de gran peso.'
  },
  {
    id: 'pros_huellas_dactilares',
    nombre: 'Rastro en Escena',
    coste: 1,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 3,
    descripcionEfecto: 'Indicio material encontrado en el lugar.'
  },
  {
    id: 'pros_registro_bancario',
    nombre: 'Móvil Oculto',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'any',
    poder: 4,
    effectKey: 'steal_credibility_1',
    descripcionEfecto: 'Si ganas la zona: +1 Credibilidad.'
  },
  {
    id: 'pros_informe_balistico',
    nombre: 'Peritaje Oficial',
    coste: 3,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 7,
    descripcionEfecto: 'Informe técnico contundente.'
  },
  {
    id: 'pros_testigo_directo',
    nombre: 'Testigo Presencial',
    coste: 2,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 5,
    descripcionEfecto: 'Vio al acusado en el momento clave.'
  },
  {
    id: 'pros_perito_forense',
    nombre: 'Experto de Sala',
    coste: 1,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'boost_allies_2',
    descripcionEfecto: '+2 Poder a tus otras cartas aquí.'
  },
  {
    id: 'pros_informante_clave',
    nombre: 'Confidente',
    coste: 0,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'draw_1_card',
    descripcionEfecto: 'Gratis. Robas 1 carta extra.'
  },
  {
    id: 'pros_precedente_supremo',
    nombre: 'Precedente Legal',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 4,
    effectKey: 'double_if_alone',
    descripcionEfecto: 'Doble poder (8) si está sola aquí.'
  },
  {
    id: 'pros_agravante_legal',
    nombre: 'Agravante Penal',
    coste: 1,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 3,
    effectKey: 'drain_rival_cred_1',
    descripcionEfecto: 'Si ganas la zona: rival -1 Cred.'
  },
  {
    id: 'pros_orden_allanamiento',
    nombre: 'Orden Judicial',
    coste: 0,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 2,
    descripcionEfecto: 'Valida pruebas sin gastar Credibilidad.'
  },
  {
    id: 'pros_objecion_irrelevante',
    nombre: '¡Objeción! Irrelevante',
    coste: 1,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 0,
    effectKey: 'cancel_highest',
    descripcionEfecto: 'Anula la carta rival más fuerte aquí.'
  },
  {
    id: 'pros_objecion_desacato',
    nombre: '¡Objeción! Desacato',
    coste: 2,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 1,
    effectKey: 'cancel_all_non_obj',
    descripcionEfecto: 'Anula todas las pruebas rivales aquí.'
  }
];

export const DEFENSE_CARDS = [
  {
    id: 'def_duda_razonable',
    nombre: 'Duda Razonable',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'any',
    poder: 4,
    effectKey: 'double_if_alone',
    descripcionEfecto: 'Doble poder (8) si está sola aquí.'
  },
  {
    id: 'def_cadena_rota',
    nombre: 'Custodia Rota',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 5,
    descripcionEfecto: 'Demuestra que la prueba fue alterada.'
  },
  {
    id: 'def_contra_peritaje',
    nombre: 'Contraperitaje',
    coste: 1,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 2,
    effectKey: 'boost_allies_2',
    descripcionEfecto: '+2 Poder a tus otras cartas aquí.'
  },
  {
    id: 'def_video_coartada',
    nombre: 'Prueba Exculpatoria',
    coste: 3,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 7,
    descripcionEfecto: 'Evidencia sólida a favor del acusado.'
  },
  {
    id: 'def_coartada_solidaria',
    nombre: 'Coartada Sólida',
    coste: 2,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 5,
    descripcionEfecto: 'Sitúa al acusado lejos del lugar.'
  },
  {
    id: 'def_testigo_caracter',
    nombre: 'Testigo Favorable',
    coste: 1,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 3,
    effectKey: 'steal_credibility_1',
    descripcionEfecto: 'Si ganas la zona: +1 Credibilidad.'
  },
  {
    id: 'def_vecino_observador',
    nombre: 'Vecino Atento',
    coste: 0,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'draw_1_card',
    descripcionEfecto: 'Gratis. Robas 1 carta extra.'
  },
  {
    id: 'def_vicio_forma',
    nombre: 'Vicio de Forma',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 5,
    descripcionEfecto: 'Fallo legal en la acusación.'
  },
  {
    id: 'def_presuncion_inocencia',
    nombre: 'Presunción Inocencia',
    coste: 1,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 3,
    effectKey: 'drain_rival_cred_1',
    descripcionEfecto: 'Si ganas la zona: rival -1 Cred.'
  },
  {
    id: 'def_habeas_corpus',
    nombre: 'Recurso de Amparo',
    coste: 0,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 2,
    descripcionEfecto: 'Defensa procesal gratuita.'
  },
  {
    id: 'def_objecion_inadmisible',
    nombre: '¡Objeción! Inadmisible',
    coste: 1,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 0,
    effectKey: 'cancel_highest',
    descripcionEfecto: 'Anula la carta rival más fuerte aquí.'
  },
  {
    id: 'def_objecion_nulidad',
    nombre: 'Nulidad Probatoria',
    coste: 2,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 1,
    effectKey: 'cancel_all_non_obj',
    descripcionEfecto: 'Anula todas las pruebas rivales aquí.'
  }
];

export function buildDeckForRole(role) {
  const baseCards = role === 'prosecution' ? PROSECUTION_CARDS : DEFENSE_CARDS;
  const deck = [];
  let copyIndex = 1;
  for (let repeat = 0; repeat < 2; repeat++) {
    for (const card of baseCards) {
      deck.push({
        ...card,
        instanceId: `${card.id}_${copyIndex++}`
      });
    }
  }
  return shuffleCards(deck);
}

export function shuffleCards(cards) {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
