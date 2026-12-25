export const PRESET_CASES = [
  {
    id: 'case_opera',
    tone: 'serio',
    title: 'El Collar de la Ópera',
    victim: 'Condesa Sofía Valenti',
    accused: 'Víctor Moretti (Restaurador)',
    summary:
      'El collar de diamantes desapareció del camerino principal durante el segundo acto. Se hallaron guantes manchados de barniz cerca de la trampilla.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Guantes con Barniz en la Trampilla',
        surfaceHint: 'Unos guantes talla M abandonados junto al conducto de ventilación.',
        secretTruth:
          'El análisis químico confirma barniz del taller de Moretti, pero la talla no coincide con sus manos.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'Declaración del Acomodador',
        surfaceHint: 'El acomodador asegura haber visto a alguien salir corriendo tras el aplauso.',
        secretTruth:
          'Las cámaras del vestíbulo muestran a Moretti discutiendo con el director exactamente a esa hora.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Registro del Camerino sin Orden',
        surfaceHint: 'La seguridad privada abrió el maletín del acusado antes de llegar la policía.',
        secretTruth:
          'La cadena de custodia inicial se rompió durante 20 minutos, generando un grave vicio procesal.',
        favoredRole: 'defense',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_muelle',
    tone: 'serio',
    title: 'Sabotaje en el Muelle 7',
    victim: 'Naviera del Atlántico S.A.',
    accused: 'Ing. Clara Mendoza',
    summary:
      'Un incendio eléctrico destruyó el cargamento nocturno. La empresa señala a la ingeniera jefe por un supuesto despido reciente.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Válvula de Seguridad Manipulada',
        surfaceHint: 'La caja de fusibles presenta cortes limpios realizados con tenaza aislante.',
        secretTruth:
          'Las tenazas halladas en la taquilla de Mendoza tienen restos de cobre idénticos al cableado.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'Testimonio del Vigilante Nocturno',
        surfaceHint: 'El vigilante afirma que vio la tarjeta de acceso de Mendoza en el torno.',
        secretTruth:
          'El registro digital revela que su tarjeta fue clonada tres días antes desde administración.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Auditoría de Seguros Pendiente',
        surfaceHint: 'La naviera había duplicado la póliza del cargamento la semana anterior.',
        secretTruth:
          'El informe pericial independiente señala un móvil económico oculto por parte de la directiva.',
        favoredRole: 'defense',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_testamento',
    tone: 'serio',
    title: 'La Firma del Notario',
    victim: 'Familia Alcázar',
    accused: 'Mateo Solís (Secretario)',
    summary:
      'Un testamento de última hora desheredó a los hijos y dejó la finca al secretario personal del patriarca.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Tinta del Documento Original',
        surfaceHint: 'El documento fue redactado en papel timbrado de la notaría.',
        secretTruth:
          'La espectrometría demuestra que la tinta de la firma es dos años posterior a la fecha indicada.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'Enfermera de Guardia',
        surfaceHint: 'Asegura que el patriarca estaba lúcido la tarde de la firma.',
        secretTruth:
          'Su historial médico confirma medicación sedante intensa incompatible con una lectura compleja.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Cláusula de Testigos Ausentes',
        surfaceHint: 'Solo figuraba un testigo presencial en el anexo.',
        secretTruth:
          'El reglamento notarial exigía dos testigos hábiles; el acto carece de validez formal.',
        favoredRole: 'prosecution',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_dossier',
    tone: 'serio',
    title: 'El Dossier del Ministro',
    victim: 'Ministerio de Interior',
    accused: 'Periodista Marcos Vega',
    summary:
      'Documentos clasificados aparecieron en portada nacional. La fiscalía acusa de espionaje; la defensa alega interés público.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Pendrive Encriptado',
        surfaceHint: 'Se halló una memoria USB sin etiquetar en el escritorio de Vega.',
        secretTruth:
          'Los metadatos prueban que el archivo fue enviado de forma anónima y nunca descargado por Vega.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'Fuente Confidencial',
        surfaceHint: 'Un funcionario vio a Vega reunido en un café cercano al ministerio.',
        secretTruth:
          'El encuentro fue grabado por cámaras y confirma que Vega pidió verificar la legalidad del dossier.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Secreto de Sumario',
        surfaceHint: 'La orden de registro se firmó con carácter urgente.',
        secretTruth:
          'La orden incluía explícitamente la autorización judicial para intervenir dispositivos.',
        favoredRole: 'prosecution',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_tupper',
    tone: 'absurdo',
    title: 'El Misterio del Tupper Desaparecido',
    victim: 'Laura (Marketing)',
    accused: 'Becario Lucas',
    summary:
      'Las croquetas caseras de la abuela de Laura desaparecieron de la nevera común entre las 13:00 y las 14:00.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Migas de Pan Rallado en el Teclado',
        surfaceHint: 'El teclado mecánico de Lucas tenía sospechosos restos crujientes.',
        secretTruth:
          '¡Eran migas de empanadilla de atún del bar de abajo, no de croqueta de jamón!',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'El de Sistemas junto al Microondas',
        surfaceHint: 'Asegura haber oído el microondas hacer "¡DING!" exactamente a las 13:17.',
        secretTruth:
          'Confiesa que vio a Lucas salir de la cocina relamiéndose con un tenedor de plástico.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Post-it de Propiedad Privada',
        surfaceHint: 'El tupper tenía una nota amarilla pegada en la tapa.',
        secretTruth:
          'La nota decía "NO TOCAR - PELIGRO DE MUERTE", lo que constituye aviso legal previo.',
        favoredRole: 'prosecution',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_loro',
    tone: 'absurdo',
    title: 'El Loro Chivato de Villa Sol',
    victim: 'Don Ernesto',
    accused: 'Loro "Capitán" (y su dueño)',
    summary:
      'El loro aprendió a repetir la contraseña del Wi-Fi y el código de la caja fuerte delante de todos los vecinos.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Grabación en Nota de Voz',
        surfaceHint: 'Un audio de WhatsApp recoge al loro gritando números al azar.',
        secretTruth:
          'El audio coincide al 100% con el PIN bancario de Don Ernesto: "¡1-2-3-4, dame pipas!"',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'La Vecina del 3ºB',
        surfaceHint: 'Afirma que el loro solo habla cuando ve telenovelas.',
        secretTruth:
          'Admite que fue Don Ernesto quien le enseñó los números cantándolos en la ducha.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Capacidad Jurídica del Plumífero',
        surfaceHint: 'La acusación pide tomar declaración directa al ave en el estrado.',
        secretTruth:
          'El código civil impide procesar a un psitácido sin representante legal emplumado.',
        favoredRole: 'defense',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_planta',
    tone: 'absurdo',
    title: 'La Venganza de la Planta de Oficina',
    victim: 'Ficus Benjamina del 4º Piso',
    accused: 'Jefe de Contabilidad',
    summary:
      'La planta decorativa más querida de la oficina amaneció marchita con olor sospechoso a café exprés doble.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Tierra con Cafeína',
        surfaceHint: 'La maceta huele más a cafetería italiana que a vivero.',
        secretTruth:
          'El nivel de cafeína en la raíz triplica el permitido para un ficus adulto.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'La Máquina de Café Inteligente',
        surfaceHint: 'El registro de consumos marca 14 cafés a las 08:30.',
        secretTruth:
          'El acusado estaba en una videollamada con Hacienda y no se levantó de su silla.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Reglamento de Botánica Laboral',
        surfaceHint: 'No existe protocolo escrito sobre riego con bebidas energéticas.',
        secretTruth:
          'La ausencia de norma específica obliga a aplicar la presunción de buena fe cafetera.',
        favoredRole: 'defense',
        bonusPower: 2
      }
    ]
  },
  {
    id: 'case_karaoke',
    tone: 'absurdo',
    title: 'El Complot del Karaoke',
    victim: 'Reputación de la Empresa',
    accused: 'DJ Morán',
    summary:
      'Alguien desconectó el cable del micrófono justo en el clímax de "Mi Gran Noche" durante la cena de Navidad.',
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: 'Cable XLR Desenchufado',
        surfaceHint: 'El conector estaba suelto detrás del altavoz izquierdo.',
        secretTruth:
          'Las huellas en el conector pertenecen al propio DJ Morán, que quería poner reguetón.',
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: 'Coro Espontáneo de Contabilidad',
        surfaceHint: 'Varios testigos afirman que el sonido falló de golpe.',
        secretTruth:
          'Todos admiten que la interpretación original estaba provocando daños auditivos severos.',
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: 'Cláusula de Legítima Defensa Musical',
        surfaceHint: 'El acusado invoca protección acústica de emergencia.',
        secretTruth:
          'El juez rechaza la excusa: nadie interrumpe un clásico sin orden judicial.',
        favoredRole: 'prosecution',
        bonusPower: 2
      }
    ]
  }
];

export function createCustomCase({ title, victim, accused, summary }) {
  const cleanTitle = (title || '').trim() || 'Caso Especial del Tribunal';
  const cleanVictim = (victim || '').trim() || 'Parte Demandante';
  const cleanAccused = (accused || '').trim() || 'Parte Acusada';
  const cleanSummary =
    (summary || '').trim() ||
    `Juicio oral abierto entre ${cleanVictim} y ${cleanAccused} bajo supervisión del tribunal.`;

  return {
    id: `custom_${Date.now()}`,
    tone: 'personalizado',
    title: cleanTitle,
    victim: cleanVictim,
    accused: cleanAccused,
    summary: cleanSummary,
    clues: [
      {
        id: 'clue_physical',
        zone: 'physical',
        title: `Indicio Material en ${cleanTitle}`,
        surfaceHint: `Objeto hallado en la escena vinculado a ${cleanAccused}.`,
        secretTruth: `El peritaje de laboratorio confirma huellas y rastro directo en el lugar de los hechos.`,
        favoredRole: 'prosecution',
        bonusPower: 2
      },
      {
        id: 'clue_witnesses',
        zone: 'witnesses',
        title: `Testigo Presencial del Caso`,
        surfaceHint: `Declaración clave sobre los movimientos de ${cleanAccused}.`,
        secretTruth: `El testigo rectifica su horario y aporta una coartada verificable a favor de ${cleanAccused}.`,
        favoredRole: 'defense',
        bonusPower: 2
      },
      {
        id: 'clue_procedure',
        zone: 'procedure',
        title: `Acta de Instrucción`,
        surfaceHint: `Revisión de las garantías procesales presentadas ante el Juez.`,
        secretTruth: `El protocolo de diligencias fue validado por secretaría judicial sin irregularidades.`,
        favoredRole: 'prosecution',
        bonusPower: 2
      }
    ]
  };
}
