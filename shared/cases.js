export const PRESET_CASES = [
  {
    id: 'case_opera',
    tone: 'serio',
    title: 'El Collar de la Ópera',
    victim: 'Condesa Sofía Valenti',
    accused: 'Víctor Moretti (Restaurador)',
    summary: 'El collar de diamantes desapareció del camerino durante el segundo acto.',
    scenes: [
      {
        witness: 'Acomodador del Teatro',
        avatar: '🎩',
        statement: '«Vi a alguien salir corriendo del camerino justo cuando empezó el segundo acto.»',
        prosecutionActions: [
          { id: 'p1', label: 'Acusar fuga de Moretti', detail: 'Señala que Moretti conocía los pasillos.', impact: 2, type: 'argument' },
          { id: 'p2', label: 'Pedir registro de llaves', detail: 'Solo el personal técnico tenía copia.', impact: 1, type: 'evidence' }
        ],
        defenseActions: [
          { id: 'd1', label: 'Mostrar cámaras del vestíbulo', detail: 'Moretti discutía con el director a esa hora.', impact: 2, type: 'contradiction' },
          { id: 'd2', label: 'Cuestionar la iluminación', detail: 'El pasillo estaba a oscuras; pudo ser cualquiera.', impact: 1, type: 'argument' }
        ]
      },
      {
        witness: 'Perito Forense',
        avatar: '🔬',
        statement: '«Hallamos unos guantes talla M manchados de barniz junto a la trampilla.»',
        prosecutionActions: [
          { id: 'p3', label: 'Vincular barniz al taller', detail: 'Es el mismo barniz que usa Moretti.', impact: 2, type: 'evidence' },
          { id: 'p4', label: '¡Objeción! Intento de ocultación', detail: 'Anula la excusa de la defensa.', impact: 1, type: 'objection' }
        ],
        defenseActions: [
          { id: 'd3', label: '¡Contradicción! Talla de guantes', detail: 'Moretti usa talla XL; esos guantes no le caben.', impact: 2, type: 'contradiction' },
          { id: 'd4', label: 'Denunciar cadena de custodia', detail: 'Seguridad tocó los guantes sin permiso.', impact: 2, type: 'objection' }
        ]
      },
      {
        witness: 'Condesa Valenti',
        avatar: '💎',
        statement: '«Dejé el collar sobre el tocador antes de salir a saludar al palco real.»',
        prosecutionActions: [
          { id: 'p5', label: 'Subrayar el móvil económico', detail: 'Moretti tenía deudas de taller.', impact: 2, type: 'argument' },
          { id: 'p6', label: 'Citar precedente de robo interno', detail: 'Exige condena ejemplar.', impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd5', label: 'Mostrar póliza de seguro duplicada', detail: 'La Condesa cobró un seguro sospechoso.', impact: 2, type: 'contradiction' },
          { id: 'd6', label: 'Invocar Duda Razonable', detail: 'No hay huellas ni collar en poder del acusado.', impact: 2, type: 'argument' }
        ]
      }
    ],
    clues: [
      {
        id: 'clue_guantes',
        title: 'Guantes talla M',
        hint: 'Encontrados en la trampilla.',
        secret: 'Moretti calza guantes XL: alguien más los dejó allí para culparle.',
        favoredRole: 'defense'
      },
      {
        id: 'clue_camaras',
        title: 'Cinta del Vestíbulo',
        hint: 'Grabación del segundo acto.',
        secret: 'Muestra a Moretti lejos del camerino, pero nervioso mirando su reloj.',
        favoredRole: 'prosecution'
      },
      {
        id: 'clue_seguro',
        title: 'Póliza de la Condesa',
        hint: 'Documento financiero reciente.',
        secret: 'La Condesa amplió el seguro del collar 48 horas antes del estreno.',
        favoredRole: 'defense'
      }
    ]
  },
  {
    id: 'case_tupper',
    tone: 'absurdo',
    title: 'El Misterio del Tupper Desaparecido',
    victim: 'Laura (Marketing)',
    accused: 'Becario Lucas',
    summary: 'Las croquetas caseras de la abuela de Laura desaparecieron de la nevera común a las 13:17.',
    scenes: [
      {
        witness: 'El de Sistemas',
        avatar: '💻',
        statement: '«Oí el microondas hacer "¡DING!" a las 13:17 y vi a alguien salir con un tenedor.»',
        prosecutionActions: [
          { id: 'p1', label: 'Señalar al único becario en planta', detail: 'Lucas estaba justo al lado de la cocina.', impact: 2, type: 'evidence' },
          { id: 'p2', label: 'Mostrar horario de fichaje', detail: 'Lucas no salió a comer fuera.', impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd1', label: '¡Contradicción! Gafas olvidadas', detail: 'El de Sistemas no llevaba gafas y no distingue caras.', impact: 2, type: 'contradiction' },
          { id: 'd2', label: 'Presentar ticket de bocadillo', detail: 'Lucas compró una empanadilla en el bar.', impact: 2, type: 'evidence' }
        ]
      },
      {
        witness: 'Laura (Víctima)',
        avatar: '🍱',
        statement: '«¡El tupper tenía un Post-it gigante que decía "NO TOCAR - PELIGRO DE MUERTE"!»',
        prosecutionActions: [
          { id: 'p3', label: 'Exigir agravante por alevosía', detail: 'Ignoró una advertencia escrita.', impact: 2, type: 'argument' },
          { id: 'p4', label: '¡Objeción! Hambre no es excusa', detail: 'Anula cualquier coartada gastronómica.', impact: 1, type: 'objection' }
        ],
        defenseActions: [
          { id: 'd3', label: 'Analizar migas del teclado', detail: 'Son de atún, no de croqueta de jamón.', impact: 2, type: 'contradiction' },
          { id: 'd4', label: 'Alegar legítima defensa calórica', detail: 'El becario no había cobrado aún.', impact: 1, type: 'argument' }
        ]
      },
      {
        witness: 'Director de RR.HH.',
        avatar: '👔',
        statement: '«La nevera de la oficina es territorio sin ley, pero la paz laboral está en juego.»',
        prosecutionActions: [
          { id: 'p5', label: 'Pedir restitución de croquetas', detail: 'Sentar precedente contra robos de nevera.', impact: 2, type: 'argument' },
          { id: 'p6', label: 'Presentar servilleta sospechosa', detail: 'Hallada en la papelera de Lucas.', impact: 1, type: 'evidence' }
        ],
        defenseActions: [
          { id: 'd5', label: '¡Objeción! Falta el cuerpo del delito', detail: 'El tupper vacío jamás apareció.', impact: 2, type: 'objection' },
          { id: 'd6', label: 'Señalar al Director', detail: 'Tiene manchas de bechamel en la corbata.', impact: 2, type: 'contradiction' }
        ]
      }
    ],
    clues: [
      {
        id: 'clue_migas',
        title: 'Migas en el Teclado',
        hint: 'Restos crujientes junto al ratón.',
        secret: 'Análisis de sabor: atún con tomate, incompatible con croquetas de jamón.',
        favoredRole: 'defense'
      },
      {
        id: 'clue_micro',
        title: 'Registro del Microondas',
        hint: 'Contador de usos de cocina.',
        secret: 'El microondas se usó 4 minutos a máxima potencia a las 13:15.',
        favoredRole: 'prosecution'
      },
      {
        id: 'clue_corbata',
        title: 'Corbata sospechosa',
        hint: 'Mancha blanca en la sala de juntas.',
        secret: 'El Director de RR.HH. almorzó croquetas misteriosas sin traer tupper.',
        favoredRole: 'defense'
      }
    ]
  },
  {
    id: 'case_loro',
    tone: 'absurdo',
    title: 'El Loro Chivato de Villa Sol',
    victim: 'Don Ernesto',
    accused: 'Loro "Capitán" y su dueño',
    summary: 'El loro aprendió a gritar el PIN de la caja fuerte delante de todo el vecindario.',
    scenes: [
      {
        witness: 'Vecina del 3ºB',
        avatar: '👵',
        statement: '«¡El pájaro no paraba de gritar "1-2-3-4 dame pipas" desde el balcón!»',
        prosecutionActions: [
          { id: 'p1', label: 'Reproducir audio de WhatsApp', detail: 'Coincide exactamente con el PIN bancario.', impact: 2, type: 'evidence' },
          { id: 'p2', label: 'Acusar espionaje acústico', detail: 'El dueño entrenó al loro.', impact: 2, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd1', label: '¡Contradicción! Ernesto canta en la ducha', detail: 'Don Ernesto repetía su PIN a voces cada mañana.', impact: 2, type: 'contradiction' },
          { id: 'd2', label: '¡Objeción! Un loro no tiene dolo', detail: 'El código civil excluye a las aves.', impact: 2, type: 'objection' }
        ]
      },
      {
        witness: 'Loro "Capitán"',
        avatar: '🦜',
        statement: '«¡Pío! ¡1-2-3-4! ¡Quiero pipas! ¡Inocente!»',
        prosecutionActions: [
          { id: 'p3', label: 'Interrogar bajo juramento', detail: 'El ave confiesa conocer la clave.', impact: 2, type: 'argument' },
          { id: 'p4', label: 'Pedir fianza en alpiste', detail: 'Medida cautelar preventiva.', impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd3', label: 'Alegar nulidad por falta de traductor', detail: 'El loro no entiende lenguaje jurídico.', impact: 2, type: 'objection' },
          { id: 'd4', label: 'Demostrar memoria aleatoria', detail: 'También repite anuncios de la radio.', impact: 1, type: 'contradiction' }
        ]
      },
      {
        witness: 'Cerrajero del Barrio',
        avatar: '🔑',
        statement: '«Nadie abrió la caja fuerte; solo estaba mal cerrada por dentro.»',
        prosecutionActions: [
          { id: 'p5', label: 'Denunciar riesgo de seguridad', detail: 'Todo el edificio sabe el código.', impact: 2, type: 'argument' },
          { id: 'p6', label: 'Exigir cambio de jaula', detail: 'Aislamiento acústico inmediato.', impact: 1, type: 'evidence' }
        ],
        defenseActions: [
          { id: 'd5', label: '¡Prueba definitiva! Sin robo ni daños', detail: 'No falta ni un céntimo de la caja.', impact: 2, type: 'contradiction' },
          { id: 'd6', label: 'Pedir absolución con honores', detail: 'Capitán solo quería pipas.', impact: 1, type: 'argument' }
        ]
      }
    ],
    clues: [
      {
        id: 'clue_audio',
        title: 'Nota de Voz del Balcón',
        hint: 'Audio enviado al grupo de vecinos.',
        secret: 'El loro repite el PIN con la misma entonación que Don Ernesto.',
        favoredRole: 'defense'
      },
      {
        id: 'clue_pipas',
        title: 'Bolsa de Pipas',
        hint: 'Hallada junto a la ventana.',
        secret: 'Alguien premiaba al loro cada vez que decía los números.',
        favoredRole: 'prosecution'
      },
      {
        id: 'clue_caja',
        title: 'Informe del Cerrajero',
        hint: 'Revisión técnica de la caja.',
        secret: 'La cerradura no fue forzada en ningún momento.',
        favoredRole: 'defense'
      }
    ]
  },
  {
    id: 'case_muelle',
    tone: 'serio',
    title: 'Sabotaje en el Muelle 7',
    victim: 'Naviera del Atlántico',
    accused: 'Ing. Clara Mendoza',
    summary: 'Un incendio eléctrico destruyó el cargamento nocturno tras el despido de la ingeniera jefe.',
    scenes: [
      {
        witness: 'Vigilante Nocturno',
        avatar: '🔦',
        statement: '«Vi la tarjeta de acceso de Clara Mendoza pasar por el torno a las 23:40.»',
        prosecutionActions: [
          { id: 'p1', label: 'Presentar registro del torno', detail: 'Su credencial abrió la puerta del almacén.', impact: 2, type: 'evidence' },
          { id: 'p2', label: 'Señalar resentimiento por despido', detail: 'Tenía motivo claro esa noche.', impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd1', label: '¡Contradicción! Tarjeta clonada', detail: 'Su tarjeta fue duplicada desde administración.', impact: 2, type: 'contradiction' },
          { id: 'd2', label: 'Coartada de peaje', detail: 'Clara estaba a 40 km a esa misma hora.', impact: 2, type: 'evidence' }
        ]
      },
      {
        witness: 'Inspector de Bomberos',
        avatar: '🚒',
        statement: '«El cuadro eléctrico fue cortado con tenazas aislantes profesionales.»',
        prosecutionActions: [
          { id: 'p3', label: 'Exhibir tenazas de su taquilla', detail: 'Tienen restos de cobre idénticos.', impact: 2, type: 'evidence' },
          { id: 'p4', label: '¡Objeción! Solo ella conocía el cuadro', detail: 'Diseño técnico exclusivo.', impact: 1, type: 'objection' }
        ],
        defenseActions: [
          { id: 'd3', label: 'Taquilla sin candado', detail: 'Cualquier operario tenía acceso a esas tenazas.', impact: 2, type: 'argument' },
          { id: 'd4', label: 'Mostrar póliza duplicada', detail: 'La naviera dobló el seguro la semana previa.', impact: 2, type: 'contradiction' }
        ]
      },
      {
        witness: 'Director Financiero',
        avatar: '💼',
        statement: '«Perdimos mercancía valiosa; exigimos que la responsable pague los daños.»',
        prosecutionActions: [
          { id: 'p5', label: 'Reclamar indemnización total', detail: 'La empresa sufrió pérdidas millonarias.', impact: 2, type: 'argument' },
          { id: 'p6', label: 'Desacreditar coartada', detail: 'Pudo haber programado el fallo.', impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd5', label: '¡Contradicción! Contenedores vacíos', detail: 'El manifiesto de carga estaba inflado.', impact: 2, type: 'contradiction' },
          { id: 'd6', label: 'Pedir absolución inmediata', detail: 'Todo apunta a un fraude de la directiva.', impact: 2, type: 'objection' }
        ]
      }
    ],
    clues: [
      {
        id: 'clue_tarjeta',
        title: 'Logs de Administración',
        hint: 'Historial de copias de tarjetas.',
        secret: 'Alguien clonó la tarjeta de Clara 3 días antes desde la oficina central.',
        favoredRole: 'defense'
      },
      {
        id: 'clue_tenazas',
        title: 'Tenazas con Cobre',
        hint: 'Herramienta encontrada en vestuarios.',
        secret: 'Las tenazas coinciden con el calibre exacto del cableado del Muelle 7.',
        favoredRole: 'prosecution'
      },
      {
        id: 'clue_poliza',
        title: 'Anexo del Seguro',
        hint: 'Firma de última hora.',
        secret: 'La naviera duplicó la cobertura por incendio antes del siniestro.',
        favoredRole: 'defense'
      }
    ]
  },
  {
    id: 'case_karaoke',
    tone: 'absurdo',
    title: 'El Complot del Karaoke',
    victim: 'Reputación de la Empresa',
    accused: 'DJ Morán',
    summary: 'Alguien desconectó el micrófono justo en el clímax de "Mi Gran Noche" en la cena de Navidad.',
    scenes: [
      {
        witness: 'Jefe de Ventas',
        avatar: '🎤',
        statement: '«¡Estaba dando el agudo de mi vida y de repente se hizo el silencio total!»',
        prosecutionActions: [
          { id: 'p1', label: 'Mostrar huellas en el cable XLR', detail: 'DJ Morán fue el último en tocar la mesa.', impact: 2, type: 'evidence' },
          { id: 'p2', label: 'Acusar sabotaje premeditado', detail: 'Quería poner reguetón a toda costa.', impact: 2, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd1', label: '¡Contradicción! Sobrecarga acústica', detail: 'El limitador saltó por los gritos del testigo.', impact: 2, type: 'contradiction' },
          { id: 'd2', label: 'Alegar legítima defensa auditiva', detail: 'Salva los tímpanos de 80 empleados.', impact: 1, type: 'argument' }
        ]
      },
      {
        witness: 'Camarero del Salón',
        avatar: '🍾',
        statement: '«Vi a DJ Morán sonriendo sospechosamente con un pendrive en la mano.»',
        prosecutionActions: [
          { id: 'p3', label: 'Exhibir lista de reproducción', detail: 'Tenía preparada "Gasolina" justo después.', impact: 2, type: 'evidence' },
          { id: 'p4', label: '¡Objeción! Nadie corta un clásico', detail: 'Falta grave contra el espíritu navideño.', impact: 1, type: 'objection' }
        ],
        defenseActions: [
          { id: 'd3', label: 'Presentar informe de decibelios', detail: 'Se superaron los 110 dB ilegales.', impact: 2, type: 'evidence' },
          { id: 'd4', label: 'Coro unánime de Contabilidad', detail: 'Todos aplaudieron cuando se cortó el micro.', impact: 2, type: 'contradiction' }
        ]
      },
      {
        witness: 'DJ Morán (Acusado)',
        avatar: '🎧',
        statement: '«¡Fue un fallo técnico fortuito! ¡Yo también amo a Raphael!»',
        prosecutionActions: [
          { id: 'p5', label: 'Señalar contradicción musical', detail: 'Odia las baladas en su historial.', impact: 2, type: 'argument' },
          { id: 'p6', label: 'Pedir multa en canciones', detail: 'Condenado a pinchar pasodobles.', impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'd5', label: 'Mostrar cable suelto por tropiezo', detail: 'Un camarero pisó la regleta.', impact: 2, type: 'contradiction' },
          { id: 'd6', label: '¡Objeción! Caso frívolo', detail: 'El tribunal no juzga gustos musicales.', impact: 2, type: 'objection' }
        ]
      }
    ],
    clues: [
      {
        id: 'clue_cable',
        title: 'Conector XLR',
        hint: 'Cable principal del micrófono.',
        secret: 'El seguro del conector estaba presionado manualmente para desconectarlo.',
        favoredRole: 'prosecution'
      },
      {
        id: 'clue_decibelios',
        title: 'Medidor de Ruido',
        hint: 'App del móvil de un invitado.',
        secret: 'El Jefe de Ventas alcanzó 112 dB; el equipo de sonido se protegió solo.',
        favoredRole: 'defense'
      },
      {
        id: 'clue_playlist',
        title: 'Cola de Reproducción',
        hint: 'Pantalla del portátil del DJ.',
        secret: 'Tenía 15 temas de fiesta listos para sonar a las 23:00 en punto.',
        favoredRole: 'prosecution'
      }
    ]
  }
];

export function createCustomCase({ title, victim, accused, summary, prosecutionClue, defenseClue }) {
  const cleanTitle = (title || '').trim() || 'Caso Especial del Tribunal';
  const cleanVictim = (victim || '').trim() || 'Parte Demandante';
  const cleanAccused = (accused || '').trim() || 'Parte Acusada';
  const cleanSummary =
    (summary || '').trim() ||
    `Juicio oral abierto entre ${cleanVictim} y ${cleanAccused} ante el tribunal.`;
  const cleanProsecutionClue = (prosecutionClue || '').trim() ||
    `Un registro sitúa a ${cleanAccused} cerca del lugar de los hechos.`;
  const cleanDefenseClue = (defenseClue || '').trim() ||
    `Hay un vacío en el registro que deja abierta otra explicación.`;

  return {
    id: `custom_${Date.now()}`,
    tone: 'personalizado',
    title: cleanTitle,
    victim: cleanVictim,
    accused: cleanAccused,
    summary: cleanSummary,
    scenes: [
      {
        witness: 'Investigador del caso',
        avatar: '🕵️',
        statement: `«Abrimos el caso “${cleanTitle}”. Esto es lo que consta hasta ahora: ${cleanSummary}»`,
        prosecutionActions: [
          { id: 'cp1', label: `Vincular a ${cleanAccused}`, detail: 'Presentas el indicio principal de la investigación.', impact: 2, type: 'evidence' },
          { id: 'cp2', label: 'Reforzar el móvil', detail: `Defiendes la versión de ${cleanVictim}.`, impact: 1, type: 'argument' }
        ],
        defenseActions: [
          { id: 'cd1', label: 'Impugnar el indicio', detail: 'Cuestionas si la prueba basta para identificar al responsable.', impact: 2, type: 'contradiction' },
          { id: 'cd2', label: 'Objeción: falta contexto', detail: 'Reduce la fuerza del alegato de la acusación.', impact: 1, type: 'objection' }
        ]
      },
      {
        witness: 'Perito del caso',
        avatar: '📋',
        statement: '«Los indicios se pueden interpretar de más de una forma; revisaré la evidencia y el contexto.»',
        prosecutionActions: [
          { id: 'cp3', label: 'Corroborar el indicio', detail: 'Subrayas que las pruebas del expediente coinciden.', impact: 2, type: 'evidence' },
          { id: 'cp4', label: 'Objeción: pura especulación', detail: 'Pides que la defensa sostenga su explicación con pruebas.', impact: 1, type: 'objection' }
        ],
        defenseActions: [
          { id: 'cd3', label: 'Exigir cadena de custodia', detail: 'Señalas un posible problema con el procedimiento.', impact: 2, type: 'objection' },
          { id: 'cd4', label: 'Presentar otra explicación', detail: 'Apuntas a una duda que todavía no se ha resuelto.', impact: 2, type: 'argument' }
        ]
      }
    ],
    clues: [
      {
        id: 'clue_custom_prosecution',
        title: `Indicio: ${cleanVictim}`,
        hint: 'Un hallazgo que refuerza la acusación.',
        secret: cleanProsecutionClue,
        favoredRole: 'prosecution'
      },
      {
        id: 'clue_custom_defense',
        title: `Duda: ${cleanAccused}`,
        hint: 'Un hallazgo que debilita la certeza de la acusación.',
        secret: cleanDefenseClue,
        favoredRole: 'defense'
      }
    ]
  };
}
