export const PROSECUTION_CARDS = [
  {
    id: 'pros_prueba_incriminatoria',
    nombre: 'Prueba Incriminatoria',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 5,
    descripcionEfecto: 'Evidencia forense irrefutable vinculada directamente al acusado.'
  },
  {
    id: 'pros_huellas_dactilares',
    nombre: 'Huellas en el Arma',
    coste: 1,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 3,
    descripcionEfecto: 'Registro dactiloscópico positivo en la escena del crimen.'
  },
  {
    id: 'pros_registro_bancario',
    nombre: 'Rastro Financiero',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'any',
    poder: 4,
    effectKey: 'steal_credibility_1',
    descripcionEfecto: 'Si ganas esta zona, obtienes +1 de Credibilidad para el próximo turno.'
  },
  {
    id: 'pros_informe_balistico',
    nombre: 'Informe Balístico',
    coste: 3,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 7,
    descripcionEfecto: 'Peritaje de alto impacto que domina la mesa de pruebas físicas.'
  },
  {
    id: 'pros_testigo_directo',
    nombre: 'Testigo Directo',
    coste: 2,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 5,
    descripcionEfecto: 'Declaración presencial que sitúa al acusado en el lugar de los hechos.'
  },
  {
    id: 'pros_perito_forense',
    nombre: 'Perito Forense',
    coste: 1,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'boost_allies_2',
    descripcionEfecto: 'Corrobora pruebas: otorga +2 de poder a tus otras cartas en esta zona.'
  },
  {
    id: 'pros_informante_clave',
    nombre: 'Informante Clave',
    coste: 0,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'draw_1_card',
    descripcionEfecto: 'Declaración rápida sin coste. Si no es anulada, robas 1 carta extra.'
  },
  {
    id: 'pros_precedente_supremo',
    nombre: 'Precedente del Supremo',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 4,
    effectKey: 'double_if_alone',
    descripcionEfecto: 'Golpe de efecto: duplica su poder (8) si es tu única carta en la zona.'
  },
  {
    id: 'pros_agravante_legal',
    nombre: 'Agravante Procesal',
    coste: 1,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 3,
    effectKey: 'drain_rival_cred_1',
    descripcionEfecto: 'Si ganas esta zona, la Defensa pierde 1 de Credibilidad.'
  },
  {
    id: 'pros_orden_allanamiento',
    nombre: 'Orden de Registro Válida',
    coste: 0,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 2,
    descripcionEfecto: 'Valida la cadena de custodia sin consumir credibilidad.'
  },
  {
    id: 'pros_objecion_irrelevante',
    nombre: 'Objeción por Irrelevante',
    coste: 1,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 0,
    effectKey: 'cancel_highest',
    descripcionEfecto: 'Anula la carta rival de mayor poder en esta zona durante la revelación.'
  },
  {
    id: 'pros_objecion_desacato',
    nombre: 'Objeción por Desacato',
    coste: 2,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 1,
    effectKey: 'cancel_all_non_obj',
    descripcionEfecto: 'Anula todas las pruebas y testigos rivales en esta zona.'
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
    descripcionEfecto: 'Argumento central: duplica su poder (8) si es tu única carta en la zona.'
  },
  {
    id: 'def_cadena_rota',
    nombre: 'Cadena de Custodia Rota',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 5,
    descripcionEfecto: 'Demuestra contaminación o manejo irregular de la evidencia física.'
  },
  {
    id: 'def_contra_peritaje',
    nombre: 'Contraperitaje Independiente',
    coste: 1,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 2,
    effectKey: 'boost_allies_2',
    descripcionEfecto: 'Refuerza tu defensa: otorga +2 de poder a tus otras cartas en esta zona.'
  },
  {
    id: 'def_video_coartada',
    nombre: 'Registro de Seguridad',
    coste: 3,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 7,
    descripcionEfecto: 'Grabación verificada con marca temporal exculpatoria.'
  },
  {
    id: 'def_coartada_solidaria',
    nombre: 'Coartada Solidaria',
    coste: 2,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 5,
    descripcionEfecto: 'Testigo de respaldo que confirma la presencia del acusado en otro lugar.'
  },
  {
    id: 'def_testigo_caracter',
    nombre: 'Testigo de Buena Conducta',
    coste: 1,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 3,
    effectKey: 'steal_credibility_1',
    descripcionEfecto: 'Si ganas esta zona, obtienes +1 de Credibilidad para el próximo turno.'
  },
  {
    id: 'def_vecino_observador',
    nombre: 'Vecino Observador',
    coste: 0,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'draw_1_card',
    descripcionEfecto: 'Declaración espontánea sin coste. Si no es anulada, robas 1 carta extra.'
  },
  {
    id: 'def_vicio_forma',
    nombre: 'Vicio de Forma',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 5,
    descripcionEfecto: 'Irregularidad procesal que inclina la balanza en procedimiento.'
  },
  {
    id: 'def_presuncion_inocencia',
    nombre: 'Presunción de Inocencia',
    coste: 1,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 3,
    effectKey: 'drain_rival_cred_1',
    descripcionEfecto: 'Si ganas esta zona, la Acusación pierde 1 de Credibilidad.'
  },
  {
    id: 'def_habeas_corpus',
    nombre: 'Recurso de Amparo',
    coste: 0,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 2,
    descripcionEfecto: 'Protección procesal inmediata sin coste de credibilidad.'
  },
  {
    id: 'def_objecion_inadmisible',
    nombre: 'Objeción por Inadmisible',
    coste: 1,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 0,
    effectKey: 'cancel_highest',
    descripcionEfecto: 'Anula la carta rival de mayor poder en esta zona durante la revelación.'
  },
  {
    id: 'def_objecion_nulidad',
    nombre: 'Nulidad Probatoria',
    coste: 2,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 1,
    effectKey: 'cancel_all_non_obj',
    descripcionEfecto: 'Anula todas las pruebas y testigos rivales en esta zona.'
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
