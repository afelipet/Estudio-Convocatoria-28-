/* ═══════════════════════════════════════════════════════════════════
   DIPLOMADO CONVOCATORIA No. 28 — ICDP · Banco de preguntas diario
   ═══════════════════════════════════════════════════════════════════
   CÓMO AGREGAR UN DÍA NUEVO:
   1. Lleva el material de la clase del día a Claude y pídele la tanda
      de ~15 preguntas "en el formato data.js del sitio del diplomado".
   2. Pega el objeto que te devuelva DENTRO del arreglo `dias`,
      idealmente al inicio (para que el día más reciente quede arriba).
   3. Guarda, haz commit y push. GitHub Pages se actualiza solo.

   FORMATO DE CADA PREGUNTA (metodología PGN):
   ── Tipo I (única respuesta):
      {t:1, c:"Área", q:"Enunciado…", o:["opA","opB","opC","opD"], a:2,
       e:"Justificación…", b:"Fundamento normativo / docente"}
   ── Tipo II (opciones combinadas; clave fija A=1,2,3 · B=1,3 · C=2,4 · D=solo 4):
      {t:2, c:"Área", q:"Enunciado…", s:["afirm 1","afirm 2","afirm 3","afirm 4"],
       a:1, e:"Justificación…", b:"Fundamento…"}
   ── Tipo III (Afirmación PORQUE Razón; clave A/B/C/D estándar):
      {t:3, c:"Área", af:"Afirmación…", rz:"Razón…", a:0,
       e:"Justificación…", b:"Fundamento…"}
   `a` es el índice de la respuesta correcta: 0=A, 1=B, 2=C, 3=D.
   ═══════════════════════════════════════════════════════════════════ */

const DIPLOMADO = {
  titulo: "Diplomado Convocatoria No. 28 · ICDP",
  subtitulo: "Banco diario de preguntas · Metodología PGN (Tipos I, II y III) · Juez Civil Municipal",
  fuente: "https://icdp.org.co/diplomado-convocatoria-no-28/",
  dias: [{
  id: "laboral-ejrlb",
  numero: "L",
  fecha: "Tanda especial",
  titulo: "Derecho Laboral y Seguridad Social · Módulos EJRLB",
  docente: "Ejes: individual, colectivo, procesal y seguridad social",
  resumen: "Set de 15 preguntas construido sobre los ejes temáticos de los módulos laborales de la Escuela Judicial Rodrigo Lara Bonilla, actualizado con la reforma laboral (Ley 2466 de 2025) y la reforma pensional (Ley 2381 de 2024).",
  preguntas: [

    {t:1, c:"Laboral Individual",
     q:"En materia de salario en especie, el Código Sustantivo del Trabajo establece que",
     o:["puede pactarse sin límite alguno si el trabajador lo acepta",
        "no puede superar el cincuenta por ciento (50%) de la totalidad del salario, y para quien devenga el mínimo no puede exceder del treinta por ciento (30%)",
        "está prohibido en todos los casos",
        "solo procede para trabajadores del servicio doméstico"],
     a:1,
     e:"El art. 129 del CST permite el salario en especie hasta el 50% de la totalidad del salario; cuando el trabajador devenga el salario mínimo, la especie no puede exceder el 30%.",
     b:"Art. 129 CST · Módulo EJRLB Derecho Laboral Individual"},

    {t:2, c:"Laboral Individual",
     q:"Sobre los pagos que no constituyen salario (artículo 128 del CST) es cierto que:",
     s:["Las sumas que ocasionalmente y por mera liberalidad recibe el trabajador del empleador no constituyen salario",
        "Las comisiones pactadas no constituyen salario en ningún caso",
        "Las partes pueden acordar que ciertos beneficios o auxilios habituales u ocasionales extralegales no constituyan salario",
        "Los pactos de exclusión salarial pueden recaer válidamente sobre las sumas que retribuyen de manera directa el servicio prestado"],
     a:1,
     e:"Son correctas 1 y 3, que reproducen el art. 128. Las comisiones sí son salario por retribuir directamente el servicio (art. 127) y, según la jurisprudencia de la Sala Laboral, los pactos de desalarización no pueden despojar de naturaleza salarial a lo que constituye contraprestación directa del trabajo.",
     b:"Arts. 127 y 128 CST · Jurisprudencia CSJ Sala de Casación Laboral"},

    {t:3, c:"Laboral Individual",
     af:"Vencidas las tres prórrogas de un contrato de trabajo a término fijo inferior a un año, la siguiente renovación no puede ser inferior a un (1) año.",
     rz:"El artículo 46 del CST dispone que el contrato a término fijo inferior a un año únicamente puede prorrogarse por períodos iguales o inferiores hasta por tres (3) veces.",
     a:0,
     e:"Ambas proposiciones son verdaderas y la razón explica la afirmación: agotadas las tres prórrogas cortas que autoriza la norma, la renovación siguiente debe ser mínimo anual, sin que el contrato pierda su naturaleza a término fijo.",
     b:"Art. 46 CST"},

    {t:1, c:"Laboral Individual",
     q:"Conforme a la reforma laboral contenida en la Ley 2466 de 2025, la jornada nocturna inicia a las",
     o:["6:00 p. m.","7:00 p. m.","9:00 p. m.","10:00 p. m."],
     a:1,
     e:"La reforma laboral adelantó el inicio de la jornada nocturna a las 7:00 p. m. (antes 9:00 p. m.), ampliando el recargo nocturno; además estableció el incremento progresivo del recargo por trabajo en dominicales y festivos hasta llegar al 100%.",
     b:"Ley 2466 de 2025"},

    {t:3, c:"Laboral Individual",
     af:"Para terminar el contrato con justa causa, el empleador debe manifestar al trabajador, en el momento de la extinción, la causal o motivo concreto de su decisión, sin que le sea posible alegar válidamente hechos o causales distintos con posterioridad.",
     rz:"El despido con justa causa comprobada genera a cargo del empleador la obligación de pagar la indemnización prevista en el artículo 64 del CST.",
     a:2,
     e:"La afirmación es verdadera (parágrafo del art. 62 del CST). La razón es falsa: la indemnización del art. 64 procede por la terminación unilateral SIN justa causa; el despido con justa causa comprobada no la genera.",
     b:"Arts. 62 y 64 CST"},

    {t:2, c:"Laboral Colectivo",
     q:"En relación con el fuero sindical es cierto que:",
     s:["Ampara a los fundadores del sindicato desde su constitución y por el término previsto en la ley",
        "Ampara a los miembros de la junta directiva en el número y condiciones señalados por la ley",
        "Para despedir a un trabajador aforado el empleador necesita la calificación judicial previa de la justa causa (levantamiento del fuero)",
        "Cobija a la totalidad de los afiliados al sindicato, en todos los casos"],
     a:0,
     e:"Son correctas 1, 2 y 3 (arts. 405 y ss. CST y 113 y ss. CPTSS): el fuero es una garantía cualificada de ciertos trabajadores (fundadores, adherentes, directivos, comisión de reclamos) y exige permiso judicial previo. No ampara indistintamente a todos los afiliados.",
     b:"Arts. 405 a 411 CST · Módulo EJRLB Derecho Laboral Colectivo"},

    {t:1, c:"Laboral Colectivo",
     q:"La diferencia entre convención colectiva y pacto colectivo consiste en que",
     o:["la convención se celebra con trabajadores no sindicalizados y el pacto con el sindicato",
        "el pacto colectivo se celebra con trabajadores no sindicalizados y no puede suscribirse cuando el sindicato agrupe más de la tercera parte de los trabajadores de la empresa",
        "ambas figuras son idénticas y se diferencian solo por su registro",
        "el pacto colectivo requiere homologación del Ministerio del Trabajo"],
     a:1,
     e:"La convención se celebra con uno o varios sindicatos (art. 467 CST); el pacto, con trabajadores no sindicalizados (art. 481). Cuando el sindicato agrupa más de la tercera parte de los trabajadores, la empresa no puede celebrar pactos colectivos ni prorrogar los existentes.",
     b:"Arts. 467, 470 y 481 CST"},

    {t:3, c:"Laboral Colectivo",
     af:"La declaratoria de ilegalidad de una suspensión o paro colectivo de actividades corresponde al Ministerio del Trabajo.",
     rz:"Desde la Ley 1210 de 2008, la legalidad o ilegalidad del cese colectivo de actividades la declara la jurisdicción ordinaria laboral, conociendo en primera instancia las salas laborales de los tribunales superiores, mediante trámite preferente.",
     a:3,
     e:"La afirmación es falsa precisamente por lo que expresa la razón, que es verdadera: la Ley 1210 de 2008 trasladó esa competencia de la autoridad administrativa al juez del trabajo, en garantía del derecho de huelga.",
     b:"Ley 1210 de 2008 · Art. 129A CPTSS"},

    {t:2, c:"Procesal Laboral",
     q:"Sobre el grado jurisdiccional de consulta en el proceso laboral (artículo 69 del CPTSS) es cierto que:",
     s:["Procede en favor del empleador particular cuando la condena supera veinte (20) SMLMV",
        "Procede cuando la sentencia de primera instancia es totalmente adversa a las pretensiones del trabajador o afiliado y no es apelada",
        "Es un recurso ordinario que la parte interesada debe interponer dentro de los tres días siguientes a la notificación",
        "Procede cuando la sentencia es adversa a la Nación, al departamento o al municipio, o a entidades en que la Nación sea garante, y no es apelada"],
     a:2,
     e:"Son correctas 2 y 4: la consulta protege al trabajador vencido y al patrimonio público. No es un recurso sino un grado jurisdiccional que opera por ministerio de la ley, sin solicitud de parte (3 falsa), y no está instituida en favor del empleador particular (1 falsa).",
     b:"Art. 69 CPTSS · Módulo EJRLB Derecho Procesal Laboral"},

    {t:1, c:"Procesal Laboral",
     q:"Las facultades ultra y extra petita en el proceso laboral",
     o:["corresponden a cualquier juez de la República en todas las instancias",
        "corresponden exclusivamente al juez laboral de primera instancia, siempre que los hechos que las sustenten hayan sido discutidos y probados en el proceso",
        "fueron derogadas por el Código General del Proceso",
        "solo pueden ejercerse a solicitud del trabajador demandante"],
     a:1,
     e:"El art. 50 del CPTSS autoriza al juez de primera instancia a ordenar el pago de salarios, prestaciones o indemnizaciones distintos de los pedidos, o condenar por cantidad superior, cuando los hechos que los originen hayan sido discutidos en el proceso y estén debidamente probados: es una facultad-deber exclusiva de esa instancia, expresión del carácter protector del derecho procesal del trabajo.",
     b:"Art. 50 CPTSS"},

    {t:3, c:"Procesal Laboral",
     af:"La conciliación extrajudicial constituye requisito de procedibilidad para acudir a la jurisdicción ordinaria laboral.",
     rz:"La Corte Constitucional, en la sentencia C-893 de 2001, declaró inexequible la conciliación extrajudicial obligatoria como requisito de procedibilidad en materia laboral, por afectar el acceso a la administración de justicia y la irrenunciabilidad de los derechos laborales.",
     a:3,
     e:"La afirmación es falsa por lo que enuncia la razón, que es verdadera: en laboral la conciliación prejudicial es voluntaria; exigirla como presupuesto de la demanda desconocería el art. 53 de la Constitución.",
     b:"Sentencia C-893 de 2001 · Art. 53 C.P."},

    {t:2, c:"Procesal Laboral",
     q:"En cuanto a los principios del proceso laboral tras la Ley 1149 de 2007 es cierto que:",
     s:["La oralidad y la actuación en audiencias públicas constituyen la regla general del proceso",
        "El proceso ordinario laboral se rige por un sistema escritural puro",
        "El juez tiene la dirección efectiva del proceso y amplias facultades para decretar pruebas de oficio",
        "Rige la tarifa legal probatoria, que excluye la libre formación del convencimiento"],
     a:1,
     e:"Son correctas 1 y 3 (arts. 42, 48 y 54 CPTSS). La Ley 1149 de 2007 consolidó la oralidad por audiencias y el juez director del proceso; y el art. 61 del CPTSS consagra la libre formación del convencimiento, no la tarifa legal (2 y 4 falsas).",
     b:"Arts. 42, 48, 54 y 61 CPTSS · Ley 1149 de 2007"},

    {t:1, c:"Seguridad Social",
     q:"NO es uno de los principios del servicio público esencial de seguridad social enunciados en el artículo 2º de la Ley 100 de 1993:",
     o:["La eficiencia","La universalidad","La solidaridad","La libre competencia entre administradoras"],
     a:3,
     e:"El art. 2º de la Ley 100 enuncia la eficiencia, la universalidad, la solidaridad, la integralidad, la unidad y la participación. La libre competencia no figura entre esos principios rectores.",
     b:"Art. 2º Ley 100 de 1993 · Módulos EJRLB de Seguridad Social"},

    {t:3, c:"Seguridad Social",
     af:"En el nuevo sistema de protección social integral para la vejez (Ley 2381 de 2024), el pilar contributivo se integra por un componente de prima media y un componente complementario de ahorro individual.",
     rz:"El pilar solidario del nuevo sistema garantiza una renta básica a las personas mayores en situación de pobreza extrema y vulnerabilidad.",
     a:1,
     e:"Ambas proposiciones son verdaderas: la reforma pensional, vigente desde el 1º de julio de 2025, estructura el sistema en pilares (solidario, semicontributivo, contributivo y de ahorro voluntario). Pero la razón describe un pilar distinto y no explica la composición del contributivo.",
     b:"Ley 2381 de 2024"},

    {t:2, c:"Seguridad Social",
     q:"Sobre la pensión de sobrevivientes en el régimen de la Ley 100 de 1993 (modificada por la Ley 797 de 2003) es cierto que:",
     s:["Se causa por la muerte del afiliado que hubiere cotizado cincuenta (50) semanas dentro de los tres años inmediatamente anteriores al fallecimiento",
        "El cónyuge o compañero permanente supérstite debe acreditar, por regla general, convivencia con el causante no inferior a cinco (5) años",
        "También se causa por la muerte del pensionado por vejez o invalidez",
        "El requisito de densidad de cotizaciones del afiliado es de trescientas (300) semanas en cualquier tiempo"],
     a:0,
     e:"Son correctas 1, 2 y 3 (arts. 46 y 47 de la Ley 100, mod. Ley 797/03; la Sala Laboral unificó la exigencia de convivencia quinquenal). La opción 4 corresponde a un régimen anterior, no al vigente requisito de 50 semanas en los últimos tres años.",
     b:"Arts. 46 y 47 Ley 100 de 1993 · Ley 797 de 2003 · CSJ Sala Laboral"}
  ]
}

    /* ── DÍA DE EJEMPLO ────────────────────────────────────────────
       Reemplázalo o consérvalo: muestra cómo se ve una tanda.      */
    {
      id: "demo",
      numero: 0,
      fecha: "Día de ejemplo",
      titulo: "Sesión de demostración · La Convocatoria 28 y repaso CGP",
      docente: "Tanda de prueba del sistema",
      resumen: "Tanda corta de ejemplo para verificar el funcionamiento del sitio. Las tandas reales del diplomado tendrán ~15 preguntas construidas a partir del material de cada docente.",
      preguntas: [
        {t:1, c:"Convocatoria 28",
         q:"El Acuerdo PCSJA25-12348 de 2025, que reglamenta la Convocatoria 28, ordena el proceso de selección en cinco momentos. El primero de ellos es",
         o:["la conformación del Registro Nacional de Elegibles","el concurso de méritos","la elaboración de listas de candidatos","la confirmación del nombramiento"],
         a:1,
         e:"El proceso se ordena así: concurso de méritos, conformación del Registro Nacional de Elegibles, elaboración de listas de candidatos, nombramiento y confirmación.",
         b:"Acuerdo PCSJA25-12348 de 2025, art. 1º"},
        {t:2, c:"Convocatoria 28",
         q:"Respecto de las modalidades de la Convocatoria 28 es cierto que:",
         s:["Comprende la modalidad de ingreso, abierta a los ciudadanos que acrediten los requisitos del cargo",
            "La modalidad de ingreso cubre el treinta por ciento (30%) de las vacantes",
            "Comprende el primer concurso de ascenso para servidores de la Rama Judicial",
            "Un mismo aspirante puede concursar simultáneamente por ingreso y por ascenso para el mismo cargo"],
         a:1,
         e:"Son correctas 1 y 3: la convocatoria prevé ingreso y primer concurso de ascenso. La modalidad de ingreso cubre el 70% de las vacantes —no el 30%— y no es posible concursar simultáneamente en ambas modalidades.",
         b:"Acuerdo PCSJA25-12348 de 2025"},
        {t:1, c:"Derecho Procesal Civil",
         q:"Los procesos contenciosos de mínima cuantía los conoce el juez civil municipal en",
         o:["primera instancia","única instancia","segunda instancia","instancia mixta"],
         a:1,
         e:"El art. 17 del CGP asigna la mínima cuantía a los jueces civiles municipales en única instancia; la menor cuantía la conocen en primera instancia (art. 18).",
         b:"Arts. 17 y 18 CGP"},
        {t:3, c:"Derecho Procesal Civil",
         af:"En el proceso verbal sumario no proceden las excepciones previas.",
         rz:"Los hechos que configurarían excepciones previas deben alegarse mediante recurso de reposición contra el auto admisorio de la demanda.",
         a:0,
         e:"Ambas proposiciones son verdaderas y la razón explica cómo opera la regla: el diseño concentrado del verbal sumario canaliza esos hechos por vía de reposición (art. 391 CGP).",
         b:"Art. 391 CGP"},
        {t:3, c:"Régimen Probatorio",
         af:"El juez civil solo puede decretar las pruebas solicitadas oportunamente por las partes.",
         rz:"El artículo 170 del CGP ordena al juez decretar pruebas de oficio cuando sean útiles para la verificación de los hechos relacionados con las alegaciones de las partes.",
         a:3,
         e:"La afirmación es falsa precisamente porque la razón es verdadera: el decreto oficioso de pruebas es un deber del juez en el CGP.",
         b:"Arts. 169 y 170 CGP"}
      ]
    }

    /* ── PLANTILLA PARA EL PRÓXIMO DÍA (copia, descomenta y completa) ──
    ,{
      id: "2026-07-15",
      numero: 1,
      fecha: "15 de julio de 2026",
      titulo: "Título de la sesión",
      docente: "Nombre del docente",
      resumen: "Síntesis del material visto (2-3 líneas).",
      preguntas: [
        // ~15 preguntas en formato Tipo I / II / III
      ]
    }
    ─────────────────────────────────────────────────────────────── */

  ]
};
