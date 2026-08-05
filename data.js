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
  dias: [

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
