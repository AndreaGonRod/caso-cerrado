export const PROSECUTION_CARDS = [
  {
    id: 'pros_prueba_incriminatoria',
    nombre: 'Presentar Prueba Clave',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 5,
    descripcionEfecto: 'Aporta un indicio físico decisivo.'
  },
  {
    id: 'pros_huellas_dactilares',
    nombre: 'Señalar Rastro',
    coste: 1,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 3,
    descripcionEfecto: 'Destaca un detalle en la escena.'
  },
  {
    id: 'pros_registro_bancario',
    nombre: 'Exponer Móvil',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'any',
    poder: 4,
    effectKey: 'steal_credibility_1',
    descripcionEfecto: 'Si convences aquí: +1 Influencia.'
  },
  {
    id: 'pros_informe_balistico',
    nombre: 'Informe Pericial',
    coste: 3,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 7,
    descripcionEfecto: 'Prueba técnica irrefutable.'
  },
  {
    id: 'pros_testigo_directo',
    nombre: 'Llamar a Testigo',
    coste: 2,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 5,
    descripcionEfecto: 'Declara haber visto al acusado.'
  },
  {
    id: 'pros_perito_forense',
    nombre: 'Respaldo de Experto',
    coste: 1,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'boost_allies_2',
    descripcionEfecto: '+2 Impacto a tus otros alegatos aquí.'
  },
  {
    id: 'pros_informante_clave',
    nombre: 'Confidencia Rápida',
    coste: 0,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'draw_1_card',
    descripcionEfecto: 'Gratis. Prepara 1 acción extra.'
  },
  {
    id: 'pros_precedente_supremo',
    nombre: 'Citar Precedente',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 4,
    effectKey: 'double_if_alone',
    descripcionEfecto: 'Doble impacto (8) si va solo aquí.'
  },
  {
    id: 'pros_agravante_legal',
    nombre: 'Aplicar Agravante',
    coste: 1,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 3,
    effectKey: 'drain_rival_cred_1',
    descripcionEfecto: 'Si convences aquí: rival -1 Influencia.'
  },
  {
    id: 'pros_orden_allanamiento',
    nombre: 'Validar Orden',
    coste: 0,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 2,
    descripcionEfecto: 'Asegura el procedimiento sin coste.'
  },
  {
    id: 'pros_objecion_irrelevante',
    nombre: '¡Objeción! Irrelevante',
    coste: 1,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 0,
    effectKey: 'cancel_highest',
    descripcionEfecto: 'Anula el mayor argumento rival aquí.'
  },
  {
    id: 'pros_objecion_desacato',
    nombre: '¡Objeción! Desacato',
    coste: 2,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 1,
    effectKey: 'cancel_all_non_obj',
    descripcionEfecto: 'Anula todos los alegatos rivales aquí.'
  }
];

export const DEFENSE_CARDS = [
  {
    id: 'def_duda_razonable',
    nombre: 'Sembrar Duda Razonable',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'any',
    poder: 4,
    effectKey: 'double_if_alone',
    descripcionEfecto: 'Doble impacto (8) si va solo aquí.'
  },
  {
    id: 'def_cadena_rota',
    nombre: 'Impugnar Custodia',
    coste: 2,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 5,
    descripcionEfecto: 'Demuestra que la prueba se alteró.'
  },
  {
    id: 'def_contra_peritaje',
    nombre: 'Contraperitaje',
    coste: 1,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 2,
    effectKey: 'boost_allies_2',
    descripcionEfecto: '+2 Impacto a tus otros alegatos aquí.'
  },
  {
    id: 'def_video_coartada',
    nombre: 'Prueba Exculpatoria',
    coste: 3,
    tipo: 'evidencia',
    zonaTarget: 'physical',
    poder: 7,
    descripcionEfecto: 'Demostración física de inocencia.'
  },
  {
    id: 'def_coartada_solidaria',
    nombre: 'Presentar Coartada',
    coste: 2,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 5,
    descripcionEfecto: 'Sitúa al acusado lejos de la escena.'
  },
  {
    id: 'def_testigo_caracter',
    nombre: 'Testigo Favorable',
    coste: 1,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 3,
    effectKey: 'steal_credibility_1',
    descripcionEfecto: 'Si convences aquí: +1 Influencia.'
  },
  {
    id: 'def_vecino_observador',
    nombre: 'Declaración Espontánea',
    coste: 0,
    tipo: 'testigo',
    zonaTarget: 'witnesses',
    poder: 2,
    effectKey: 'draw_1_card',
    descripcionEfecto: 'Gratis. Prepara 1 acción extra.'
  },
  {
    id: 'def_vicio_forma',
    nombre: 'Denunciar Vicio Formal',
    coste: 2,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 5,
    descripcionEfecto: 'Señala un error grave del proceso.'
  },
  {
    id: 'def_presuncion_inocencia',
    nombre: 'Presunción de Inocencia',
    coste: 1,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 3,
    effectKey: 'drain_rival_cred_1',
    descripcionEfecto: 'Si convences aquí: rival -1 Influencia.'
  },
  {
    id: 'def_habeas_corpus',
    nombre: 'Recurso de Amparo',
    coste: 0,
    tipo: 'ley',
    zonaTarget: 'procedure',
    poder: 2,
    descripcionEfecto: 'Protección legal sin coste.'
  },
  {
    id: 'def_objecion_inadmisible',
    nombre: '¡Objeción! Inadmisible',
    coste: 1,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 0,
    effectKey: 'cancel_highest',
    descripcionEfecto: 'Anula el mayor argumento rival aquí.'
  },
  {
    id: 'def_objecion_nulidad',
    nombre: 'Pedir Nulidad',
    coste: 2,
    tipo: 'objecion',
    zonaTarget: 'any',
    poder: 1,
    effectKey: 'cancel_all_non_obj',
    descripcionEfecto: 'Anula todos los alegatos rivales aquí.'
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
