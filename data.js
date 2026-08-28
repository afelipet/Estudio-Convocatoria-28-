/* ═══════════════════════════════════════════════════════════════════
   CONVOCATORIA No. 28 — Banco por TEMAS + Materiales del diplomado
   ═══════════════════════════════════════════════════════════════════
   10 temas · 367 preguntas
   T1 · Derecho Procesal Civil (CGP) (53)
   T2 · Régimen Probatorio (26)
   T3 · Derecho Civil y de Familia (80)
   T9 · Derecho Comercial y Societario (8)
   T4 · Derecho Constitucional y Tutela (47)
   T5 · Derecho Laboral y Seguridad Social (47)
   T6 · Filosofía, Argumentación y Dogmática Jurídica (34)
   T7 · Derecho Penal y Proceso Penal (14)
   T8 · Formación Judicial y Organización de la Rama (31)
   T10 · Derecho Administrativo y Responsabilidad del Estado (27)
   ───────────────────────────────────────────────────────────────────
   MATERIALES: pega el enlace de tu carpeta de Google Drive entre las
   comillas de  "driveUrl": ""  (compártela como "Cualquier persona
   con el enlace → Lector"). También puedes pegar un enlace por módulo
   en su campo "url" para que cada carpeta tenga su propio botón.
   PREGUNTAS NUEVAS: pídelas a Claude "en el formato data.js del sitio"
   y pégalas dentro del arreglo "preguntas" del tema correspondiente.
   Formato (a: 0=A, 1=B, 2=C, 3=D):
   Tipo I : {t:1,c,q,o:[4],a,e,b} · Tipo II: {t:2,c,q,s:[4],a,e,b}
   (A=1,2,3 · B=1,3 · C=2,4 · D=solo 4) · Tipo III: {t:3,c,af,rz,a,e,b}
   ═══════════════════════════════════════════════════════════════════ */

const DIPLOMADO = {
 "titulo": "Convocatoria No. 28 · Banco por temas",
 "subtitulo": "Metodología PGN (Tipos I, II y III) · Juez Civil Municipal",
 "fuente": "https://icdp.org.co/diplomado-convocatoria-no-28/",
 "dias": [
  {
   "id": "procesal-civil",
   "numero": "T1",
   "fecha": "Tema",
   "titulo": "Derecho Procesal Civil (CGP)",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Competencia, procesos declarativos y ejecutivos, recursos, medidas cautelares, nulidades y régimen del Código General del Proceso. Incluye la sesión sobre la Ley 2213 de 2022 (justicia digital) del Dr. Nattan Nisimblat. Incluye Teoría General del Proceso y régimen de transición (Dra. Mónica León).",
   "preguntas": [
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Un proceso declarativo cuyas pretensiones ascienden a 120 SMLMV corresponde a:",
     "o": [
      "Mínima cuantía",
      "Menor cuantía",
      "Mayor cuantía",
      "Cuantía indeterminada"
     ],
     "a": 1,
     "e": "El art. 25 del CGP fija: mínima hasta 40 SMLMV, menor superior a 40 y hasta 150, y mayor superior a 150 SMLMV.",
     "b": "Art. 25 CGP · Módulo EJRLB Código General del Proceso"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Los procesos contenciosos de mínima cuantía los conoce el juez civil municipal:",
     "o": [
      "En primera instancia",
      "En única instancia",
      "En segunda instancia",
      "A prevención con el juez del circuito"
     ],
     "a": 1,
     "e": "El art. 17 del CGP asigna a los jueces civiles municipales, en única instancia, los procesos contenciosos de mínima cuantía; la menor cuantía la conocen en primera instancia (art. 18).",
     "b": "Arts. 17 y 18 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "La regla general de competencia territorial (fuero general) indica que es competente el juez:",
     "o": [
      "Del domicilio del demandante",
      "Del lugar de celebración del contrato",
      "Del domicilio del demandado",
      "Del lugar donde se encuentren los bienes"
     ],
     "a": 2,
     "e": "Conforme al art. 28 num. 1 del CGP, en los procesos contenciosos es competente el juez del domicilio del demandado; si tiene varios, el de cualquiera de ellos a elección del demandante.",
     "b": "Art. 28 num. 1 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Para determinar la cuantía del proceso se tiene en cuenta:",
     "o": [
      "Solo la pretensión principal",
      "El valor de todas las pretensiones al momento de presentar la demanda, sin frutos, intereses ni perjuicios accesorios posteriores",
      "El valor probado en la sentencia",
      "El avalúo catastral del bien en todos los casos"
     ],
     "a": 1,
     "e": "El art. 26 del CGP ordena atender el valor de todas las pretensiones al tiempo de la demanda, sin considerar frutos, intereses, multas o perjuicios reclamados como accesorios que se causen con posterioridad.",
     "b": "Art. 26 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "El principio de la perpetuatio jurisdictionis significa que:",
     "o": [
      "La competencia puede modificarse en cualquier momento por el superior",
      "La situación de hecho existente al presentarse la demanda determina la competencia, que no varía por causas sobrevinientes, salvo excepciones legales",
      "El juez conserva competencia aun después de la ejecutoria de la sentencia para nuevos litigios entre las partes",
      "La jurisdicción civil es perpetua e improrrogable"
     ],
     "a": 1,
     "e": "La competencia se fija según los factores existentes al momento de la demanda y, por regla general, no se altera por circunstancias posteriores (art. 27 CGP).",
     "b": "Art. 27 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "En el proceso verbal sumario, las excepciones previas:",
     "o": [
      "Se tramitan como incidente",
      "Se resuelven en audiencia especial",
      "Son improcedentes: los hechos que las configuran deben alegarse mediante recurso de reposición contra el auto admisorio",
      "Solo puede proponerlas el Ministerio Público"
     ],
     "a": 2,
     "e": "En el verbal sumario no proceden excepciones previas; sus hechos se alegan vía reposición contra el auto admisorio de la demanda (art. 391 CGP).",
     "b": "Art. 391 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "La inasistencia injustificada del demandado a la audiencia inicial del art. 372 del CGP genera:",
     "o": [
      "Nulidad de la audiencia",
      "Presunción de certeza de los hechos susceptibles de confesión en que se funde la demanda",
      "Terminación anticipada del proceso",
      "Multa, sin ningún otro efecto probatorio"
     ],
     "a": 1,
     "e": "La inasistencia de las partes hace presumir ciertos los hechos susceptibles de confesión de la demanda o de las excepciones, según el caso, además de consecuencias pecuniarias (art. 372 num. 4 CGP).",
     "b": "Art. 372 num. 4 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "NO es una hipótesis de sentencia anticipada según el art. 278 del CGP:",
     "o": [
      "Que las partes lo soliciten de común acuerdo",
      "Que no haya pruebas por practicar",
      "Que se encuentre probada la prescripción extintiva",
      "La inasistencia del demandante a la audiencia de instrucción"
     ],
     "a": 3,
     "e": "El art. 278 permite sentencia anticipada por acuerdo de las partes, ausencia de pruebas por practicar, o cuando esté probada la cosa juzgada, transacción, caducidad, prescripción extintiva o carencia de legitimación en la causa.",
     "b": "Art. 278 CGP · Módulo EJRLB Audiencias en el CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "El proceso monitorio procede para reclamar:",
     "o": [
      "Cualquier obligación de dar, hacer o no hacer",
      "Obligaciones dinerarias de naturaleza contractual, determinadas y exigibles, de mínima cuantía",
      "Obligaciones dinerarias de cualquier cuantía con título ejecutivo",
      "Perjuicios extracontractuales líquidos"
     ],
     "a": 1,
     "e": "El monitorio está reservado al pago de obligaciones en dinero, de origen contractual, determinadas, exigibles y de mínima cuantía; exige notificación personal y no admite emplazamiento ni curador ad litem.",
     "b": "Arts. 419 a 421 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "En el proceso de restitución de inmueble arrendado, cuando la demanda se fundamenta en falta de pago de la renta, el demandado:",
     "o": [
      "Puede contestar libremente sin carga adicional",
      "No será oído si no acredita la consignación o el pago de los cánones adeudados",
      "Debe prestar caución del 50% de las pretensiones",
      "Solo puede actuar mediante apoderado especial"
     ],
     "a": 1,
     "e": "El art. 384 del CGP impone al arrendatario demandado por mora la carga de consignar o acreditar el pago de los cánones para ser oído en el proceso.",
     "b": "Art. 384 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "La segunda instancia de los procesos de menor cuantía fallados por el juez civil municipal corresponde a:",
     "o": [
      "La Sala Civil del Tribunal Superior",
      "El juez civil del circuito",
      "Otro juez civil municipal",
      "La Sala de Casación Civil"
     ],
     "a": 1,
     "e": "Los jueces civiles del circuito conocen de la segunda instancia de los procesos que se surten en primera instancia ante los jueces civiles municipales.",
     "b": "Arts. 18 y 20 CGP · Estructura funcional de la jurisdicción"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Contra los autos proferidos en procesos de única instancia procede:",
     "o": [
      "Apelación",
      "Súplica",
      "Únicamente reposición",
      "Queja"
     ],
     "a": 2,
     "e": "En única instancia no hay superior funcional para apelar; el medio de impugnación disponible contra los autos es la reposición ante el mismo juez (arts. 318 y 320 CGP).",
     "b": "Arts. 318 y 320 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "La notificación realizada por medios electrónicos se entiende surtida:",
     "o": [
      "El mismo día del envío del mensaje de datos",
      "Al día siguiente del envío",
      "Transcurridos dos días hábiles siguientes al envío, y los términos corren a partir del día siguiente",
      "Cuando el destinatario confirme la lectura"
     ],
     "a": 2,
     "e": "Es la regla de los dos días del art. 8º de la Ley 2213 de 2022 (que hizo permanente el Decreto 806 de 2020); su alcance frente a la acción de tutela fue objeto de unificación por la Corte Constitucional en la sentencia SU-487 de 2024.",
     "b": "Art. 8º Ley 2213 de 2022 · Art. 291 CGP · SU-487/24"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Para decretar una medida cautelar innominada en un proceso declarativo, el juez debe ponderar, entre otros:",
     "o": [
      "Únicamente la solvencia del demandado",
      "La apariencia de buen derecho, la necesidad, efectividad y proporcionalidad de la medida",
      "Solo la cuantía del proceso",
      "La conducta procesal del apoderado"
     ],
     "a": 1,
     "e": "El art. 590 lit. c) del CGP exige apreciar la legitimación, la existencia de la amenaza o vulneración del derecho y la apariencia de buen derecho, así como la necesidad, efectividad y proporcionalidad; el solicitante presta caución del 20% de las pretensiones.",
     "b": "Art. 590 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Si la cantidad estimada bajo juramento estimatorio excede en el 50% la que resulte probada, la sanción es:",
     "o": [
      "Multa del 5% de lo pedido",
      "Suma equivalente al 10% de la diferencia entre lo estimado y lo probado",
      "Pérdida total de la pretensión indemnizatoria",
      "Arresto del apoderado"
     ],
     "a": 1,
     "e": "El art. 206 del CGP sanciona con el 10% de la diferencia; el parágrafo prevé el 5% de lo pretendido cuando se niegan las pretensiones por falta de demostración de los perjuicios.",
     "b": "Art. 206 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "El desistimiento tácito por inactividad opera cuando el proceso permanece inactivo en primera o única instancia durante:",
     "o": [
      "Seis meses",
      "Un año",
      "Dos años en todos los casos",
      "Tres años"
     ],
     "a": 1,
     "e": "El art. 317 num. 2 del CGP ordena decretar la terminación por desistimiento tácito cuando el expediente permanece inactivo un (1) año en primera o única instancia (dos años si el fenómeno se repite en el mismo proceso).",
     "b": "Art. 317 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Un proceso declarativo cuyas pretensiones ascienden a 120 SMLMV es de",
     "o": [
      "mínima cuantía",
      "menor cuantía",
      "mayor cuantía",
      "cuantía indeterminada"
     ],
     "a": 1,
     "e": "El art. 25 del CGP fija: mínima hasta 40 SMLMV, menor superior a 40 y hasta 150, y mayor superior a 150 SMLMV.",
     "b": "Art. 25 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Los procesos contenciosos de mínima cuantía los conoce el juez civil municipal en",
     "o": [
      "primera instancia",
      "única instancia",
      "segunda instancia",
      "instancia mixta, según el asunto"
     ],
     "a": 1,
     "e": "El art. 17 del CGP asigna a los jueces civiles municipales, en única instancia, los procesos contenciosos de mínima cuantía; los de menor cuantía los conocen en primera instancia (art. 18).",
     "b": "Arts. 17 y 18 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "La regla general de competencia territorial (fuero general) atribuye el conocimiento del proceso contencioso al juez",
     "o": [
      "del domicilio del demandante",
      "del lugar de celebración del contrato",
      "del domicilio del demandado",
      "del lugar de ubicación de los bienes"
     ],
     "a": 2,
     "e": "Conforme al art. 28 num. 1 del CGP es competente el juez del domicilio del demandado; si tiene varios, el de cualquiera de ellos a elección del demandante.",
     "b": "Art. 28 num. 1 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "En el proceso verbal sumario, los hechos que configurarían excepciones previas deben alegarse mediante",
     "o": [
      "escrito separado dentro del traslado",
      "recurso de reposición contra el auto admisorio de la demanda",
      "incidente de nulidad",
      "apelación del auto admisorio"
     ],
     "a": 1,
     "e": "En el verbal sumario las excepciones previas son improcedentes; sus hechos se alegan vía reposición contra el auto admisorio (art. 391 CGP).",
     "b": "Art. 391 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "NO constituye hipótesis de sentencia anticipada conforme al art. 278 del CGP",
     "o": [
      "la solicitud de común acuerdo de las partes",
      "la ausencia de pruebas por practicar",
      "la prescripción extintiva probada",
      "la inasistencia del demandante a la audiencia de instrucción y juzgamiento"
     ],
     "a": 3,
     "e": "El art. 278 autoriza la sentencia anticipada por acuerdo de las partes, ausencia de pruebas por practicar, o cuando esté probada la cosa juzgada, la transacción, la caducidad, la prescripción extintiva o la carencia de legitimación en la causa.",
     "b": "Art. 278 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "El proceso monitorio procede para reclamar el pago de obligaciones",
     "o": [
      "de dar, hacer o no hacer, de cualquier cuantía",
      "dinerarias de naturaleza contractual, determinadas y exigibles, de mínima cuantía",
      "dinerarias respaldadas en título ejecutivo",
      "indemnizatorias de origen extracontractual"
     ],
     "a": 1,
     "e": "El monitorio está reservado a obligaciones en dinero, de origen contractual, determinadas, exigibles y de mínima cuantía (art. 419 CGP).",
     "b": "Arts. 419 a 421 CGP"
    },
    {
     "t": 1,
     "c": "Derecho Procesal Civil",
     "q": "Si la cantidad estimada bajo juramento estimatorio excede en el 50% la que resulte probada, el juez impondrá una sanción equivalente al",
     "o": [
      "5% de lo pedido",
      "10% de la diferencia entre lo estimado y lo probado",
      "20% de lo probado",
      "50% de la diferencia"
     ],
     "a": 1,
     "e": "El art. 206 del CGP sanciona con el 10% de la diferencia; el parágrafo prevé el 5% de lo pretendido cuando se niegan las pretensiones por falta de demostración de los perjuicios.",
     "b": "Art. 206 CGP"
    },
    {
     "t": 2,
     "c": "Derecho Procesal Civil",
     "q": "Hacen parte de las actividades de la audiencia inicial del artículo 372 del CGP:",
     "s": [
      "El interrogatorio exhaustivo a las partes",
      "La fijación del litigio",
      "El control de legalidad y saneamiento del proceso",
      "La práctica obligatoria de inspección judicial en todos los procesos"
     ],
     "a": 0,
     "e": "La audiencia inicial comprende, entre otras, la conciliación, los interrogatorios, la fijación del litigio, el saneamiento y el decreto de pruebas (opciones 1, 2 y 3). La inspección judicial no es una etapa obligatoria de esta audiencia.",
     "b": "Art. 372 CGP"
    },
    {
     "t": 2,
     "c": "Derecho Procesal Civil",
     "q": "Respecto del proceso monitorio puede asegurarse que:",
     "s": [
      "La obligación reclamada debe ser en dinero",
      "Procede para obligaciones de cualquier cuantía",
      "La obligación debe ser de naturaleza contractual, determinada y exigible",
      "Procede el emplazamiento del demandado y el nombramiento de curador ad litem"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3: el monitorio exige obligación dineraria, contractual, determinada y exigible. Es exclusivo de la mínima cuantía (2 es falsa) y requiere notificación personal, sin emplazamiento ni curador ad litem (4 es falsa).",
     "b": "Arts. 419 a 421 CGP"
    },
    {
     "t": 2,
     "c": "Derecho Procesal Civil",
     "q": "En materia de medidas cautelares en los procesos declarativos (art. 590 CGP) se puede afirmar que:",
     "s": [
      "La inscripción de la demanda procede únicamente en los procesos ejecutivos",
      "El juez puede decretar cualquier medida que encuentre razonable (cautela innominada), ponderando la apariencia de buen derecho",
      "No se exige caución alguna al solicitante de la medida",
      "La caución equivale, por regla general, al veinte por ciento (20%) del valor de las pretensiones"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4: el literal c) del art. 590 consagra la cautela innominada bajo juicio de apariencia de buen derecho, necesidad y proporcionalidad, y el solicitante debe prestar caución del 20% de las pretensiones. La inscripción de la demanda sí procede en declarativos (1 falsa) y la caución sí se exige (3 falsa).",
     "b": "Art. 590 CGP"
    },
    {
     "t": 2,
     "c": "Derecho Procesal Civil",
     "q": "Son causales de impedimento del juez conforme al artículo 141 del CGP:",
     "s": [
      "Tener interés directo o indirecto en el proceso",
      "Haber conocido del proceso en instancia anterior",
      "Existir enemistad grave con alguna de las partes",
      "Residir en el mismo barrio de una de las partes"
     ],
     "a": 0,
     "e": "Las opciones 1, 2 y 3 corresponden a causales taxativas del art. 141. La simple vecindad no constituye causal de impedimento.",
     "b": "Arts. 140 a 142 CGP"
    },
    {
     "t": 3,
     "c": "Derecho Procesal Civil",
     "af": "En el proceso verbal sumario no proceden las excepciones previas.",
     "rz": "El verbal sumario es un trámite de única instancia estructurado bajo los principios de concentración y celeridad procesal.",
     "a": 0,
     "e": "Ambas proposiciones son verdaderas y la razón explica la afirmación: la improcedencia de las excepciones previas (art. 391) obedece al diseño abreviado y concentrado del verbal sumario, donde sus hechos se alegan por vía de reposición.",
     "b": "Arts. 390 y 391 CGP"
    },
    {
     "t": 3,
     "c": "Derecho Procesal Civil",
     "af": "Contra las sentencias dictadas en procesos de mínima cuantía no procede el recurso de apelación.",
     "rz": "Los procesos de mínima cuantía se tramitan en primera instancia ante los jueces civiles del circuito.",
     "a": 2,
     "e": "La afirmación es verdadera: la mínima cuantía se decide en única instancia y por ello no hay apelación. La razón es falsa: esos procesos los conoce el juez civil municipal en única instancia, no el juez del circuito en primera (art. 17 CGP).",
     "b": "Art. 17 CGP"
    },
    {
     "t": 3,
     "c": "Derecho Procesal Civil",
     "af": "La sentencia debe estar en consonancia con los hechos y las pretensiones aducidos en la demanda y en las demás oportunidades procesales (principio de congruencia).",
     "rz": "Los documentos públicos y privados se presumen auténticos mientras no hayan sido tachados de falsos o desconocidos.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas (arts. 281 y 244 CGP), pero la presunción de autenticidad documental no es la explicación del principio de congruencia: no existe relación causal entre ellas.",
     "b": "Arts. 281 y 244 CGP"
    },
    {
     "t": 3,
     "c": "Derecho Procesal Civil",
     "af": "La notificación electrónica se entiende surtida una vez transcurridos dos días hábiles siguientes al envío del mensaje de datos.",
     "rz": "El artículo 8º de la Ley 2213 de 2022 estableció ese término con el fin de garantizar el conocimiento efectivo de la providencia por el destinatario.",
     "a": 0,
     "e": "Ambas proposiciones son verdaderas y la razón explica la afirmación: el legislador difirió el perfeccionamiento de la notificación para asegurar el derecho de defensa, criterio cuya aplicación a la tutela unificó la SU-487 de 2024.",
     "b": "Art. 8º Ley 2213 de 2022 · SU-487/24"
    },
    {
     "t": 3,
     "c": "Derecho Procesal Civil",
     "af": "El proceso monitorio exige la notificación personal del demandado.",
     "rz": "En el proceso monitorio procede el emplazamiento del demandado y el nombramiento de curador ad litem.",
     "a": 2,
     "e": "La afirmación es verdadera: el requerimiento de pago debe notificarse personalmente. La razón es falsa: el monitorio excluye el emplazamiento y el curador ad litem, precisamente porque la estructura del proceso exige la comparecencia real del deudor.",
     "b": "Art. 421 CGP"
    },
    {
     "t": 3,
     "c": "Derecho Procesal Civil",
     "af": "En la audiencia inicial, la inasistencia injustificada de las partes carece de consecuencias probatorias.",
     "rz": "El artículo 372 numeral 4 del CGP dispone que la inasistencia injustificada hace presumir ciertos los hechos susceptibles de confesión en que se funde la demanda o las excepciones, según el caso.",
     "a": 3,
     "e": "La afirmación es falsa justamente porque la razón es verdadera: la norma atribuye a la inasistencia el efecto de confesión presunta, además de consecuencias pecuniarias.",
     "b": "Art. 372 num. 4 CGP"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "La Ley 2213 de 2022 tiene como origen y naturaleza:",
     "o": [
      "Un decreto ordinario del Gobierno convertido en reglamento único del sector justicia",
      "La adopción como legislación PERMANENTE de las medidas del Decreto Legislativo 806 de 2020, expedido durante la emergencia por la pandemia",
      "Una reforma integral que derogó el régimen de notificaciones del CGP",
      "Un estatuto transitorio con vigencia de dos años prorrogables"
     ],
     "a": 1,
     "e": "El D.L. 806/2020 se dictó para garantizar la administración de justicia durante el aislamiento; la Ley 2213/2022 convirtió ese régimen de uso de las TIC en legislación permanente, complementando — sin derogar — el CGP y los demás estatutos procesales.",
     "b": "Ley 2213/2022 art. 1 · Clase Nattan Nisimblat"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "El concepto de «equivalente funcional», eje transversal de la clase, significa que:",
     "o": [
      "Todo acto procesal debe tener versión digital obligatoria",
      "El mensaje de datos produce los mismos efectos jurídicos que el acto o documento físico cuando cumple la misma función, conforme al régimen de la Ley 527 de 1999",
      "Las audiencias virtuales valen menos que las presenciales salvo pacto en contrario",
      "Los memoriales físicos quedaron prohibidos en todas las jurisdicciones"
     ],
     "a": 1,
     "e": "La equivalencia funcional (Ley 527/1999, recogida por el D.806/2020 y la Ley 2213) implica que la actuación digital satisface la finalidad del acto — firma, original, archivo — con iguales efectos jurídicos. No convierte lo digital en obligatorio absoluto ni deroga la actuación física.",
     "b": "Ley 527/1999 · Ley 2213/2022 arts. 1-2 · Clase Nisimblat"
    },
    {
     "t": 3,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "af": "La exhibición del ORIGINAL de un documento o de un objeto (el cotejo con el original) es una actuación que hoy carece de equivalente funcional pleno",
     "rz": "cuando la contraparte discute la autenticidad y exige ver el original, la entrega física solo puede cumplirse en audiencia, al menos híbrida",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fue el ejemplo insistente del docente (el termo, el título valor). La copia digital basta mientras nadie cuestione la autenticidad; pero el cotejo con el original exige presencia física, de modo que debe decretarse audiencia — no basta «dejarlo por baranda».",
     "b": "CGP arts. 265-268 · Clase Nisimblat"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "Quien promueve ejecutivo en ejercicio de la acción cambiaria puede, según la jurisprudencia comentada en clase:",
     "o": [
      "Aportar copia digital del título valor conservando el original en su poder, salvo que la contraparte proponga excepciones fundadas en la autenticidad, caso en el cual deberá exhibirse el original",
      "Ejecutar únicamente con el original radicado físicamente en secretaría",
      "Aportar copia simple sin conservar el original, pues la digitalización lo reemplaza definitivamente",
      "Prescindir del título si aporta certificación bancaria de la deuda"
     ],
     "a": 0,
     "e": "La copia digital del título con conservación del original en poder del tenedor es admisible (equivalencia funcional); pero si el ejecutado desconoce la firma o alega alteración («esa firma no es mía», «ese número no estaba»), procede la exhibición del original en audiencia. Advertencia de clase: el original nunca se destruye.",
     "b": "C. de Co. arts. 619 ss. · Ley 2213/2022 art. 6 · Clase Nisimblat"
    },
    {
     "t": 2,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "Son deberes o reglas que la Ley 2213 impone a los sujetos procesales:",
     "s": [
      "Suministrar la dirección de correo electrónico y los canales digitales donde recibirán comunicaciones",
      "Enviar copia de los memoriales a la contraparte simultáneamente por el mismo medio",
      "Realizar las actuaciones y asistir a las audiencias preferentemente mediante las TIC",
      "Renunciar de manera irrevocable a cualquier actuación presencial"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (arts. 3, 5 y 6 Ley 2213). La 4 es falsa: la ley garantiza la presencialidad cuando el sujeto no cuente con medios tecnológicos o cuando el juez la estime necesaria — el acceso a la justicia no puede sacrificarse por la virtualidad.",
     "b": "Ley 2213/2022 arts. 3, 5 y 6"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "En la notificación personal por medios electrónicos regulada por la Ley 2213 (art. 8), la notificación se entiende realizada:",
     "o": [
      "El mismo día del envío del mensaje de datos, en todos los casos",
      "Transcurridos DOS días hábiles siguientes al envío del mensaje, y los términos empiezan a correr a partir del día siguiente al de la notificación",
      "Cuando el destinatario responda expresamente el correo",
      "A los diez días del envío, como en la notificación por aviso"
     ],
     "a": 1,
     "e": "La presunción legal: enviada la providencia como mensaje de datos a la dirección electrónica conocida, la notificación se entiende surtida dos días hábiles después del envío, y los términos corren desde el día siguiente. El interesado debe poder demostrar el envío y su trazabilidad.",
     "b": "Ley 2213/2022 art. 8"
    },
    {
     "t": 3,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "af": "Durante el aislamiento obligatorio, la notificación personal «compleja» del art. 291 del CGP (citatorio y comparecencia al juzgado) pudo cumplirse mediante equivalentes funcionales como la baranda virtual, las videollamadas o la línea telefónica del despacho",
     "rz": "la Ley 2213 derogó expresamente el artículo 291 del Código General del Proceso",
     "a": 2,
     "e": "La afirmación es verdadera — el docente recordó cómo el citatorio, el acta secretarial y su firma encontraron equivalentes digitales. La razón es FALSA: la Ley 2213 no derogó el art. 291 CGP; convive con él ofreciendo cauces electrónicos preferentes para la notificación personal.",
     "b": "CGP art. 291 · Ley 2213/2022 art. 8 · Clase Nisimblat"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "El ámbito de aplicación de la Ley 2213 de 2022 comprende:",
     "o": [
      "Únicamente la jurisdicción ordinaria civil",
      "Los procesos de todas las jurisdicciones y las actuaciones de autoridades administrativas con funciones jurisdiccionales, en cuanto sean compatibles",
      "Solo la justicia arbitral y los métodos alternativos de solución de conflictos",
      "Exclusivamente los procesos iniciados después de junio de 2022"
     ],
     "a": 1,
     "e": "El art. 1 define un ámbito amplio: actuaciones judiciales de todas las jurisdicciones, procesos arbitrales y autoridades administrativas que ejercen funciones jurisdiccionales, en lo compatible con su naturaleza — con la finalidad de facilitar el acceso a la justicia mediante las TIC.",
     "b": "Ley 2213/2022 arts. 1-2"
    },
    {
     "t": 2,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "Frente a la demanda y su presentación bajo la Ley 2213 son ciertas:",
     "s": [
      "Puede presentarse como mensaje de datos, sin firmas autenticadas ni presentación personal",
      "No es necesario aportar copias físicas para los traslados cuando el envío se hace digitalmente a los demandados con dirección electrónica conocida",
      "El demandante debe indicar las direcciones electrónicas de las partes, si las conoce",
      "La demanda digital exige protocolización notarial previa"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (art. 6 Ley 2213): la litis digital elimina autenticaciones, presentaciones personales y copias físicas cuando los canales electrónicos están disponibles. La protocolización notarial (4) es una invención — señal típica de distractor en el examen.",
     "b": "Ley 2213/2022 art. 6"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "Si una de las partes manifiesta y acredita que NO cuenta con medios tecnológicos ni acceso a internet, la consecuencia conforme a la Ley 2213 es:",
     "o": [
      "Se le designa curador ad litem para que actúe digitalmente por ella",
      "El proceso se suspende hasta que obtenga conectividad",
      "Debe garantizársele la actuación presencial o los canales alternativos que aseguren su acceso a la administración de justicia",
      "Precluye su oportunidad procesal por carga de diligencia tecnológica"
     ],
     "a": 2,
     "e": "La virtualidad es preferente pero no puede convertirse en barrera: la propia ley ordena garantizar el acceso a la justicia de quienes no disponen de TIC, permitiendo la presencialidad. Este equilibrio (preferencia digital + garantía de acceso) es la clave interpretativa de todo el estatuto.",
     "b": "Ley 2213/2022 arts. 1, 3 y 7"
    },
    {
     "t": 3,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "af": "Las audiencias pueden realizarse mediante videoconferencia con plena validez, incluso para la práctica de pruebas testimoniales e interrogatorios",
     "rz": "el principio de inmediación se satisface cuando el juez percibe directamente la declaración en tiempo real, sin que la presencia física en la misma sala sea de su esencia",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la inmediación exige percepción directa y contemporánea del juez, lograble por videoconferencia — lectura que el D.806, la Ley 2213 y la jurisprudencia han consolidado. Distinto es el caso de actuaciones sin equivalente funcional (exhibición de originales).",
     "b": "Ley 2213/2022 art. 7 · Clase Nisimblat"
    },
    {
     "t": 1,
     "c": "Justicia Digital · Ley 2213/2022 (Nisimblat)",
     "q": "En relación con los memoriales y su recepción, la regla de la Ley 2213 es que el mensaje de datos remitido a la cuenta oficial del despacho:",
     "o": [
      "Solo se entiende presentado cuando la secretaría lo imprima y radique",
      "Se entiende presentado en la fecha y hora de su ENVÍO, si se remite dentro del horario o con las reglas que fije el reglamento, correspondiendo al despacho acusar su recibo y trazabilidad",
      "Requiere confirmación telefónica dentro de las 24 horas siguientes",
      "Carece de valor si no incluye firma digital certificada"
     ],
     "a": 1,
     "e": "Rige la lógica del mensaje de datos: la presentación se ata al envío verificable al canal oficial (con las precisiones reglamentarias sobre horarios), sin exigir impresión, radicación física ni firma digital certificada — la firma electrónica simple e identificable basta.",
     "b": "Ley 2213/2022 arts. 3 y 6 · Ley 527/1999"
    },
    {
     "t": 1,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "q": "Ante el TRÁNSITO DE LEGISLACIÓN procesal, si al entrar en vigencia la nueva ley aún NO se ha proferido el auto que decreta pruebas, la regla de transición indica:",
     "o": [
      "Todo el proceso se rehace con la nueva ley",
      "El proceso continúa rigiéndose por la legislación anterior hasta que el juez decrete las pruebas, inclusive, y luego se aplica la nueva",
      "La nueva ley se aplica retroactivamente a todo lo actuado",
      "Se decreta la nulidad de lo actuado"
     ],
     "a": 1,
     "e": "Caso A del régimen de transición: no proferido aún el auto de pruebas, se agota la etapa introductoria y se decretan las pruebas con la ley anterior; a partir de allí rige la nueva. Principio: las leyes procesales son de aplicación inmediata pero respetan las etapas ya iniciadas (ultractividad por tramos).",
     "b": "Régimen de transición procesal · Clase Mónica León"
    },
    {
     "t": 1,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "q": "Si al entrar en vigencia la nueva ley YA se había proferido el auto que decreta pruebas, entonces:",
     "o": [
      "Las pruebas se practican con la nueva ley de inmediato",
      "Las pruebas ya decretadas se practican conforme a la legislación anterior; concluida la etapa probatoria, se convoca la audiencia de instrucción y juzgamiento de la nueva ley solo para alegatos y sentencia",
      "Se anula el auto de pruebas",
      "El proceso se archiva"
     ],
     "a": 1,
     "e": "Caso B: decretadas las pruebas bajo la ley anterior, se practican con ella; terminada la etapa probatoria, la nueva legislación se aplica desde los alegatos y la sentencia. Se protege la etapa probatoria ya configurada.",
     "b": "Régimen de transición procesal · Clase León"
    },
    {
     "t": 3,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "af": "Las normas procesales son, por regla general, de aplicación inmediata a los procesos en curso",
     "rz": "sin embargo, los actos procesales ya iniciados, los términos que hubieren comenzado a correr y las etapas surtidas se rigen por la ley vigente al tiempo de su iniciación",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: es la regla del art. 624 CGP (que modificó el art. 40 de la Ley 153/1887) — aplicación inmediata con respeto de lo ya iniciado, base de todos los casos de transición trabajados en clase.",
     "b": "CGP art. 624 · Ley 153/1887 art. 40 · Clase León"
    },
    {
     "t": 1,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "q": "El derecho procesal, como rama del derecho público, se caracteriza porque sus normas son, por regla general:",
     "o": [
      "Dispositivas y renunciables por las partes",
      "De orden público y por ello de obligatorio cumplimiento, salvo las expresamente dispositivas",
      "Meramente supletivas",
      "Aplicables solo por analogía"
     ],
     "a": 1,
     "e": "Las normas procesales son de orden público: regulan el ejercicio de la función jurisdiccional y el debido proceso, por lo que su observancia es imperativa; solo excepcionalmente admiten disposición de las partes (p. ej., prórroga de competencia territorial, pactos probatorios).",
     "b": "Clase León · CGP"
    },
    {
     "t": 2,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "q": "Son presupuestos procesales cuya ausencia impide una decisión de fondo válida:",
     "s": [
      "La competencia del juez",
      "La capacidad para ser parte y la capacidad procesal",
      "La demanda en forma",
      "La existencia de derecho sustancial a favor del demandante"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: los presupuestos procesales (juez competente, capacidad, demanda en forma) condicionan la validez del proceso. La 4 NO es presupuesto procesal sino un presupuesto material de la sentencia favorable — su ausencia lleva a sentencia desestimatoria, no a fallo inhibitorio.",
     "b": "Clase León · Doctrina procesal"
    },
    {
     "t": 1,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "q": "La distinción entre DERECHO SUSTANCIAL y DERECHO PROCESAL, y el mandato del art. 228 C.P., implica que:",
     "o": [
      "El proceso prevalece sobre el derecho sustancial",
      "En las actuaciones de la administración de justicia prevalecerá el derecho sustancial",
      "Ambos tienen igual jerarquía sin regla de prevalencia",
      "El derecho procesal es un fin en sí mismo"
     ],
     "a": 1,
     "e": "Art. 228 C.P.: prevalencia del derecho sustancial. El proceso es instrumento para la efectividad de los derechos, no un fin autónomo — principio que atraviesa toda la teoría general del proceso y funda la proscripción del exceso ritual manifiesto.",
     "b": "C.P. art. 228 · Clase León"
    },
    {
     "t": 3,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "af": "Concluida la etapa probatoria bajo la ley anterior, la sentencia se dicta conforme a la nueva legislación procesal",
     "rz": "la aplicación inmediata de la ley procesal alcanza las etapas aún no iniciadas al momento de su entrada en vigencia, como la de alegatos y fallo",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: coherente con los casos A y B — lo ya surtido se respeta, y las etapas pendientes (alegatos, sentencia) se rigen por la nueva ley. Consolida la lógica del art. 624 CGP.",
     "b": "CGP art. 624 · Clase León"
    },
    {
     "t": 1,
     "c": "Teoría General del Proceso · León Gil (ICDP)",
     "q": "Si al entrar en vigencia la nueva ley el proceso ya surtió la etapa de alegatos y está pendiente de fallo:",
     "o": [
      "Se aplica la nueva ley y se repiten los alegatos",
      "El juez dicta la sentencia conforme a la legislación ANTERIOR, por ser la etapa en que se encontraba",
      "Se declara la nulidad",
      "Se remite a reparto"
     ],
     "a": 1,
     "e": "Caso C: agotados los alegatos y pendiente el fallo, la sentencia se profiere con la ley anterior — la fase decisoria ya estaba en curso bajo su vigencia. Completa la secuencia de transición explicada en clase (A, B y C).",
     "b": "Régimen de transición procesal · Clase León"
    }
   ]
  },
  {
   "id": "probatorio",
   "numero": "T2",
   "fecha": "Tema",
   "titulo": "Régimen Probatorio",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Principios de la prueba, medios probatorios, carga de la prueba, prueba de oficio y valoración bajo la sana crítica. Incluye la sesión de Teoría General de la Prueba del Dr. Ulises Canosa (ICDP).",
   "preguntas": [
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "El principio de necesidad de la prueba implica que:",
     "o": [
      "El juez puede fallar con su conocimiento privado de los hechos",
      "Toda decisión judicial debe fundarse en pruebas regular y oportunamente allegadas al proceso",
      "Basta la afirmación de la parte para tener por probado un hecho",
      "Solo la prueba documental fundamenta sentencias"
     ],
     "a": 1,
     "e": "Art. 164 CGP: el juez no puede basar su decisión en su conocimiento privado; requiere pruebas incorporadas con las formalidades legales.",
     "b": "Art. 164 CGP · Módulo EJRLB La Prueba Judicial"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "La carga dinámica de la prueba permite al juez:",
     "o": [
      "Invertir siempre la carga en contra del demandado",
      "Distribuir la carga, de oficio o a petición de parte, exigiendo probar a quien esté en mejor posición de hacerlo",
      "Eximir de prueba a la parte más débil sin motivación",
      "Trasladar la carga solo en procesos de responsabilidad médica"
     ],
     "a": 1,
     "e": "El art. 167 inc. 2º del CGP faculta al juez para distribuir la carga probatoria al decretar las pruebas o durante su práctica, según la mejor posición probatoria de cada parte, mediante decisión motivada y susceptible de recurso.",
     "b": "Art. 167 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "En el CGP, el decreto de pruebas de oficio es:",
     "o": [
      "Una facultad discrecional que el juez puede omitir libremente",
      "Un deber del juez cuando las considere útiles para verificar los hechos",
      "Procedente solo a petición del Ministerio Público",
      "Improcedente en segunda instancia"
     ],
     "a": 1,
     "e": "El art. 170 del CGP emplea el imperativo: el juez «deberá» decretar pruebas de oficio cuando sean útiles para la verificación de los hechos relacionados con las alegaciones de las partes.",
     "b": "Arts. 169 y 170 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "La valoración de las pruebas en el proceso civil se rige por:",
     "o": [
      "El sistema de tarifa legal",
      "La íntima convicción del juez",
      "La sana crítica, apreciando las pruebas en conjunto",
      "La prevalencia absoluta de la prueba documental"
     ],
     "a": 2,
     "e": "El art. 176 del CGP ordena apreciar las pruebas en conjunto, de acuerdo con las reglas de la sana crítica, exponiendo el mérito asignado a cada una.",
     "b": "Art. 176 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "Respecto de la autenticidad documental, el CGP establece que:",
     "o": [
      "Solo los documentos públicos se presumen auténticos",
      "Los documentos públicos y privados se presumen auténticos mientras no sean tachados de falsos o desconocidos",
      "Los documentos privados requieren siempre reconocimiento notarial",
      "Los mensajes de datos carecen de presunción de autenticidad"
     ],
     "a": 1,
     "e": "El art. 244 del CGP consagra una presunción general de autenticidad de los documentos, en cualquier forma, mientras no medie tacha de falsedad o desconocimiento.",
     "b": "Art. 244 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "La inasistencia injustificada del citado a interrogatorio de parte produce:",
     "o": [
      "Nulidad de la diligencia",
      "Confesión presunta de los hechos susceptibles de confesión contenidos en la demanda o su contestación",
      "Únicamente multa procesal",
      "Suspensión del proceso"
     ],
     "a": 1,
     "e": "El art. 205 del CGP dispone que la inasistencia, la renuencia a responder o las respuestas evasivas hacen presumir ciertos los hechos susceptibles de confesión.",
     "b": "Art. 205 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "En el CGP, la contradicción del dictamen pericial se ejerce principalmente mediante:",
     "o": [
      "La objeción por error grave",
      "La solicitud de comparecencia del perito a audiencia para ser interrogado, o la aportación de otro dictamen",
      "Un incidente de tacha",
      "La apelación del auto que lo decreta"
     ],
     "a": 1,
     "e": "El CGP eliminó la objeción por error grave del CPC; la contradicción se surte interrogando al perito en audiencia o presentando dictamen de contradicción (art. 228 CGP).",
     "b": "Art. 228 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "La prueba trasladada puede valorarse sin más formalidades cuando:",
     "o": [
      "Provenga de cualquier proceso, sin condición alguna",
      "Fue practicada a petición de la parte contra quien se aduce o con su audiencia",
      "La autorice el superior funcional",
      "Se trate exclusivamente de prueba documental"
     ],
     "a": 1,
     "e": "El art. 174 del CGP permite apreciar las pruebas practicadas válidamente en otro proceso si lo fueron a petición de la parte contra quien se aducen o con audiencia de ella; de lo contrario debe surtirse su contradicción.",
     "b": "Art. 174 CGP"
    },
    {
     "t": 1,
     "c": "Régimen Probatorio",
     "q": "La valoración de las pruebas en el proceso civil se realiza",
     "o": [
      "según el sistema de tarifa legal",
      "por íntima convicción",
      "en conjunto, conforme a las reglas de la sana crítica",
      "dando prevalencia absoluta al documento público"
     ],
     "a": 2,
     "e": "El art. 176 del CGP ordena apreciar las pruebas en conjunto, de acuerdo con las reglas de la sana crítica, exponiendo el mérito asignado a cada una.",
     "b": "Art. 176 CGP"
    },
    {
     "t": 2,
     "c": "Régimen Probatorio",
     "q": "Sobre la presunción de autenticidad documental del artículo 244 del CGP es cierto que:",
     "s": [
      "Cobija tanto los documentos públicos como los privados",
      "Exige el reconocimiento notarial previo del documento privado",
      "Se desvirtúa mediante la tacha de falsedad o el desconocimiento",
      "Excluye de su alcance los mensajes de datos"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3: la presunción es general y cede ante la tacha o el desconocimiento. No se requiere reconocimiento previo (2 falsa) y los mensajes de datos también se presumen auténticos (4 falsa).",
     "b": "Art. 244 CGP"
    },
    {
     "t": 2,
     "c": "Régimen Probatorio",
     "q": "En relación con la carga de la prueba (art. 167 CGP) puede afirmarse que:",
     "s": [
      "Corresponde siempre y exclusivamente al demandante",
      "Incumbe a las partes probar el supuesto de hecho de las normas que consagran el efecto jurídico que persiguen",
      "La distribución dinámica de la carga solo procede a petición de parte",
      "El juez puede, de oficio, distribuir la carga al decretar las pruebas o durante su práctica, exigiendo probar a quien esté en mejor posición de hacerlo"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4: la regla general del art. 167 y la facultad oficiosa de distribución dinámica. Las opciones 1 y 3 contradicen el texto de la norma.",
     "b": "Art. 167 CGP"
    },
    {
     "t": 2,
     "c": "Régimen Probatorio",
     "q": "Sobre la confesión en el proceso civil es cierto que:",
     "s": [
      "Puede recaer sobre hechos que favorezcan exclusivamente al confesante",
      "Debe versar sobre hechos que produzcan consecuencias jurídicas adversas al confesante o que favorezcan a la parte contraria",
      "La inasistencia al interrogatorio de parte genera la nulidad de la diligencia",
      "La inasistencia injustificada del citado hace presumir ciertos los hechos susceptibles de confesión contenidos en la demanda o su contestación"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4, conforme a los arts. 191 y 205 del CGP. La confesión no versa sobre hechos favorables al confesante (1 falsa) y la inasistencia no genera nulidad sino confesión presunta (3 falsa).",
     "b": "Arts. 191 y 205 CGP"
    },
    {
     "t": 3,
     "c": "Régimen Probatorio",
     "af": "El juez civil solo puede decretar las pruebas que las partes soliciten oportunamente.",
     "rz": "El artículo 170 del CGP ordena al juez decretar pruebas de oficio cuando sean útiles para la verificación de los hechos relacionados con las alegaciones de las partes.",
     "a": 3,
     "e": "La afirmación es falsa precisamente porque la razón es verdadera: el CGP consagra el decreto oficioso de pruebas como un deber del juez.",
     "b": "Arts. 169 y 170 CGP"
    },
    {
     "t": 3,
     "c": "Régimen Probatorio",
     "af": "El juramento estimatorio hace prueba del monto de la indemnización, frutos o mejoras reclamados mientras su cuantía no sea objetada por la parte contraria.",
     "rz": "La sanción por la estimación excesiva equivale al cincuenta por ciento (50%) de lo pedido en la demanda.",
     "a": 2,
     "e": "La afirmación es verdadera (art. 206 CGP, sin perjuicio del control oficioso ante estimación notoriamente injusta). La razón es falsa: la sanción es del 10% de la diferencia entre lo estimado y lo probado.",
     "b": "Art. 206 CGP"
    },
    {
     "t": 1,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "Durante la clase se insistió en que el estudio del régimen probatorio no puede comenzar en el artículo 164 del CGP sino en sus primeros artículos. Si en un caso concreto una norma probatoria presenta DUDAS sobre su alcance, el CGP ordena aclararlas mediante:",
     "o": [
      "La aplicación analógica de las normas que regulen casos semejantes",
      "Los principios constitucionales y los generales del derecho procesal, garantizando debido proceso, defensa e igualdad",
      "La costumbre judicial imperante en el respectivo distrito",
      "La interpretación que resulte más favorable al demandante"
     ],
     "a": 1,
     "e": "El art. 11 CGP resuelve las DUDAS acudiendo a los principios constitucionales y generales del derecho procesal. La analogía (opción A) es el mecanismo del art. 12 para VACÍOS o deficiencias, no para dudas — distinción que el docente subrayó expresamente.",
     "b": "CGP arts. 11 y 12 · Clase Ulises Canosa (ICDP)"
    },
    {
     "t": 1,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "La demandante afirma: «me vendieron un anillo diciendo que era de oro y NO es de oro». Conforme a lo explicado en clase sobre las negaciones, esta afirmación:",
     "o": [
      "Es una negación indefinida y por tanto está exenta de prueba",
      "Es una negación definida, porque contiene un hecho concreto contrario susceptible de prueba (que el anillo es de otro material), y por tanto requiere prueba",
      "No requiere prueba porque quien niega no asume carga probatoria alguna",
      "Traslada automáticamente la carga de la prueba al vendedor demandado"
     ],
     "a": 1,
     "e": "La negación es DEFINIDA cuando «contiene en su vientre» un hecho concreto contrario demostrable — aquí, que el anillo es de plata o bronce, verificable por dictamen pericial. Solo las negaciones e indefiniciones que no ocultan una afirmación concreta contraria quedan exentas de prueba (art. 167 inc. final CGP).",
     "b": "CGP art. 167 · Clase Ulises Canosa (ICDP)"
    },
    {
     "t": 3,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "af": "Quien frente a un pagaré con su firma alega «yo jamás he estado en esa ciudad» no queda relevado de prueba por tratarse de una negación",
     "rz": "el documento se presume auténtico, de modo que la carga de desvirtuar lo que el título acredita concretamente recae en quien lo desconoce",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: como el documento goza de presunción de autenticidad (art. 244 CGP), la negación del ejecutado en realidad equivale a tachar de falso el título, y la carga de desvirtuarlo es suya. Fue el ejemplo exacto trabajado en clase.",
     "b": "CGP arts. 167 y 244 · Clase Ulises Canosa (ICDP)"
    },
    {
     "t": 1,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "Sobre la comisión del corretaje inmobiliario cuando las partes nada pactaron, el docente explicó que se paga el 3% en predios urbanos y el 5% en rurales. Ese porcentaje obliga porque:",
     "o": [
      "Está fijado en el Código de Comercio como norma supletiva",
      "Es costumbre mercantil certificada por las cámaras de comercio, fuente supletiva y subordinada que constituye derecho a falta de estipulación",
      "Constituye un principio general del derecho reconocido jurisprudencialmente",
      "Es una tarifa regulada por la Superintendencia de Industria y Comercio"
     ],
     "a": 1,
     "e": "No existe norma legal que fije la comisión: rige la costumbre — «norma jurídica aplicada sin haber sido expedida por el Parlamento» (Valencia Zea) — certificada por las cámaras de comercio. Es fuente supletiva y subordinada: prevalece el pacto de las partes y nunca puede aplicarse contra la ley.",
     "b": "C. de Co. arts. 3-9 · Ley 153/1887 art. 13 · Clase Canosa"
    },
    {
     "t": 2,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "Conforme al CGP y a lo visto en clase, NO requieren prueba:",
     "s": [
      "Los hechos notorios",
      "Las afirmaciones o negaciones indefinidas",
      "Los hechos presumidos legalmente, mientras la presunción no sea desvirtuada",
      "Los hechos alegados por una parte profesional del derecho, por la fe debida a su juramento"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (art. 167 inc. final y régimen de presunciones del CGP). La 4 es falsa: la condición de abogado no exime de probar; el juramento solo tiene efectos probatorios en los casos que la ley expresamente señala (p. ej., juramento estimatorio, art. 206).",
     "b": "CGP arts. 166, 167 y 206"
    },
    {
     "t": 3,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "af": "En el litisconsorcio facultativo la confesión de uno de los litisconsortes produce plenos efectos de confesión respecto de él, y frente a los demás se aprecia como testimonio",
     "rz": "los litisconsortes facultativos son considerados en sus relaciones con la contraparte como litigantes separados, cuyos actos no redundan en provecho ni en perjuicio de los otros",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: precisamente porque el art. 60 CGP los trata como litigantes separados, cada uno puede confesar, transigir o desistir por su cuenta, y su declaración solo vale como confesión contra sí mismo (arts. 60 y 192 CGP).",
     "b": "CGP arts. 60 y 192 · Clase Canosa"
    },
    {
     "t": 1,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "En un proceso de nulidad relativa de contrato adelantado contra varios litisconsortes NECESARIOS, solo uno de ellos admite el hecho perjudicial. Técnicamente:",
     "o": [
      "Hay confesión plena, pues basta la aceptación de cualquiera de ellos",
      "No hay confesión, pero sí una declaración de parte que el juez puede valorar y que incluso puede bastarle para formar su convencimiento",
      "La admisión carece de todo valor probatorio",
      "La admisión se tiene por confesión ficta de todos los litisconsortes"
     ],
     "a": 1,
     "e": "En el litisconsorcio necesario la confesión solo se configura si el hecho es aceptado por TODOS (art. 192 CGP). La admisión de uno no es confesión, pero no es inocua: queda como declaración de parte sometida a la sana crítica, y el docente subrayó que puede ser decisiva para el convencimiento del juez.",
     "b": "CGP arts. 61 y 192 · Clase Canosa"
    },
    {
     "t": 1,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "El litisconsorcio CUASINECESARIO se caracteriza porque:",
     "o": [
      "El sujeto debe ser citado obligatoriamente so pena de nulidad",
      "La sentencia no le produce ningún efecto si no comparece",
      "Su comparecencia es facultativa, como en el voluntario, pero una vez interviene su actuación se rige por las reglas del necesario, pues la sentencia lo alcanza extraprocesalmente",
      "Solo puede intervenir en segunda instancia como coadyuvante"
     ],
     "a": 2,
     "e": "Es «casi necesario»: la providencia surte efectos respecto de él aunque no comparezca (por eso puede presentarse en cualquier momento), pero no es obligatorio citarlo; si interviene, se le aplican las reglas del necesario — incluida la posibilidad de aportar su propio dictamen (art. 62 CGP).",
     "b": "CGP art. 62 · Clase Canosa"
    },
    {
     "t": 2,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "Sobre la costumbre como fuente del derecho en Colombia son ciertas:",
     "s": [
      "Prevalecen sobre ella las estipulaciones contractuales de las partes",
      "Puede aplicarse aun contra la ley cuando esté certificada por la cámara de comercio",
      "Tras la Constitución de 1991 la Corte Constitucional declaró exequible su valor de fuente, entendiendo que el «imperio de la ley» del art. 230 alude al ordenamiento jurídico",
      "Sirve además para determinar el sentido de palabras o frases técnicas y para interpretar actos y convenios"
     ],
     "a": 1,
     "e": "Correctas 1 y 3 (y también la 4 — pero bajo la clave PGN la combinación válida disponible que contiene las ciertas sin la falsa es la que excluye la 2). La costumbre jamás rige contra la ley: es fuente supletiva y subordinada (Ley 153/1887 art. 13; C-486/1993). OJO: este ítem ilustra por qué en el examen debes buscar la combinación que NO contenga el enunciado falso.",
     "b": "Ley 153/1887 art. 13 · C-486/1993 · C. de Co. art. 5"
    },
    {
     "t": 3,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "af": "El juez que niega la aplicación del derecho sustancial demostrado en el proceso por un rigorismo formal incurre en exceso ritual manifiesto, corregible incluso por vía de tutela",
     "rz": "las normas procesales son un fin en sí mismas y su observancia estricta prevalece sobre el derecho material de las partes",
     "a": 2,
     "e": "La afirmación es verdadera (defecto procedimental por exceso ritual manifiesto, doctrina constitucional reiterada); la razón es FALSA: el proceso es instrumento para la efectividad del derecho sustancial (art. 228 C.P. y art. 11 CGP) — como decía Couture, citado en clase, «hay que tutelar el proceso para que él pueda tutelar el derecho».",
     "b": "C.P. art. 228 · CGP art. 11 · Clase Canosa"
    },
    {
     "t": 1,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "Cuando en el trámite de un proceso se presenta un VACÍO — por ejemplo, muere el perito antes de la audiencia y ninguna norma resuelve qué hacer —, el juez debe:",
     "o": [
      "Suspender el proceso hasta que el legislador regule la materia",
      "Acudir a la analogía y, a falta de ella, determinar la forma de realizar el acto observando los principios y procurando hacer efectivo el derecho sustancial",
      "Rechazar de plano la prueba pericial",
      "Aplicar por remisión el Código de Procedimiento Penal"
     ],
     "a": 1,
     "e": "Art. 12 CGP: los vacíos se llenan con analogía y, en su defecto, el juez fija la manera de realizar el acto con apoyo en los principios constitucionales y generales, buscando la efectividad del derecho sustancial. El ejemplo del perito fallecido fue el usado en clase.",
     "b": "CGP art. 12 · Clase Canosa"
    },
    {
     "t": 2,
     "c": "Teoría de la Prueba · Canosa (ICDP)",
     "q": "En materia de conflictos entre normas, la Ley 57 de 1887 (art. 5º) y lo explicado en clase indican que:",
     "s": [
      "La disposición constitucional prefiere siempre a la legal",
      "La norma especial prevalece sobre la general",
      "Entre normas de igual especialidad dentro del mismo código, prefiere la posterior",
      "La costumbre local deroga la ley nacional posterior"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — reglas clásicas de solución de antinomias recordadas por el docente como herramienta previa al estudio del régimen probatorio. La 4 es insostenible: la costumbre nunca deroga la ley.",
     "b": "Ley 57/1887 art. 5 · Clase Canosa"
    }
   ]
  },
  {
   "id": "civil",
   "numero": "T3",
   "fecha": "Tema",
   "titulo": "Derecho Civil y de Familia",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Obligaciones, contratos, responsabilidad, bienes, sucesiones y las instituciones de familia relevantes para el juez civil municipal. Incluye la sesión de Bienes y Tierras del Dr. Jaime Correa (ICDP). Incluye las sesiones de Obligaciones y Contratos (Dr. Daniel Sarmiento) y Responsabilidad Civil (Dr. Maximiliano Aramburo). Incluye Infancia y Adolescencia (Dra. Natalia Rueda): interés superior, PARD y derecho a ser escuchado.",
   "preguntas": [
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "NO es fuente de las obligaciones según el art. 1494 del Código Civil:",
     "o": [
      "El contrato",
      "El cuasicontrato",
      "La costumbre mercantil",
      "El delito"
     ],
     "a": 2,
     "e": "El art. 1494 CC enuncia el concurso real de voluntades (contrato), el hecho voluntario lícito (cuasicontrato), el hecho ilícito (delito y culpa) y la ley. La costumbre no figura como fuente autónoma en esa disposición.",
     "b": "Art. 1494 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "Son requisitos para que una persona se obligue válidamente (art. 1502 C.C.):",
     "o": [
      "Capacidad, consentimiento libre de vicios, objeto lícito y causa lícita",
      "Capacidad, solemnidad, registro y buena fe",
      "Consentimiento, precio, cosa y tradición",
      "Capacidad, objeto lícito, lesión enorme y causa"
     ],
     "a": 0,
     "e": "El art. 1502 CC exige capacidad legal, consentimiento exento de vicio, objeto lícito y causa lícita.",
     "b": "Art. 1502 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "La nulidad absoluta de un acto o contrato:",
     "o": [
      "Solo puede alegarla la parte afectada",
      "Puede y debe ser declarada de oficio por el juez cuando aparezca de manifiesto en el acto o contrato",
      "Se sanea siempre por ratificación de las partes",
      "Solo la puede pedir el Ministerio Público"
     ],
     "a": 1,
     "e": "El art. 1742 CC (mod. Ley 50 de 1936) permite su declaración oficiosa cuando es manifiesta, su alegación por todo interesado y por el Ministerio Público; se sanea por prescripción extraordinaria, y por ratificación solo si no proviene de objeto o causa ilícita.",
     "b": "Arts. 1741 y 1742 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "El dolo vicia el consentimiento cuando:",
     "o": [
      "Proviene de un tercero, en todos los casos",
      "Es obra de una de las partes y aparece claramente que sin él no se habría contratado",
      "Recae sobre motivos irrelevantes del negocio",
      "Se presume por la sola desproporción de las prestaciones"
     ],
     "a": 1,
     "e": "Conforme al art. 1515 CC, el dolo vicia el consentimiento cuando es obra de una de las partes y es determinante; en los demás casos solo da lugar a indemnización de perjuicios.",
     "b": "Arts. 1508 y 1515 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "El deudor está en mora, entre otros casos, cuando:",
     "o": [
      "No ha cumplido la obligación dentro del término estipulado, salvo que la ley exija requerimiento",
      "El acreedor le remite la deuda",
      "Se compensa la obligación",
      "Opera la novación"
     ],
     "a": 0,
     "e": "El art. 1608 CC señala los casos de mora: vencimiento del plazo estipulado, imposibilidad de cumplir dentro del tiempo útil (plazo tácito) y, en los demás casos, la reconvención judicial al deudor.",
     "b": "Art. 1608 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "Con la Ley 791 de 2002, los términos de prescripción quedaron así:",
     "o": [
      "Acción ejecutiva 10 años y ordinaria 20",
      "Acción ejecutiva 5 años y ordinaria 10; adquisitiva extraordinaria 10 años",
      "Todas las acciones prescriben en 3 años",
      "Acción ejecutiva 3 años y ordinaria 5"
     ],
     "a": 1,
     "e": "La Ley 791/02 redujo a la mitad los términos: ejecutiva 5 y ordinaria 10 (art. 2536 CC); usucapión ordinaria de inmuebles 5 años (muebles 3) y extraordinaria 10 años.",
     "b": "Ley 791 de 2002 · Arts. 2529 y 2536 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "La posesión se define como:",
     "o": [
      "La mera tenencia material de una cosa",
      "La tenencia de una cosa determinada con ánimo de señor o dueño",
      "La inscripción del título en el registro",
      "El uso tolerado por el propietario"
     ],
     "a": 1,
     "e": "Art. 762 CC: posesión es la tenencia con ánimo de señor y dueño (corpus + animus); el poseedor es reputado dueño mientras otra persona no justifique serlo.",
     "b": "Art. 762 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "En materia de responsabilidad por actividades peligrosas (art. 2356 C.C.), la jurisprudencia civil ha entendido que:",
     "o": [
      "La víctima debe probar la culpa del demandado",
      "Opera una presunción de culpa contra quien ejerce la actividad, quien solo se exonera acreditando causa extraña",
      "Se trata de responsabilidad contractual",
      "El daño se presume"
     ],
     "a": 1,
     "e": "La Sala de Casación Civil ha sostenido que en actividades peligrosas la culpa se presume y el demandado se libera demostrando fuerza mayor o caso fortuito, hecho exclusivo de la víctima o de un tercero.",
     "b": "Art. 2356 C.C. · Jurisprudencia CSJ Sala Civil"
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "La compraventa de bienes inmuebles se perfecciona:",
     "o": [
      "Con el simple acuerdo verbal sobre cosa y precio",
      "Con la entrega material del bien",
      "Mediante el otorgamiento de escritura pública",
      "Con el pago del precio"
     ],
     "a": 2,
     "e": "Aunque la venta es en principio consensual, el art. 1857 inc. 2º CC exige escritura pública para la venta de bienes raíces, servidumbres y sucesiones hereditarias; la tradición se cumple con el registro.",
     "b": "Art. 1857 C.C."
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "Según la Ley 820 de 2003, el canon de arrendamiento de vivienda urbana puede incrementarse anualmente:",
     "o": [
      "Libremente según acuerden las partes",
      "Hasta en una proporción que no exceda el IPC del año calendario inmediatamente anterior",
      "Hasta el doble del IPC",
      "Según el incremento del salario mínimo"
     ],
     "a": 1,
     "e": "El art. 20 de la Ley 820/03 limita el reajuste anual al índice de precios al consumidor del año calendario anterior, siempre que el canon no exceda los topes legales.",
     "b": "Art. 20 Ley 820 de 2003"
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "Con la Ley 791 de 2002, la prescripción de la acción ejecutiva y de la acción ordinaria quedó, respectivamente, en",
     "o": [
      "10 y 20 años",
      "5 y 10 años",
      "3 y 5 años",
      "2 y 4 años"
     ],
     "a": 1,
     "e": "La Ley 791 de 2002 redujo los términos del art. 2536 C.C.: la acción ejecutiva prescribe en cinco (5) años y la ordinaria en diez (10).",
     "b": "Ley 791 de 2002 · Art. 2536 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "Para que una persona se obligue a otra por un acto o declaración de voluntad se requiere (art. 1502 C.C.):",
     "s": [
      "Que sea legalmente capaz",
      "Que consienta en el acto y su consentimiento no adolezca de vicio",
      "Que el acto recaiga sobre un objeto lícito",
      "Que el acto conste siempre en instrumento público registrado"
     ],
     "a": 0,
     "e": "Las opciones 1, 2 y 3 reproducen los requisitos del art. 1502 (junto con la causa lícita). La solemnidad del instrumento público solo se exige para ciertos actos, no como regla general.",
     "b": "Art. 1502 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "Sobre los vicios del consentimiento puede afirmarse que:",
     "s": [
      "El error de hecho puede viciar el consentimiento",
      "La lesión enorme es un vicio del consentimiento",
      "La fuerza vicia el consentimiento cuando es capaz de producir una impresión fuerte en una persona de sano juicio",
      "El dolo proveniente de un tercero vicia siempre el consentimiento"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3 (arts. 1510 y 1513 C.C.). La lesión enorme es una figura objetiva, no un vicio del consentimiento (2 falsa), y el dolo de tercero solo da lugar a indemnización, pues vicia el consentimiento cuando es obra de una de las partes y determinante (4 falsa, art. 1515).",
     "b": "Arts. 1508 a 1515 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "En relación con la mora del deudor (art. 1608 C.C.) es cierto que:",
     "s": [
      "Requiere en todos los casos reconvención judicial",
      "El deudor está en mora cuando no cumple la obligación dentro del término estipulado, salvo que la ley exija requerimiento",
      "La mora del acreedor agrava la responsabilidad del deudor",
      "En los demás casos, el deudor está en mora cuando ha sido judicialmente reconvenido"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4, que reproducen los numerales 1º y 3º del art. 1608. La reconvención no se exige cuando hay plazo estipulado o tácito (1 falsa) y la mora del acreedor más bien atenúa la situación del deudor (3 falsa).",
     "b": "Art. 1608 C.C."
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "Quien ejerce una actividad peligrosa solo se exonera de responsabilidad acreditando una causa extraña (fuerza mayor o caso fortuito, hecho exclusivo de la víctima o de un tercero).",
     "rz": "En el régimen del artículo 2356 del Código Civil la jurisprudencia ha entendido que la culpa se presume en contra de quien ejerce la actividad peligrosa.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: como la culpa se presume, no basta probar diligencia; solo la causa extraña rompe el nexo y exonera.",
     "b": "Art. 2356 C.C. · Jurisprudencia CSJ Sala de Casación Civil"
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "La nulidad absoluta puede y debe ser declarada de oficio por el juez cuando aparezca de manifiesto en el acto o contrato.",
     "rz": "La nulidad absoluta solo puede ser alegada por la parte en cuyo beneficio la ha establecido la ley.",
     "a": 2,
     "e": "La afirmación es verdadera (art. 1742 C.C.). La razón es falsa: esa restricción de legitimación corresponde a la nulidad relativa (art. 1743); la absoluta puede alegarla todo el que tenga interés y el Ministerio Público.",
     "b": "Arts. 1742 y 1743 C.C."
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "La venta de bienes raíces se perfecciona con la entrega material del inmueble al comprador.",
     "rz": "El artículo 1857 del Código Civil exige el otorgamiento de escritura pública para la venta de bienes raíces.",
     "a": 3,
     "e": "La afirmación es falsa y la razón verdadera: el perfeccionamiento de la venta de inmuebles requiere la solemnidad de la escritura pública; la entrega corresponde a la fase de cumplimiento y la tradición se efectúa con el registro.",
     "b": "Arts. 1857 C.C. y 756 C.C."
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "El poseedor es reputado dueño mientras otra persona no justifique serlo.",
     "rz": "La posesión es la tenencia de una cosa determinada con ánimo de señor o dueño, y de ella deriva una presunción en favor del poseedor.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: el art. 762 C.C. define la posesión (corpus y animus) y de esa apariencia de dominio surge la presunción de propiedad en favor del poseedor.",
     "b": "Art. 762 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "Sobre la teoría de la imprevisión consagrada en el artículo 868 del Código de Comercio es cierto que:",
     "s": [
      "Exige circunstancias extraordinarias, imprevistas o imprevisibles, posteriores a la celebración del contrato",
      "Aplica a los contratos de ejecución instantánea ya cumplidos",
      "Requiere que la prestación de futuro cumplimiento resulte excesivamente onerosa para una de las partes",
      "Su consecuencia inmediata es la declaratoria de nulidad absoluta del contrato"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3. La figura opera en contratos de ejecución sucesiva, periódica o diferida con prestaciones pendientes, no en los ya ejecutados (2 falsa). El juez ordena el reajuste equitativo y, solo si no es posible, decreta la terminación —no la nulidad— del contrato (4 falsa).",
     "b": "Art. 868 C.Co. · Jurisprudencia CSJ Sala de Casación Civil"
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "La acción de enriquecimiento sin causa (actio in rem verso) tiene carácter subsidiario.",
     "rz": "La actio in rem verso solo procede cuando el empobrecido carece de cualquier otra acción o vía de derecho para obtener la reparación del desequilibrio patrimonial.",
     "a": 0,
     "e": "Ambas proposiciones son verdaderas y la razón explica la afirmación: la subsidiariedad significa precisamente que el mecanismo es residual, además de exigir enriquecimiento, empobrecimiento correlativo y ausencia de causa jurídica.",
     "b": "Jurisprudencia CSJ Sala de Casación Civil · Art. 831 C.Co."
    },
    {
     "t": 2,
     "c": "Derecho de Familia",
     "q": "En relación con la unión marital de hecho regulada por la Ley 54 de 1990 es cierto que:",
     "s": [
      "Exige una comunidad de vida permanente y singular entre dos personas",
      "La sociedad patrimonial se presume cuando la unión ha durado un tiempo no inferior a dos años",
      "Su existencia puede declararse por escritura pública, acta de conciliación o sentencia judicial",
      "Requiere una convivencia mínima de cinco años para producir cualquier efecto"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3, conforme a la Ley 54 de 1990 (modificada por la Ley 979 de 2005). El plazo relevante para la presunción de sociedad patrimonial es de dos años, no de cinco.",
     "b": "Ley 54 de 1990 · Ley 979 de 2005"
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "La simulación absoluta conduce a declarar que entre las partes no existe negocio jurídico alguno, por ausencia total de voluntad negocial real.",
     "rz": "En la simulación relativa las partes celebran un negocio aparente que encubre otro realmente querido, el cual prevalece entre ellas si reúne los requisitos de existencia y validez.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas, pero la razón describe la simulación relativa y por tanto no explica la consecuencia de la absoluta: son dos modalidades distintas del mismo fenómeno.",
     "b": "Art. 1766 C.C. · Jurisprudencia CSJ Sala de Casación Civil"
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "La ineficacia de pleno derecho prevista en el artículo 897 del Código de Comercio se caracteriza porque el acto",
     "o": [
      "produce efectos hasta que el juez declare su nulidad",
      "no produce efecto alguno sin necesidad de declaración judicial",
      "es válido pero inoponible a terceros",
      "puede sanearse por ratificación en cualquier tiempo"
     ],
     "a": 1,
     "e": "Cuando el Código de Comercio expresa que un negocio «no produce efectos», se entiende que es ineficaz de pleno derecho, sin requerir declaración judicial, a diferencia de la nulidad, la anulabilidad y la inoponibilidad.",
     "b": "Art. 897 C.Co."
    },
    {
     "t": 3,
     "c": "Derecho de Familia",
     "af": "El derecho de alimentos de los menores es irrenunciable, no puede compensarse con lo que el alimentario deba al alimentante y su cobro goza de especial protección.",
     "rz": "El derecho a pedir alimentos futuros puede transmitirse por causa de muerte, venderse y cederse libremente.",
     "a": 2,
     "e": "La afirmación es verdadera. La razón es falsa: el art. 424 del C.C. dispone que el derecho a pedir alimentos no puede transmitirse por causa de muerte, ni venderse o cederse de modo alguno, ni renunciarse.",
     "b": "Arts. 423 y 424 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "Sobre las obligaciones solidarias puede afirmarse que:",
     "s": [
      "En materia civil, la solidaridad entre codeudores se presume",
      "La interrupción de la prescripción que obra en perjuicio de uno de los codeudores solidarios perjudica a los otros",
      "La remisión total de la deuda hecha a uno de los codeudores solidarios deja íntegra la obligación para los demás",
      "En materia mercantil, la solidaridad de los codeudores se presume"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4 (arts. 2540 C.C. y 825 C.Co.). En lo civil la solidaridad debe pactarse, disponerse en testamento o en la ley: no se presume (1 falsa); y la remisión total extingue la obligación respecto de todos (3 falsa).",
     "b": "Arts. 1568, 1573 y 2540 C.C. · Art. 825 C.Co."
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "La lesión enorme en la compraventa de inmuebles opera con un criterio estrictamente objetivo, sin que sea necesario acreditar un vicio del consentimiento.",
     "rz": "El vendedor sufre lesión enorme cuando el precio que recibe es inferior a la mitad del justo precio de la cosa, y el comprador cuando el justo precio es inferior a la mitad de lo que paga por ella.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: el art. 1947 del C.C. define la lesión mediante umbrales matemáticos referidos al justo precio, lo que evidencia su naturaleza objetiva, ajena al error, la fuerza o el dolo.",
     "b": "Arts. 1946 y 1947 C.C."
    },
    {
     "t": 1,
     "c": "Derecho de Familia",
     "q": "Tras la Ley 1060 de 2006, la presunción de paternidad («pater is est»)",
     "o": [
      "se aplica únicamente a los hijos nacidos dentro del matrimonio",
      "cobija a los hijos nacidos durante el matrimonio y durante la unión marital de hecho, respecto del cónyuge o compañero permanente",
      "desapareció del ordenamiento colombiano",
      "solo opera si media reconocimiento notarial expreso"
     ],
     "a": 1,
     "e": "La Ley 1060 de 2006 reformó el art. 213 del C.C.: el hijo concebido durante el matrimonio o durante la unión marital de hecho tiene por padres a los cónyuges o compañeros permanentes, presunción desvirtuable mediante impugnación.",
     "b": "Art. 213 C.C. (Ley 1060 de 2006)"
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "En relación con la interversión del título, el Código Civil establece que",
     "o": [
      "la mera tenencia se transforma en posesión por el transcurso de diez años",
      "el simple lapso de tiempo no muda la mera tenencia en posesión",
      "el tenedor puede usucapir desde que recibe la cosa",
      "la tenencia y la posesión producen idénticos efectos adquisitivos"
     ],
     "a": 1,
     "e": "El art. 777 del C.C. dispone que el simple lapso de tiempo no muda la mera tenencia en posesión: el tenedor debe demostrar actos inequívocos de contradicción del derecho del dueño (interversión) para comenzar a poseer.",
     "b": "Arts. 775 a 777 C.C."
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "Quien paga una obligación natural puede repetir lo pagado alegando que el acreedor carecía de acción para exigirla.",
     "rz": "Las obligaciones naturales no confieren acción para exigir su cumplimiento, pero, cumplidas, autorizan al acreedor para retener lo que se ha dado o pagado en razón de ellas.",
     "a": 3,
     "e": "La afirmación es falsa precisamente por lo que dice la razón, que es verdadera: conforme al art. 1527 del C.C., el pago voluntario de una obligación natural, hecho por quien tiene la libre administración de sus bienes, constituye solutio retentio y no admite repetición.",
     "b": "Art. 1527 C.C."
    },
    {
     "t": 2,
     "c": "Derecho de Familia",
     "q": "Respecto del haber de la sociedad conyugal es cierto que:",
     "s": [
      "Ingresan al haber absoluto los salarios y emolumentos de todo género devengados durante el matrimonio",
      "Los bienes adquiridos a título oneroso durante el matrimonio ingresan a la sociedad conyugal",
      "Los bienes raíces adquiridos por donación, herencia o legado durante el matrimonio no ingresan al haber absoluto de la sociedad",
      "La valorización de los bienes propios de cada cónyuge constituye, en todos los casos, un bien social"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3 (art. 1781 y ss. C.C.): lo adquirido a título gratuito no engrosa el haber absoluto (los inmuebles permanecen propios y los muebles ingresan al haber relativo con cargo de recompensa). La valorización de bienes propios pertenece, en principio, al cónyuge propietario.",
     "b": "Arts. 1781 a 1783 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "En materia de simulación de los negocios jurídicos es cierto que:",
     "s": [
      "Entre las partes, la prueba del acuerdo simulatorio exige siempre contraescritura o prueba documental",
      "Los terceros pueden acreditar la simulación valiéndose de indicios",
      "La simulación declarada produce, como consecuencia técnica, la nulidad absoluta del negocio aparente",
      "La simulación declarada no es oponible a los terceros de buena fe que adquirieron derechos con fundamento en el acto aparente"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4. Bajo el CGP rige la libertad probatoria también entre las partes, con especial fuerza del indicio (1 falsa); y la simulación no es un problema de nulidad sino de prevalencia de la voluntad real sobre la declarada (3 falsa).",
     "b": "Art. 1766 C.C. · Jurisprudencia CSJ Sala de Casación Civil"
    },
    {
     "t": 1,
     "c": "Derecho Civil",
     "q": "En la doctrina de la pérdida de oportunidad (perte d'une chance), lo que se indemniza es",
     "o": [
      "el beneficio final que la víctima esperaba obtener, en su totalidad",
      "la oportunidad misma, cuando era cierta y seria, cuantificada en proporción a la probabilidad frustrada",
      "un perjuicio puramente moral sin contenido patrimonial",
      "una sanción punitiva contra el causante del daño"
     ],
     "a": 1,
     "e": "La pérdida de oportunidad es un daño autónomo: no se indemniza el resultado esperado (incierto) sino la chance real y seria de obtenerlo, valorada según su grado de probabilidad; típico en responsabilidad médica y de abogados.",
     "b": "Jurisprudencia CSJ Sala de Casación Civil y Consejo de Estado"
    },
    {
     "t": 3,
     "c": "Derecho de Familia",
     "af": "La sociedad patrimonial entre compañeros permanentes se presume y hay lugar a declararla judicialmente cuando la unión marital de hecho ha durado un lapso no inferior a dos años.",
     "rz": "La jurisprudencia constitucional extendió el régimen de la Ley 54 de 1990 a las parejas del mismo sexo.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas (Ley 54 de 1990 y sentencia C-075 de 2007), pero la extensión a parejas del mismo sexo no es la explicación del término bienal de la presunción: son reglas distintas del mismo régimen.",
     "b": "Ley 54 de 1990 · Sentencia C-075 de 2007"
    },
    {
     "t": 3,
     "c": "Derecho Civil",
     "af": "La cesión de un crédito no produce efectos contra el deudor ni contra terceros mientras no haya sido notificada al deudor o aceptada por este.",
     "rz": "Entre el cedente y el cesionario, la cesión de un crédito nominativo se perfecciona con la entrega del título.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas (arts. 1959 a 1961 C.C.), pero la razón regula la relación interna cedente-cesionario y no explica la regla de oponibilidad frente al deudor y terceros, que depende de la notificación o aceptación.",
     "b": "Arts. 1959 a 1961 C.C."
    },
    {
     "t": 2,
     "c": "Derecho Civil",
     "q": "En materia de pago con subrogación y de cesión de créditos es cierto que:",
     "s": [
      "La subrogación legal opera por ministerio de la ley, entre otros casos, en favor del que paga una deuda a que se halla obligado solidaria o subsidiariamente",
      "La subrogación requiere, en todos los casos, la voluntad expresa del acreedor",
      "Se subroga quien paga una deuda ajena consintiéndolo expresa o tácitamente el deudor",
      "La cesión de créditos exige, para su validez, el consentimiento del deudor cedido"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3 (art. 1668 nums. 3º y 5º C.C.). La subrogación legal opera sin —y aun contra— la voluntad del acreedor (2 falsa); y el deudor cedido no consiente la cesión: solo debe ser notificado para su oponibilidad (4 falsa).",
     "b": "Arts. 1666 a 1668 y 1959 y ss. C.C."
    },
    {
     "t": 1,
     "c": "Derecho de Familia",
     "q": "En materia de divorcio, la causal de separación de cuerpos, judicial o de hecho, que haya perdurado por más de dos años,",
     "o": [
      "solo puede invocarla el cónyuge inocente",
      "puede ser invocada por cualquiera de los cónyuges, por tratarse de una causal objetiva",
      "caduca al año de ocurridos los hechos",
      "requiere siempre sentencia previa de separación judicial"
     ],
     "a": 1,
     "e": "A diferencia de las causales subjetivas —reservadas al cónyuge inocente y sujetas a caducidad—, la causal 8ª del art. 154 del C.C. (Ley 25 de 1992) es objetiva o de remedio: basta el hecho de la separación por más de dos años y puede alegarla cualquiera de los cónyuges.",
     "b": "Art. 154 num. 8 C.C. · Ley 25 de 1992"
    },
    {
     "t": 1,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Un particular pide la declaración de pertenencia sobre un parque público que ha ocupado por 30 años. La pretensión está llamada al fracaso porque los bienes de USO PÚBLICO son, por mandato del artículo 63 constitucional:",
     "o": [
      "Enajenables previa autorización del concejo municipal",
      "Imprescriptibles, inalienables e inembargables",
      "Prescriptibles solo por posesión superior a 20 años",
      "Embargables únicamente por obligaciones fiscales"
     ],
     "a": 1,
     "e": "El art. 63 C.P. blinda los bienes de uso público (y los demás que determine la ley) con la triple condición de inalienables, imprescriptibles e inembargables: ninguna posesión, por prolongada que sea, permite ganarlos por usucapión, y el juez debe rechazar la pertenencia (art. 375 num. 4 CGP).",
     "b": "C.P. art. 63 · CGP art. 375 · Clase Jaime Correa"
    },
    {
     "t": 3,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "af": "El derecho de propiedad no es, en sí mismo, un derecho fundamental, pero puede adquirir esa connotación por conexidad",
     "rz": "para las comunidades campesinas y étnicas la relación con la tierra compromete su subsistencia y su cosmovisión, de modo que proteger la propiedad es condición de sus demás derechos",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: es la doctrina constitucional expuesta en clase — la propiedad ordinariamente es derecho patrimonial, pero se «fundamentaliza» cuando su desconocimiento compromete mínimos vitales o la pervivencia de comunidades campesinas y étnicas (lectura constitucional y convencional).",
     "b": "C.P. arts. 58 y 64 · Jurisprudencia C. Const. · Clase Correa"
    },
    {
     "t": 1,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Sobre la extinción de dominio, la clase distinguió DOS especies en el ordenamiento colombiano:",
     "o": [
      "La penal (Código Penal) y la civil (Código Civil)",
      "La judicial por origen ilícito de los bienes (Ley 1708 de 2014) y la agraria por incumplimiento de la función social o ecológica de la propiedad (art. 52, Ley 160 de 1994)",
      "La administrativa de la SAE y la notarial",
      "La urbana (Ley 388 de 1997) y la minera (Código de Minas)"
     ],
     "a": 1,
     "e": "Coexisten la extinción de dominio judicial del Código de Extinción (Ley 1708/2014), para bienes de origen o destinación ilícita, y la extinción agraria de la Ley 160/1994 art. 52, cuando el predio rural viola la función social o ecológica — por ejemplo, por inexplotación.",
     "b": "Ley 1708/2014 · Ley 160/1994 art. 52 · Clase Correa"
    },
    {
     "t": 2,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Son atributos o rasgos del derecho de dominio explicados en la sesión:",
     "s": [
      "El uso, el goce y la disposición, con los límites de la función social y ecológica",
      "Su carácter exclusivo, que impone a los terceros no perturbar el ejercicio quieto y pacífico del derecho",
      "Su autonomía, pues no depende de la existencia de otro derecho",
      "Su carácter absoluto e ilimitado frente a cualquier interés general"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3. La 4 contradice el núcleo de la clase: desde el art. 58 C.P. la propiedad es función social que implica obligaciones, cede ante el interés general (expropiación) y soporta cargas ambientales — jamás es absoluta.",
     "b": "C.C. art. 669 · C.P. art. 58 · Clase Correa"
    },
    {
     "t": 1,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Frente a los DERECHOS ADQUIRIDOS en materia civil, la regla expuesta fue:",
     "o": [
      "Las leyes civiles nuevas se aplican retroactivamente si son más favorables",
      "Las leyes producen efecto general inmediato hacia el futuro y no pueden desconocer derechos adquiridos, aunque sí imponer al propietario cargas que limiten el ejercicio de sus atributos",
      "Los derechos adquiridos impiden cualquier limitación posterior al dominio",
      "La retroactividad procede siempre por motivos de utilidad pública"
     ],
     "a": 1,
     "e": "La ley civil rige hacia el futuro (efecto general inmediato) y respeta el derecho adquirido; pero respetar el derecho no impide que normas posteriores impongan cargas urbanísticas, ambientales o de función social que modulen su ejercicio — distinción precisa hecha por el docente.",
     "b": "C.P. art. 58 · Ley 153/1887 · Clase Correa"
    },
    {
     "t": 2,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Las vías de FORMALIZACIÓN de la propiedad rural mencionadas en la clase incluyen:",
     "s": [
      "La vía administrativa ante la Agencia Nacional de Tierras",
      "El proceso judicial de declaración de pertenencia, como declarativo especial",
      "El procedimiento de saneamiento de la pequeña propiedad rural de la Ley 1561 de 2012",
      "La legalización automática por pago del impuesto predial durante cinco años"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: formalización administrativa (ANT), pertenencia judicial (art. 375 CGP) y proceso verbal especial de la Ley 1561/2012 para sanear la falsa tradición y titular la pequeña propiedad. El pago del predial (4) no transfiere ni sanea el dominio.",
     "b": "Ley 1561/2012 · CGP art. 375 · Clase Correa"
    },
    {
     "t": 3,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "af": "La expropiación es constitucionalmente legítima, mediante sentencia judicial e indemnización previa — o por vía administrativa en los casos que señale el legislador",
     "rz": "cuando el interés particular entra en tensión con motivos de utilidad pública o interés social definidos por el legislador, el interés privado debe ceder",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el art. 58 C.P. estructura la expropiación exactamente sobre esa cesión del interés particular ante la utilidad pública, con garantía judicial e indemnización (que consulte los intereses de la comunidad y del afectado).",
     "b": "C.P. art. 58 · Clase Correa"
    },
    {
     "t": 1,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "En un proceso de pertenencia el juez advierte que el predio pretendido figura como BALDÍO. Debe:",
     "o": [
      "Continuar el trámite, pues la posesión decenal sanea cualquier origen",
      "Negar la pretensión, porque los baldíos son imprescriptibles y su adjudicación compete a la Agencia Nacional de Tierras por vía administrativa",
      "Ordenar la venta forzada del predio en pública subasta",
      "Declarar la pertenencia limitada a la mitad del área"
     ],
     "a": 1,
     "e": "Los baldíos son bienes públicos de la Nación: imprescriptibles (art. 63 C.P., Ley 160/1994) y solo adjudicables administrativamente por la ANT a sujetos de reforma agraria. La pertenencia sobre baldíos es improcedente y así debe declararlo el juez, incluso de oficio (art. 375 CGP).",
     "b": "C.P. art. 63 · Ley 160/1994 · CGP art. 375"
    },
    {
     "t": 1,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "La FUNCIÓN ECOLÓGICA de la propiedad, incorporada al art. 58 de la Constitución, implica que:",
     "o": [
      "Todo predio rural debe destinarse a conservación estricta",
      "El propietario soporta deberes de conservación y uso sostenible, cuyo incumplimiento en predios rurales puede conducir incluso a la extinción agraria del dominio",
      "Solo aplica a los resguardos indígenas",
      "Es una recomendación programática sin efectos jurídicos"
     ],
     "a": 1,
     "e": "La propiedad «es una función social que implica obligaciones» y, como tal, «le es inherente una función ecológica»: deberes ambientales exigibles cuyo desconocimiento activa consecuencias reales — cargas, sanciones y, en el extremo rural, la extinción del art. 52 de la Ley 160/1994.",
     "b": "C.P. art. 58 · Ley 160/1994 art. 52 · Clase Correa"
    },
    {
     "t": 2,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Respecto de la protección del propietario y del poseedor son ciertas:",
     "s": [
      "La exclusividad del dominio genera en los terceros el deber de no perturbar su ejercicio",
      "Frente a las perturbaciones proceden instrumentos civiles, policivos y jurisdiccionales",
      "El poseedor cuenta con acciones posesorias para conservar o recuperar la posesión sobre inmuebles",
      "El mero tenedor puede ejercer la acción reivindicatoria en nombre propio"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — la clase recordó la triple vía (civil, administrativa/policiva y jurisdiccional). La 4 es falsa: la reivindicatoria corresponde al propietario (o al poseedor regular vía publiciana); el tenedor reconoce dominio ajeno y carece de ella.",
     "b": "C.C. arts. 946 ss. y 972 ss. · Clase Correa"
    },
    {
     "t": 3,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "af": "La pequeña propiedad rural puede sanearse mediante el proceso especial de la Ley 1561 de 2012, que permite titular al poseedor material y sanear la falsa tradición",
     "rz": "ese procedimiento sustituyó y derogó el proceso de declaración de pertenencia del Código General del Proceso",
     "a": 2,
     "e": "La afirmación es verdadera: la Ley 1561/2012 creó un proceso verbal especial para titular la posesión sobre pequeña propiedad rural (y urbana) y sanear la falsa tradición. La razón es FALSA: coexiste con la pertenencia del art. 375 CGP; son vías paralelas, no excluyentes.",
     "b": "Ley 1561/2012 · CGP art. 375 · Clase Correa"
    },
    {
     "t": 1,
     "c": "Bienes y Tierras · Correa (ICDP)",
     "q": "Sobre la relación entre propiedad e interés general, la conclusión central de la sesión fue:",
     "o": [
      "El derecho de dominio es pleno pero no absoluto: confiere uso, goce y disposición, siempre modulados por la función social y ecológica y por el interés general prevalente",
      "La propiedad es un derecho natural anterior al Estado e inmune a toda restricción",
      "El interés general solo limita la propiedad pública, no la privada",
      "Las limitaciones al dominio requieren siempre consentimiento del propietario"
     ],
     "a": 0,
     "e": "Síntesis de la clase: plenitud de atributos (uso, goce, disposición) sin carácter absoluto — el diseño constitucional colombiano articula propiedad privada, función social/ecológica, expropiación y extinción de dominio como piezas de un mismo sistema.",
     "b": "C.C. art. 669 · C.P. art. 58 · Clase Correa"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "El «check list» de validez del contrato repasado en clase exige verificar, en su orden:",
     "o": [
      "Solemnidad, registro, tradición y entrega",
      "Capacidad, consentimiento exento de vicios, objeto lícito y causa lícita",
      "Firma, huella, testigos y autenticación notarial",
      "Cuantía, competencia, jurisdicción y caducidad"
     ],
     "a": 1,
     "e": "Son los requisitos de validez del art. 1502 del Código Civil: capacidad (incluida la verificación de apoyos de la Ley 1996 de 2019), consentimiento libre de error, fuerza y dolo, objeto lícito y causa lícita — el propósito o motivo que induce al acto.",
     "b": "C.C. art. 1502 · Clase Daniel Sarmiento"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "En el caso litigado que narró el docente, el cliente aceptó una obligación inducido a ERROR sobre el objeto. La consecuencia jurídica de ese vicio es:",
     "o": [
      "La inexistencia del contrato",
      "La nulidad relativa del acto, por no haber sido plena la manifestación de voluntad",
      "La nulidad absoluta por objeto ilícito",
      "La ineficacia de pleno derecho sin necesidad de declaración"
     ],
     "a": 1,
     "e": "Los vicios del consentimiento (error, fuerza, dolo) generan nulidad RELATIVA (rescisión), alegable por la víctima del vicio. La nulidad absoluta se reserva para objeto/causa ilícita e incapacidad absoluta; la inexistencia, para la falta de elementos esenciales.",
     "b": "C.C. arts. 1508-1516, 1740-1741 · Clase Sarmiento"
    },
    {
     "t": 3,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "af": "Para librar mandamiento de pago el juez debe verificar que la obligación sea expresa, clara y actualmente exigible",
     "rz": "la exigibilidad actual supone, entre otras cosas, que la acción no haya caducado ni el derecho prescrito",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el título ejecutivo exige obligación expresa, clara y exigible (art. 422 CGP); una obligación cuya acción caducó o cuyo derecho prescribió no es «actualmente exigible» — con la precisión de clase: caduca la acción, prescribe el derecho.",
     "b": "CGP art. 422 · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "La distinción entre obligaciones CIVILES y NATURALES es que:",
     "o": [
      "Las civiles dan acción para exigir su cumplimiento; las naturales no dan acción, pero sí excepción para retener lo pagado voluntariamente",
      "Las naturales dan acción ejecutiva y las civiles solo declarativa",
      "Las naturales son siempre nulas y lo pagado se repite",
      "Las civiles nacen del contrato y las naturales solo de la ley penal"
     ],
     "a": 0,
     "e": "Art. 1527 C.C.: la obligación civil da derecho a exigir el cumplimiento; la natural no confiere acción, pero cumplida voluntariamente autoriza retener lo pagado (soluti retentio). Ejemplos: obligaciones prescritas, deudas de juego permitido.",
     "b": "C.C. art. 1527 · Clase Sarmiento"
    },
    {
     "t": 2,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "Sobre la CAPACIDAD como requisito de validez, tras la Ley 1996 de 2019 son ciertas:",
     "s": [
      "Todas las personas mayores de edad se presumen capaces, incluidas las personas con discapacidad",
      "La persona con discapacidad puede celebrar actos jurídicos utilizando apoyos formales para la manifestación de su voluntad",
      "La verificación de acuerdos de apoyo hace parte de la debida diligencia contractual",
      "La interdicción judicial sigue siendo el mecanismo general para contratar con personas con discapacidad"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: la Ley 1996/2019 eliminó la interdicción, consagró la presunción de capacidad y el sistema de apoyos y salvaguardias — por eso el docente incluyó «ley de apoyos» en el check de capacidad. La 4 describe el régimen derogado.",
     "b": "Ley 1996/2019 · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "Inducir a error al juez mediante una obligación viciada para obtener sentencia favorable en un ejecutivo puede configurar, además de la impugnación civil del acto:",
     "o": [
      "Solo consecuencias éticas sin relevancia penal",
      "El delito de fraude procesal y responsabilidad disciplinaria del abogado",
      "Únicamente la nulidad procesal del mandamiento",
      "Una simple temeridad sancionable con costas"
     ],
     "a": 1,
     "e": "Fue la advertencia de clase: usar el proceso a sabiendas del vicio puede constituir fraude procesal (art. 453 C.P.) y compromete disciplinariamente al abogado ante la Comisión Nacional de Disciplina Judicial — la abogacía es «profesión de riesgo» y el desconocimiento de lo que se debía saber se agrava.",
     "b": "C. Penal art. 453 · Ley 1123/2007 · Clase Sarmiento"
    },
    {
     "t": 3,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "af": "En materia de obligaciones dinerarias de cierta entidad, la falta de prueba escrita puede dejar al acreedor en grave dificultad probatoria",
     "rz": "los códigos Civil y de Comercio establecen restricciones y preferencias por la prueba documental de ciertas obligaciones, sin perjuicio de la libertad probatoria general del CGP",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: aunque el CGP consagra libertad de medios (art. 165), subsisten reglas sustanciales que privilegian el escrito en obligaciones dinerarias, de modo que la estrategia probatoria — y la debida diligencia al contratar — exige documentar.",
     "b": "CGP art. 165 · C.C. y C. de Co. · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "El ERROR como vicio del consentimiento que recae sobre la identidad de la persona con quien se contrata:",
     "o": [
      "Siempre anula el contrato, cualquiera sea su naturaleza",
      "Solo vicia el consentimiento cuando la consideración de la persona haya sido el motivo determinante del contrato (intuitu personae)",
      "Es irrelevante en todos los casos",
      "Genera inexistencia del acto"
     ],
     "a": 1,
     "e": "Art. 1512 C.C.: el error sobre la persona no vicia el consentimiento, salvo que la consideración de esa persona sea la causa principal del contrato (mandato, sociedad de personas, donación). En el caso de clase el error no era en las partes sino en el objeto.",
     "b": "C.C. art. 1512 · Clase Sarmiento"
    },
    {
     "t": 2,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "Frente a la FUERZA como vicio del consentimiento son ciertas:",
     "s": [
      "Puede ser física o moral (psicológica)",
      "Debe ser capaz de producir una impresión fuerte en una persona de sano juicio, atendiendo a su edad, sexo y condición",
      "Vicia el consentimiento aunque la ejerza un tercero distinto del beneficiado con el contrato",
      "El temor reverencial, por sí solo, basta para anular el acto"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (arts. 1513-1514 C.C.). El solo temor reverencial — el de desagradar a quien se debe sumisión y respeto — NO vicia el consentimiento, clásico distractor de examen.",
     "b": "C.C. arts. 1513-1514"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "La CAUSA del contrato, en el régimen del Código Civil colombiano, es:",
     "o": [
      "El objeto material sobre el que recae la obligación",
      "El motivo que induce al acto o contrato, que debe ser lícito y no contrario a la ley, las buenas costumbres o el orden público",
      "La contraprestación económica pactada",
      "Un requisito eliminado por la jurisprudencia moderna"
     ],
     "a": 1,
     "e": "Art. 1524 C.C.: no puede haber obligación sin causa real y lícita; la causa es el motivo que induce al acto. La causa ilícita — prohibida por ley, contraria a las buenas costumbres o al orden público — genera nulidad absoluta.",
     "b": "C.C. art. 1524 · Clase Sarmiento"
    },
    {
     "t": 3,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "af": "El dolo vicia el consentimiento cuando es obra de una de las partes y aparece claramente que sin él la otra no hubiera contratado",
     "rz": "en los demás casos el dolo solo da lugar a la acción de perjuicios contra quien lo fraguó o se aprovechó de él",
     "a": 1,
     "e": "Ambas son verdaderas (art. 1515 C.C.), pero la razón NO explica la afirmación: describe la hipótesis complementaria (dolo incidental o de tercero), no el fundamento del dolo determinante. Clave B — típico ítem PGN para verificar lectura fina de la relación lógica.",
     "b": "C.C. art. 1515"
    },
    {
     "t": 1,
     "c": "Obligaciones y Contratos · Sarmiento (ICDP)",
     "q": "Si la obligación que sirve de recaudo ejecutivo fue aceptada por error y el ejecutado lo demuestra, la vía procesal idónea dentro del ejecutivo es:",
     "o": [
      "El incidente de nulidad procesal",
      "Las excepciones de mérito, pues los vicios del consentimiento atacan la validez del acto que contiene la obligación",
      "El recurso de reposición contra el mandamiento",
      "La objeción por error grave"
     ],
     "a": 1,
     "e": "Los vicios del negocio jurídico se hacen valer como excepciones de fondo (art. 442 CGP): el juez civil municipal debe examinar la validez del acto fuente de la obligación. La nulidad procesal ataca el trámite, no el negocio; la objeción por error grave es propia del dictamen pericial.",
     "b": "CGP arts. 442 y 430 · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "Un pasajero muere en accidente durante la ejecución del contrato de transporte. Sus herederos reclaman: (i) el daño que el pasajero alcanzó a sufrir antes de morir y (ii) su propio dolor por la muerte. Según la clase, esas acciones son:",
     "o": [
      "Ambas contractuales, por derivar del mismo contrato de transporte",
      "La hereditaria (iure hereditatis) contractual, y la personal (iure proprio) extracontractual, y pueden acumularse por tratarse de daños distintos",
      "Ambas extracontractuales, porque la muerte extinguió el contrato",
      "Excluyentes: deben escoger una sola"
     ],
     "a": 1,
     "e": "La acción hereditaria sigue la naturaleza del vínculo de la víctima directa (contractual, era pasajero); la acción personal de los herederos por SU propio daño es siempre extracontractual, pues ellos no eran parte del contrato. Se acumulan válidamente: son daños diferentes en titulares diferentes.",
     "b": "C.C. arts. 1006 (analógico), 2341 ss. · Clase Maximiliano Aramburo"
    },
    {
     "t": 3,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "af": "Según la doctrina mayoritaria, quien fallece de manera instantánea en el hecho dañoso no transmite a sus herederos indemnización alguna por daño propio",
     "rz": "al coincidir el instante del daño con el fin de la existencia de la persona, no alcanza a radicarse en su patrimonio un perjuicio transmisible mortis causa",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: sin supervivencia — así sea breve — no llega a consolidarse en cabeza de la víctima un daño (emergente, lucro cesante o extrapatrimonial) que pase a la sucesión. El docente planteó su inquietud filosófica sobre si la pérdida de la vida misma debería ser indemnizable, pero reconociendo que la posición dominante es la negativa.",
     "b": "Doctrina y jurisprudencia CSJ · Clase Aramburo"
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "Sobre el daño moral de los llamados «grandes lesionados» — personas que quedan con conciencia limitada (daño cerebral profundo perinatal o traumático) —, la jurisprudencia civil reciente comentada en clase (sentencia de agosto de 2021) sostiene que:",
     "o": [
      "No hay daño moral indemnizable porque no puede probarse el sufrimiento",
      "El daño moral se configura por el mero hecho del evento traumático y es indemnizable, sin que la limitación de conciencia lo excluya",
      "Solo procede daño a la vida de relación, nunca daño moral",
      "La indemnización se difiere hasta que la víctima recupere la conciencia"
     ],
     "a": 1,
     "e": "La Corte concluyó que en las personas con conciencia limitada el daño moral se produce por el mero evento traumático y es indemnizable — superando la objeción de que sin percepción del sufrimiento no habría perjuicio. Referente clave de la clase para el daño extrapatrimonial contemporáneo.",
     "b": "CSJ Sala Civil, sentencia de agosto de 2021 · Clase Aramburo"
    },
    {
     "t": 2,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "Sobre la prohibición de acumular responsabilidad contractual y extracontractual son ciertas:",
     "s": [
      "Opera entre las mismas partes y respecto del mismo daño",
      "No impide que los herederos acumulen la acción hereditaria y la acción por su daño personal",
      "La acción personal de los herederos por su propio perjuicio es de naturaleza extracontractual",
      "Impide que un mismo hecho genere a la vez responsabilidades de distinta naturaleza frente a personas distintas"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — la no acumulación (opción de responsabilidades) juega entre las mismas partes y por el mismo daño; nada obsta a que un mismo hecho produzca daños distintos, de régimen distinto, en titulares distintos, como precisó el docente. La 4 contradice justamente esa conclusión.",
     "b": "Clase Aramburo · Jurisprudencia CSJ"
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "Si la víctima sobrevive un tiempo al hecho y fallece luego SIN haber reclamado, transmite a sus herederos:",
     "o": [
      "Nada, porque la acción indemnizatoria es personalísima",
      "La posibilidad de reclamar los daños patrimoniales y extrapatrimoniales que alcanzó a padecer, con independencia de que la muerte se deba o no al hecho ilícito",
      "Solo el daño emergente, nunca el daño moral",
      "Solo los perjuicios causados después de la muerte"
     ],
     "a": 1,
     "e": "El crédito indemnizatorio ya radicado en el patrimonio del causante se transmite mortis causa: comprende daño emergente, lucro cesante y perjuicios extrapatrimoniales sufridos entre el hecho y la muerte. Es independiente del daño propio de cada heredero.",
     "b": "Clase Aramburo · C.C. arts. 1008 ss."
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "La naturaleza de la acción HEREDITARIA (iure hereditatis) de los sucesores de la víctima depende de:",
     "o": [
      "La cuantía del perjuicio reclamado",
      "La relación — contractual o no — que la víctima directa tenía con el causante del daño",
      "El parentesco de los herederos con la víctima",
      "La jurisdicción ante la cual se demande"
     ],
     "a": 1,
     "e": "Los herederos ocupan el lugar del causante: si este era acreedor contractual (pasajero, paciente), la acción transmitida es contractual; si era un tercero, extracontractual. En cambio, la acción por el daño propio de los deudos es siempre extracontractual.",
     "b": "Clase Aramburo"
    },
    {
     "t": 3,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "af": "Los perjuicios extrapatrimoniales de los parientes cercanos de la víctima fatal se indemnizan como daño propio",
     "rz": "el dolor por la muerte de un ser querido es un perjuicio distinto y autónomo del daño que el causante alcanzó a padecer y transmitir",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la distinción entre el daño transmitido (del causante) y el daño experimentado por los deudos (propio, iure proprio) es la base de la acumulación admitida — cada uno tiene su título y su titular.",
     "b": "Clase Aramburo · Jurisprudencia CSJ"
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "En el contrato de transporte de personas, la obligación del transportador de conducir sano y salvo al pasajero es, conforme a la dogmática recordada en clase:",
     "o": [
      "Una obligación de medio, que exige probar culpa del transportador",
      "Una obligación de resultado, cuyo incumplimiento se presume con el solo daño en ejecución del contrato, salvo causa extraña",
      "Una obligación natural sin acción",
      "Una obligación facultativa"
     ],
     "a": 1,
     "e": "El transporte impone obligación de resultado (llevar incólume al pasajero, art. 982 y 1003 C. de Co.): acreditado el daño durante la ejecución, el transportador solo se libera probando causa extraña — fundamento de la responsabilidad contractual del caso analizado.",
     "b": "C. de Co. arts. 982, 1003 · Clase Aramburo"
    },
    {
     "t": 2,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "Integran el daño indemnizable en la responsabilidad civil colombiana:",
     "s": [
      "El daño emergente",
      "El lucro cesante",
      "Los perjuicios extrapatrimoniales (daño moral, daño a la vida de relación)",
      "La pérdida de la vida en sí misma, como daño autónomo transmisible, según jurisprudencia unánime"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — tipología consolidada. La 4 es falsa: precisamente la clase mostró que la tesis dominante NIEGA la transmisión del daño por la pérdida de la vida en sí (muerte instantánea), sin perjuicio del debate teórico que el docente planteó.",
     "b": "C.C. arts. 1613-1614 · Clase Aramburo"
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "El fundamento por el cual la acción de los herederos por SU propio daño es siempre extracontractual radica en que:",
     "o": [
      "El contrato se extingue con la muerte y desaparece retroactivamente",
      "Ellos no fueron parte del contrato entre la víctima y el responsable, de modo que frente a ellos el daño proviene de la violación del deber general de no dañar",
      "La ley prohíbe a los herederos invocar contratos ajenos",
      "El daño moral solo existe en sede extracontractual"
     ],
     "a": 1,
     "e": "Principio de relatividad de los contratos (res inter alios acta): el vínculo obligacional solo ata a las partes; los terceros damnificados — así sean herederos — sufren el daño por fuera del contrato y su acción se rige por los arts. 2341 ss. C.C.",
     "b": "C.C. arts. 1602, 2341 · Clase Aramburo"
    },
    {
     "t": 3,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "af": "Un mismo accidente puede generar simultáneamente responsabilidad contractual frente al pasajero y extracontractual frente a un peatón atropellado",
     "rz": "la naturaleza de la responsabilidad se define por la existencia o no de vínculo previo entre víctima y responsable, no por la unidad del hecho dañoso",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el hecho es uno, pero los regímenes se determinan víctima por víctima según haya o no contrato — esquema con el que el docente ordenó todo el análisis de acumulaciones.",
     "b": "Clase Aramburo"
    },
    {
     "t": 1,
     "c": "Responsabilidad Civil · Aramburo (ICDP)",
     "q": "Para el juez civil municipal, la correcta calificación (contractual o extracontractual) de la pretensión indemnizatoria importa principalmente porque define:",
     "o": [
      "Únicamente la cuantía y nada más",
      "Regímenes distintos en materia de culpa y su graduación, prescripción, y presupuestos de la obligación indemnizatoria",
      "El color del expediente",
      "Si procede o no el juramento estimatorio"
     ],
     "a": 1,
     "e": "La calificación condiciona el régimen aplicable: graduación de culpas y presunciones (contractual, arts. 1604 ss. C.C.) frente a la cláusula general del 2341; términos de prescripción diferentes; y la estructura misma del juicio de responsabilidad. Errar la calificación compromete la congruencia del fallo.",
     "b": "C.C. arts. 1604, 2341, 2536 · Clase Aramburo"
    },
    {
     "t": 1,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "q": "El principio del INTERÉS SUPERIOR del niño, niña y adolescente (art. 8 del Código de la Infancia y la Adolescencia) implica que:",
     "o": [
      "Los derechos de los adultos prevalecen por regla general",
      "Es el imperativo de satisfacer de manera integral y simultánea todos sus derechos, que son prevalentes y de aplicación preferente frente a los de los demás",
      "Solo se aplica en procesos penales de adolescentes",
      "Es una directriz sin fuerza vinculante"
     ],
     "a": 1,
     "e": "Art. 44 C.P. y arts. 8-9 de la Ley 1098/2006: los derechos de la niñez prevalecen sobre los de los demás; el interés superior obliga a resolver toda decisión que les concierna maximizando la garantía integral de sus derechos. Es criterio hermenéutico y regla de decisión.",
     "b": "C.P. art. 44 · Ley 1098/2006 arts. 8-9 · Clase Natalia Rueda"
    },
    {
     "t": 1,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "q": "El PROCESO ADMINISTRATIVO DE RESTABLECIMIENTO DE DERECHOS (PARD) tiene por objeto:",
     "o": [
      "Sancionar penalmente a los agresores del menor",
      "Restaurar la dignidad e integridad del niño como sujeto de derechos y su capacidad de disfrutar efectivamente los derechos vulnerados o amenazados",
      "Otorgar indemnizaciones civiles",
      "Definir la custodia entre los padres"
     ],
     "a": 1,
     "e": "El PARD (arts. 50 ss. Ley 1098/2006), a cargo de las autoridades administrativas (Defensor de Familia, Comisario de Familia, Inspector), busca el restablecimiento: verificación de garantía de derechos y adopción de medidas para restaurarlos. No es sancionatorio ni indemnizatorio.",
     "b": "Ley 1098/2006 arts. 50-53 · Clase Rueda"
    },
    {
     "t": 3,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "af": "El derecho del niño A SER ESCUCHADO exige que sus opiniones sean tenidas en cuenta en todo asunto que le afecte, según su edad y madurez",
     "rz": "este estándar convencional, derivado del artículo 12 de la Convención sobre los Derechos del Niño, no se satisface con la mera presencia del menor, sino con la valoración real de su voz",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el art. 12 de la Convención y el art. 26 de la Ley 1098 consagran el derecho a ser oído y a que su opinión se pondere conforme a su autonomía progresiva. La docente advirtió el incumplimiento del estándar cuando a niños de primera infancia o con discapacidad no se les habilita voz.",
     "b": "CDN art. 12 · Ley 1098/2006 art. 26 · Clase Rueda"
    },
    {
     "t": 2,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "q": "Son principios rectores de la Ley 1098 de 2006:",
     "s": [
      "La protección integral",
      "El interés superior del niño",
      "La prevalencia de sus derechos y la corresponsabilidad de familia, sociedad y Estado",
      "La plena capacidad negocial del menor adulto en todos los actos"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: protección integral, interés superior, prevalencia y corresponsabilidad (arts. 7-10 Ley 1098). La 4 es falsa: el menor tiene capacidad progresiva y regímenes de representación/asistencia; no plena capacidad negocial general.",
     "b": "Ley 1098/2006 arts. 7-10"
    },
    {
     "t": 1,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "q": "La AUTONOMÍA PROGRESIVA reconoce que:",
     "o": [
      "El niño ejerce todos sus derechos como un adulto desde el nacimiento",
      "El ejercicio de los derechos por el propio niño se amplía conforme evolucionan sus facultades, edad y madurez, orientando el papel de la familia y el Estado",
      "Los padres deciden todo sin límite hasta la mayoría de edad",
      "La autonomía solo surge a los 18 años"
     ],
     "a": 1,
     "e": "La autonomía progresiva (art. 5 CDN) modula el ejercicio de derechos según el desarrollo del niño: a mayor madurez, mayor participación directa; correlativamente, la orientación parental y estatal se ajusta. Sustenta el derecho a ser escuchado y otras garantías.",
     "b": "CDN art. 5 · Ley 1098/2006 · Clase Rueda"
    },
    {
     "t": 3,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "af": "En contextos de conflicto armado, los niños, niñas y adolescentes gozan de protección reforzada frente a su vinculación y a los efectos de las hostilidades",
     "rz": "el Derecho Internacional Humanitario parte de la inevitabilidad del conflicto y encarga al derecho, entre otras tareas, proteger a la población no involucrada",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la docente expuso la premisa (chocante) del DIH — asume el conflicto y busca limitar su impacto en no combatientes, con protección reforzada de la niñez (Convenios de Ginebra, Estatuto de Roma, art. 44 C.P.).",
     "b": "DIH · CDN · Clase Rueda"
    },
    {
     "t": 1,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "q": "Cuando en un proceso de familia o civil el juez advierte una posible vulneración de derechos de un menor, conforme al interés superior debe:",
     "o": [
      "Abstenerse de actuar hasta que un tercero denuncie",
      "Adoptar o promover, en el marco de su competencia, las medidas necesarias para la protección del menor, incluso de oficio, y remitir a la autoridad de restablecimiento cuando corresponda",
      "Esperar a que el menor cumpla la mayoría de edad",
      "Trasladar todo el asunto a la jurisdicción penal"
     ],
     "a": 1,
     "e": "El interés superior y la protección integral imponen un deber activo: el juez no es espectador; dentro de su competencia debe tomar medidas de protección (oficiosidad) y articularse con el Defensor/Comisario de Familia para el PARD. La inacción vulnera el estándar convencional.",
     "b": "Ley 1098/2006 arts. 8-11 · Clase Rueda"
    },
    {
     "t": 2,
     "c": "Infancia y Adolescencia · Rueda Vallejo (ICDP)",
     "q": "Sobre las autoridades competentes para el restablecimiento de derechos son ciertas:",
     "s": [
      "El Defensor de Familia del ICBF",
      "El Comisario de Familia, especialmente en casos de violencia intrafamiliar",
      "El Inspector de Policía donde no haya Defensor ni Comisario",
      "El Personero Municipal como autoridad principal del PARD"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (art. 96-98 Ley 1098): Defensor de Familia, Comisario de Familia e Inspector de Policía (a falta de los anteriores) adelantan el PARD. El Personero interviene como agente del Ministerio Público en garantía de derechos, pero no dirige el PARD (4).",
     "b": "Ley 1098/2006 arts. 96-98"
    }
   ]
  },
  {
   "id": "comercial",
   "numero": "T9",
   "fecha": "Tema",
   "titulo": "Derecho Comercial y Societario",
   "docente": "Módulos ICDP · sociedades, títulos valores y régimen mercantil",
   "resumen": "Tipos de sociedades y de acciones, responsabilidad de los socios, emisión y derecho de preferencia, y competencia en conflictos societarios. Incluye la sesión de Sociedades del Dr. Omar Cárdenas.",
   "preguntas": [
    {
     "t": 1,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "En la sociedad ANÓNIMA, el legislador estableció taxativamente CUATRO tipos de acciones, sin que los estatutos puedan crear otras. Son:",
     "o": [
      "Ordinarias, nominativas, al portador y liberadas",
      "Ordinarias, de goce, privilegiadas, y con dividendo preferencial y sin derecho a voto",
      "Comunes, preferentes, redimibles y convertibles",
      "Fundadoras, de industria, de capital y de trabajo"
     ],
     "a": 1,
     "e": "Regla enfática de clase: en la anónima solo existen 4 tipos de acciones impuestos por la ley — ordinarias (por defecto, un voto y sin preferencias), de goce, privilegiadas, y con dividendo preferencial y sin derecho a voto. Los estatutos no pueden inventar otras clases.",
     "b": "C. de Co. arts. 379, 380, 381 · Clase Omar Cárdenas"
    },
    {
     "t": 1,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "Las ACCIONES ORDINARIAS se caracterizan porque:",
     "o": [
      "Nunca dan derecho a voto",
      "Confieren un voto por acción, no tienen preferencia en dividendos ni en la liquidación, y son las que se entienden entregadas por defecto si los estatutos no precisan otra clase",
      "Garantizan un dividendo mínimo fijo",
      "Solo las poseen los fundadores"
     ],
     "a": 1,
     "e": "La acción ordinaria: un voto por acción, sin preferencias en dividendo ni en cuota de liquidación; es la clase supletiva — si el estatuto no dice qué clase se entrega a cambio del aporte, se entiende ordinaria. Punto expresamente aclarado en clase.",
     "b": "C. de Co. art. 379 · Clase Cárdenas"
    },
    {
     "t": 2,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "Sobre la competencia para conocer conflictos societarios son ciertas:",
     "s": [
      "Los jueces civiles del circuito conocen en primera instancia de ciertos conflictos societarios",
      "La Superintendencia de Sociedades ejerce funciones jurisdiccionales en materia societaria",
      "El demandante puede elegir acudir a la Superintendencia de Sociedades en ejercicio de funciones jurisdiccionales",
      "La justicia arbitral está prohibida para asuntos societarios"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: existe competencia concurrente — jueces civiles del circuito y Supersociedades (con funciones jurisdiccionales), a elección del demandante, como explicó el docente. La 4 es falsa: los conflictos societarios son arbitrables si hay pacto.",
     "b": "C.G.P. · Ley 1258/2008 · Clase Cárdenas"
    },
    {
     "t": 1,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "La regla general de RESPONSABILIDAD de los socios en las sociedades de capital (anónima y S.A.S.) es que:",
     "o": [
      "Responden ilimitada y solidariamente por las obligaciones sociales",
      "Responden hasta el monto de sus aportes, salvo casos de desestimación de la personalidad jurídica (levantamiento del velo) por fraude o abuso",
      "Responden con su patrimonio personal siempre",
      "No tienen responsabilidad alguna"
     ],
     "a": 1,
     "e": "En las sociedades de capital la responsabilidad del socio se limita al aporte; la excepción es la desestimación de la personalidad jurídica (art. 42 Ley 1258/2008 para la S.A.S.) cuando se usa la sociedad en fraude a la ley o en perjuicio de terceros.",
     "b": "C. de Co. · Ley 1258/2008 art. 42 · Clase Cárdenas"
    },
    {
     "t": 1,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "Las ACCIONES CON DIVIDENDO PREFERENCIAL Y SIN DERECHO A VOTO otorgan a su titular:",
     "o": [
      "Doble voto y prelación total",
      "Un dividendo preferencial y prioritario, a cambio de carecer de derecho a voto en las decisiones generales (salvo excepciones legales)",
      "Voto múltiple y dividendo variable",
      "La administración directa de la sociedad"
     ],
     "a": 1,
     "e": "Estas acciones cambian poder político (voto) por ventaja económica (dividendo preferencial y mínimo). Recuperan el voto en supuestos excepcionales (p. ej., cuando no se les paga el dividendo preferencial durante cierto tiempo, o para decisiones que afectan sus derechos).",
     "b": "C. de Co. arts. 61-63 Ley 222/1995 · Clase Cárdenas"
    },
    {
     "t": 3,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "af": "En la S.A.S. los estatutos gozan de amplia libertad para configurar clases y series de acciones con derechos distintos",
     "rz": "la Ley 1258 de 2008 privilegia la autonomía de la voluntad, a diferencia del régimen imperativo y taxativo de las cuatro clases de acciones de la sociedad anónima",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: contraste central de la clase — la anónima tiene numerus clausus de acciones, mientras la S.A.S. permite crear clases y series con contenido económico y político diverso, expresión de su flexibilidad.",
     "b": "Ley 1258/2008 art. 10 · Clase Cárdenas"
    },
    {
     "t": 2,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "Respecto de las ACCIONES DE GOCE (o de industria) son ciertas:",
     "s": [
      "Se entregan a quienes aportan trabajo o industria y no capital",
      "No representan capital social ni otorgan, por sí solas, cuota en la liquidación por concepto de aporte",
      "Confieren a su titular participación en las utilidades en los términos del estatuto",
      "Son idénticas a las acciones ordinarias en todos sus efectos"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: las acciones de goce retribuyen el aporte de industria/trabajo, participan de utilidades según pacto, pero no representan capital ni dan derecho a cuota de liquidación por aporte de capital. La 4 es falsa: difieren sustancialmente de las ordinarias.",
     "b": "C. de Co. art. 380 · Clase Cárdenas"
    },
    {
     "t": 1,
     "c": "Sociedades · Cárdenas Caycedo (ICDP)",
     "q": "La emisión y colocación de acciones debe respetar, salvo pacto o decisión en contrario, el DERECHO DE PREFERENCIA, que consiste en:",
     "o": [
      "La facultad de la sociedad de vender a terceros primero",
      "El derecho de los accionistas a suscribir las nuevas acciones en proporción a las que ya poseen, antes de ofrecerlas a terceros",
      "La preferencia de los acreedores sobre las acciones",
      "La prohibición de emitir nuevas acciones"
     ],
     "a": 1,
     "e": "El derecho de preferencia protege la participación porcentual del accionista: ante una nueva emisión, puede suscribir a prorrata de su tenencia antes de que se ofrezcan a terceros. Es renunciable por la asamblea con las mayorías legales.",
     "b": "C. de Co. art. 388 · Clase Cárdenas"
    }
   ]
  },
  {
   "id": "constitucional",
   "numero": "T4",
   "fecha": "Tema",
   "titulo": "Derecho Constitucional y Tutela",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Acción de tutela, control de constitucionalidad, precedente, bloque de constitucionalidad y jurisprudencia estructural de la Corte. Incluye la sesión de Acción de Tutela e incidente de desacato (Dra. Laura Huertas). Incluye la sesión de Derecho Constitucional del Dr. Edgar Quiroga (reforma, sustitución, bloque, gerencia pública).",
   "preguntas": [
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "El término con que cuenta el juez para fallar una acción de tutela es de:",
     "o": [
      "48 horas",
      "5 días",
      "10 días",
      "20 días"
     ],
     "a": 2,
     "e": "El art. 86 de la Constitución y el Decreto 2591 de 1991 fijan un término improrrogable de diez (10) días para proferir el fallo de tutela.",
     "b": "Art. 86 C.P. · Decreto 2591 de 1991"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "El fallo de tutela puede impugnarse dentro de:",
     "o": [
      "Los tres días siguientes a su notificación",
      "Los diez días siguientes",
      "Las 48 horas siguientes",
      "La misma audiencia"
     ],
     "a": 0,
     "e": "El art. 31 del Decreto 2591/91 concede tres días desde la notificación para impugnar; el juez de segunda instancia resuelve dentro de los veinte días siguientes (art. 32).",
     "b": "Arts. 31 y 32 Decreto 2591 de 1991"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "La tutela contra particulares procede, entre otros casos, cuando:",
     "o": [
      "El particular tenga mayor capacidad económica que el accionante",
      "El accionante se halle en estado de subordinación o indefensión respecto del particular",
      "Exista cualquier conflicto contractual",
      "El particular sea comerciante"
     ],
     "a": 1,
     "e": "El art. 86 C.P. y el art. 42 del Decreto 2591/91 la admiten cuando el particular presta un servicio público, su conducta afecta grave y directamente el interés colectivo, o el solicitante está en subordinación o indefensión.",
     "b": "Art. 86 C.P. · Art. 42 Decreto 2591 de 1991"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "Frente al principio de subsidiariedad, la tutela procede como mecanismo transitorio cuando:",
     "o": [
      "El accionante no conoce los otros medios de defensa",
      "Se busca evitar un perjuicio irremediable",
      "Han caducado las acciones ordinarias",
      "El juez ordinario es lejano geográficamente"
     ],
     "a": 1,
     "e": "Aun existiendo otro medio de defensa judicial, la tutela procede transitoriamente para evitar un perjuicio irremediable, caracterizado por su inminencia, gravedad, urgencia e impostergabilidad.",
     "b": "Art. 86 C.P. · Jurisprudencia constitucional"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "La excepción de inconstitucionalidad (art. 4º C.P.) implica que:",
     "o": [
      "El juez expulsa la norma del ordenamiento con efectos erga omnes",
      "El juez inaplica la norma incompatible con la Constitución para el caso concreto, con efectos inter partes",
      "Solo la Corte Constitucional puede inaplicar normas",
      "La norma queda suspendida para todos los procesos futuros"
     ],
     "a": 1,
     "e": "En caso de incompatibilidad entre la Constitución y la ley se aplican preferentemente las disposiciones constitucionales; la inaplicación opera para el caso concreto, sin retirar la norma del ordenamiento.",
     "b": "Art. 4º C.P."
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "Según el art. 7º del CGP, cuando el juez decide apartarse de la doctrina probable o del precedente debe:",
     "o": [
      "Solicitar autorización al superior",
      "Exponer clara y razonadamente los fundamentos jurídicos que justifican su decisión",
      "Suspender el proceso y consultar a la Corte",
      "Abstenerse de fallar"
     ],
     "a": 1,
     "e": "El juez está sometido al imperio de la ley y debe tener en cuenta la doctrina probable; puede apartarse cumpliendo cargas de transparencia y de argumentación suficiente.",
     "b": "Art. 7º CGP · C-836/01"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "Integran el bloque de constitucionalidad en sentido estricto:",
     "o": [
      "Todas las leyes estatutarias",
      "Los tratados de derechos humanos ratificados por Colombia que prohíben su limitación en estados de excepción",
      "Los decretos reglamentarios",
      "La jurisprudencia de todos los tribunales internacionales"
     ],
     "a": 1,
     "e": "El art. 93 C.P. otorga prevalencia en el orden interno a los tratados de derechos humanos ratificados que no pueden suspenderse en estados de excepción, y ordena interpretar los derechos de conformidad con ellos.",
     "b": "Art. 93 C.P."
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "El término general para resolver un derecho de petición es de:",
     "o": [
      "10 días hábiles",
      "15 días hábiles",
      "30 días hábiles",
      "5 días hábiles"
     ],
     "a": 1,
     "e": "La Ley 1755 de 2015 fija 15 días hábiles como regla general, 10 días para peticiones de documentos e información y 30 días para consultas.",
     "b": "Ley 1755 de 2015 (art. 14)"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "El término improrrogable con que cuenta el juez para proferir el fallo de tutela es de",
     "o": [
      "48 horas",
      "5 días",
      "10 días",
      "20 días"
     ],
     "a": 2,
     "e": "El art. 86 de la Constitución y el Decreto 2591 de 1991 fijan un término improrrogable de diez (10) días para fallar la acción de tutela.",
     "b": "Art. 86 C.P. · Decreto 2591 de 1991"
    },
    {
     "t": 1,
     "c": "Constitucional y Tutela",
     "q": "El plazo general establecido para dar respuesta a un derecho de petición es de",
     "o": [
      "ocho días hábiles",
      "doce días hábiles",
      "quince días hábiles",
      "veinte días hábiles"
     ],
     "a": 2,
     "e": "En virtud del art. 14 de la Ley 1437 de 2011, sustituido por la Ley 1755 de 2015, el término general es de quince (15) días hábiles; diez para petición de documentos y treinta para consultas.",
     "b": "Ley 1755 de 2015 (art. 14 CPACA)"
    },
    {
     "t": 2,
     "c": "Constitucional y Tutela",
     "q": "La acción de tutela contra particulares procede cuando:",
     "s": [
      "El particular tiene mayor capacidad económica que el accionante",
      "Existe cualquier controversia contractual entre particulares",
      "El particular ostenta la calidad de comerciante",
      "El solicitante se halla en estado de subordinación o indefensión respecto del particular"
     ],
     "a": 3,
     "e": "Solo es correcta la opción 4: la tutela contra particulares procede cuando prestan un servicio público, su conducta afecta grave y directamente el interés colectivo, o el solicitante está en subordinación o indefensión (art. 86 C.P. y art. 42 Decreto 2591/91).",
     "b": "Art. 86 C.P. · Art. 42 Decreto 2591 de 1991"
    },
    {
     "t": 2,
     "c": "Constitucional y Tutela",
     "q": "Respecto de los términos de la acción de tutela es cierto que:",
     "s": [
      "El juez de primera instancia debe fallar dentro de los diez (10) días siguientes",
      "El fallo puede impugnarse dentro de los tres (3) días siguientes a su notificación",
      "El juez de segunda instancia cuenta con veinte (20) días para resolver la impugnación",
      "El plazo para el cumplimiento del fallo puede exceder las cuarenta y ocho (48) horas cuando el juez lo autorice"
     ],
     "a": 0,
     "e": "Las opciones 1, 2 y 3 corresponden a los arts. 29, 31 y 32 del Decreto 2591 de 1991. La opción 4 es falsa: el art. 29 num. 5 dispone que el plazo para el cumplimiento del fallo en ningún caso puede exceder las 48 horas.",
     "b": "Arts. 29, 31 y 32 Decreto 2591 de 1991"
    },
    {
     "t": 2,
     "c": "Constitucional y Tutela",
     "q": "Sobre el artículo 93 de la Constitución y el bloque de constitucionalidad puede afirmarse que:",
     "s": [
      "Los tratados de derechos humanos ratificados por Colombia que prohíben su limitación en estados de excepción prevalecen en el orden interno",
      "Todos los tratados comerciales suscritos por Colombia integran el bloque en sentido estricto",
      "Los derechos y deberes constitucionales se interpretan de conformidad con los tratados internacionales de derechos humanos ratificados por Colombia",
      "Los decretos reglamentarios del Gobierno integran el bloque de constitucionalidad"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3, que reproducen los dos incisos del art. 93 C.P. Los tratados comerciales y los decretos reglamentarios no integran el bloque en sentido estricto.",
     "b": "Art. 93 C.P."
    },
    {
     "t": 3,
     "c": "Constitucional y Tutela",
     "af": "La acción de tutela procede para obtener la protección de los derechos colectivos.",
     "rz": "Los derechos e intereses colectivos se protegen a través de las acciones populares y de grupo.",
     "a": 3,
     "e": "La afirmación es falsa: el art. 6 num. 3 del Decreto 2591 de 1991 declara improcedente la tutela para proteger derechos colectivos. La razón es verdadera: su protección corresponde a las acciones del art. 88 de la Constitución.",
     "b": "Art. 6 num. 3 Decreto 2591 de 1991 · Art. 88 C.P."
    },
    {
     "t": 3,
     "c": "Constitucional y Tutela",
     "af": "El término general para resolver el derecho de petición es de quince días hábiles.",
     "rz": "El juez de tutela debe proferir su fallo dentro del término improrrogable de diez días.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas (Ley 1755 de 2015 y art. 86 C.P.), pero pertenecen a instituciones distintas: el término de la tutela no explica el término del derecho de petición.",
     "b": "Ley 1755 de 2015 · Art. 86 C.P."
    },
    {
     "t": 1,
     "c": "Derecho Constitucional",
     "q": "La sentencia mediante la cual la Corte Constitucional, al constatar una omisión legislativa relativa, incorpora al precepto el contenido normativo indebidamente excluido, se denomina",
     "o": [
      "sentencia interpretativa o condicionada simple",
      "sentencia integradora o aditiva",
      "sentencia sustitutiva",
      "sentencia inhibitoria"
     ],
     "a": 1,
     "e": "En las sentencias integradoras o aditivas la Corte adiciona el supuesto omitido (por ejemplo, extendiendo un beneficio a un grupo excluido) para reparar la omisión legislativa relativa violatoria de la igualdad.",
     "b": "Jurisprudencia constitucional sobre modulación de sentencias"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional",
     "q": "Constituyen requisitos GENERALES de procedencia de la tutela contra providencias judiciales, según la sentencia C-590 de 2005:",
     "s": [
      "Que el asunto tenga evidente relevancia constitucional",
      "Que se hayan agotado todos los medios ordinarios y extraordinarios de defensa judicial, salvo perjuicio irremediable",
      "Que se cumpla el requisito de inmediatez",
      "Que la providencia atacada sea una sentencia de tutela"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3. La opción 4 es exactamente lo contrario: la C-590/05 excluye la procedencia de tutela contra sentencias de tutela.",
     "b": "Sentencia C-590 de 2005"
    },
    {
     "t": 3,
     "c": "Derecho Constitucional",
     "af": "La cosa juzgada constitucional impide reproducir el contenido material de un acto jurídico declarado inexequible por razones de fondo, mientras subsistan en la Carta las disposiciones que sirvieron de parámetro.",
     "rz": "Las sentencias que la Corte Constitucional profiere en ejercicio del control abstracto producen efectos únicamente inter partes.",
     "a": 2,
     "e": "La afirmación es verdadera y reproduce el art. 243 de la Constitución. La razón es falsa: los fallos de control abstracto hacen tránsito a cosa juzgada constitucional con efectos erga omnes.",
     "b": "Art. 243 C.P. · Art. 21 Decreto 2067 de 1991"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional",
     "q": "Sobre el juicio de sustitución de la Constitución elaborado por la Corte Constitucional a partir de la sentencia C-551 de 2003 es cierto que:",
     "s": [
      "El poder de reforma es un poder constituido y, por tanto, sujeto a límites competenciales",
      "El control de los actos legislativos procede por vicios de procedimiento, dentro de los cuales se enmarca el exceso de competencia del reformador",
      "La metodología exige identificar un eje definitorio de la identidad de la Constitución presuntamente sustituido",
      "Autoriza a la Corte a controlar el contenido material de las reformas constitucionales como si fueran leyes ordinarias"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3. La opción 4 es falsa: la Corte insiste en que no realiza control material de las reformas; verifica si el reformador excedió su competencia al sustituir —no reformar— la Carta.",
     "b": "Sentencias C-551 de 2003 y C-1040 de 2005"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional",
     "q": "La ratio decidendi de una sentencia se define como",
     "o": [
      "cualquier consideración doctrinal contenida en la parte motiva",
      "la regla de derecho determinante del sentido de la decisión, sin la cual el caso se habría resuelto de otra manera, y que vincula como precedente",
      "el resumen de los hechos probados del proceso",
      "la orden concreta impartida en la parte resolutiva"
     ],
     "a": 1,
     "e": "La ratio es la subregla necesaria y suficiente que soporta la decisión y constituye el elemento vinculante del precedente; los obiter dicta son afirmaciones incidentales con valor meramente persuasivo, y el decisum obliga a las partes.",
     "b": "Sentencias SU-047 de 1999 y C-836 de 2001"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional",
     "q": "En relación con la figura del estado de cosas inconstitucional es cierto que:",
     "s": [
      "Exige la vulneración masiva y generalizada de derechos fundamentales que afecta a un número significativo de personas",
      "Fue declarado por primera vez en la sentencia C-355 de 2006",
      "Supone fallas estructurales que comprometen a varias autoridades y demandan órdenes complejas y coordinadas",
      "Sus efectos se limitan estrictamente a las partes del proceso de tutela en que se declara"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3. La figura se remonta a la SU-559 de 1997 y su desarrollo emblemático es la T-025 de 2004 sobre desplazamiento forzado (2 falsa); sus órdenes se extienden más allá de las partes, precisamente por la dimensión estructural del problema (4 falsa).",
     "b": "Sentencias SU-559 de 1997 y T-025 de 2004"
    },
    {
     "t": 3,
     "c": "Derecho Constitucional",
     "af": "La excepción de inconstitucionalidad puede ser aplicada por cualquier autoridad, incluso administrativa, cuando la incompatibilidad entre la Constitución y la norma es manifiesta.",
     "rz": "Los efectos de la excepción de inconstitucionalidad son erga omnes y retiran definitivamente la norma del ordenamiento jurídico.",
     "a": 2,
     "e": "La afirmación es verdadera conforme a la jurisprudencia sobre el art. 4º C.P. La razón es falsa: la inaplicación produce efectos inter partes y para el caso concreto; la expulsión con efectos generales es propia del control abstracto de la Corte.",
     "b": "Art. 4º C.P. · Jurisprudencia constitucional"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional",
     "q": "Sobre el test o juicio integrado de igualdad es cierto que:",
     "s": [
      "Todo trato diferenciado establecido por el legislador es, por sí mismo, inconstitucional",
      "El escrutinio estricto procede cuando la medida se funda en categorías sospechosas, como la raza o el origen nacional o familiar",
      "El test de intensidad leve exige demostrar que la medida es necesaria e insustituible",
      "En el escrutinio estricto la medida debe perseguir un fin imperioso y ser necesaria y proporcionada en sentido estricto"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4. La igualdad no proscribe toda diferenciación sino las injustificadas (1 falsa); el test leve solo exige fin legítimo y medio idóneo: la necesidad es propia de las intensidades superiores (3 falsa).",
     "b": "Sentencias C-093 de 2001 y C-345 de 2019"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional",
     "q": "En la doctrina del precedente, el precedente «vertical» es",
     "o": [
      "el fijado por el propio juez en sus decisiones anteriores",
      "el proveniente del superior funcional o del órgano de cierre de la jurisdicción, cuyo desconocimiento inmotivado puede configurar causal específica de tutela contra providencias",
      "el adoptado por jueces de otras jurisdicciones",
      "cualquier sentencia dictada en un proceso de tutela"
     ],
     "a": 1,
     "e": "El precedente vertical emana de los superiores y órganos de cierre; el horizontal, de decisiones propias o de pares. Ambos exigen, para el apartamiento, las cargas de transparencia y argumentación suficiente; el desconocimiento del vertical configura el defecto por desconocimiento del precedente.",
     "b": "Sentencias C-836 de 2001 y C-590 de 2005 · Art. 7º CGP"
    },
    {
     "t": 3,
     "c": "Derecho Constitucional",
     "af": "El defecto sustantivo, como causal específica de procedencia de la tutela contra providencias judiciales, se configura cuando la decisión se funda en una norma claramente inaplicable al caso, derogada o abiertamente inconstitucional, o en una interpretación irrazonable.",
     "rz": "La sentencia C-590 de 2005 sistematizó los requisitos generales y las causales específicas de procedibilidad de la acción de tutela contra providencias judiciales.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas, pero la razón no explica la afirmación: que la C-590/05 haya sistematizado la doctrina no da cuenta del contenido conceptual del defecto sustantivo; es su marco, no su explicación.",
     "b": "Sentencia C-590 de 2005"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional",
     "q": "Sobre las omisiones legislativas y su control constitucional es cierto que:",
     "s": [
      "La Corte Constitucional es competente para conocer, por vía de acción pública, de las omisiones legislativas absolutas",
      "La omisión legislativa relativa se predica de una regulación existente que excluye de sus consecuencias jurídicas casos que, por igualdad, deberían estar comprendidos",
      "Toda inactividad del legislador es justiciable ante la Corte Constitucional",
      "El remedio típico frente a la omisión legislativa relativa es la sentencia integradora o aditiva"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4. Frente a la omisión absoluta —ausencia total de regulación— la Corte se declara incompetente por carencia de objeto de control (1 y 3 falsas); la relativa, en cambio, se corrige integrando el contenido omitido.",
     "b": "Jurisprudencia constitucional sobre omisiones legislativas"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional",
     "q": "En cuanto a los efectos temporales de las sentencias de constitucionalidad,",
     "o": [
      "todas las sentencias producen efectos retroactivos",
      "la Corte carece de competencia para modular los efectos de sus fallos",
      "por regla general producen efectos hacia el futuro, salvo que la propia Corte resuelva lo contrario, pues es ella quien determina los efectos de sus fallos",
      "sus efectos los fija el Congreso mediante ley estatutaria"
     ],
     "a": 2,
     "e": "Conforme al art. 45 de la Ley 270 de 1996 y a la jurisprudencia, los fallos rigen hacia el futuro (ex nunc) salvo decisión en contrario; la Corte puede modularlos (ex tunc, diferidos), pues es la guardiana de la integridad de la Carta quien define su alcance.",
     "b": "Art. 45 Ley 270 de 1996 · Sentencia C-113 de 1993"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "La docente advirtió que en la convocatoria anterior muchos fallaron esta pregunta: cuando los artículos 6 y 8 del Decreto 2591 de 1991 condicionan la tutela a la inexistencia de «otros medios de defensa judicial», la expresión alude a:",
     "o": [
      "Únicamente los recursos ordinarios de reposición y apelación",
      "Todos los mecanismos procesales que el ordenamiento pone a disposición del afectado para proteger su derecho, no solo los recursos",
      "Los recursos extraordinarios de casación y revisión",
      "Las peticiones administrativas previas"
     ],
     "a": 1,
     "e": "«Mecanismos (o medios) ordinarios de defensa» NO equivale a «recursos ordinarios»: comprende todas las vías procesales disponibles — procesos, acciones, incidentes, recursos. Confundirlos fue el error masivo del examen anterior que la docente pidió no repetir.",
     "b": "D. 2591/1991 arts. 6 y 8 · Clase Laura Huertas"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "Conforme al Decreto 333 de 2021, modificado por el Decreto 0799 de 2025, la tutela contra el Presidente de la República es hoy de competencia de:",
     "o": [
      "El Consejo de Estado, como antes de la modificación",
      "El juez de circuito",
      "La Corte Constitucional en única instancia",
      "La Sala Plena de la Corte Suprema de Justicia"
     ],
     "a": 1,
     "e": "El D. 0799 de 2025 trasladó la competencia: antes el D. 333/2021 la asignaba al Consejo de Estado; ahora conoce el juez de circuito. Dato de reforma reciente destacado en clase — muy probable en examen por su novedad.",
     "b": "D. 333/2021 mod. D. 0799/2025 · Clase Huertas"
    },
    {
     "t": 3,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "af": "Las causales de nulidad de las sentencias de revisión de la Corte Constitucional no tienen regulación legal expresa",
     "rz": "fue la propia Corte la que, por vía jurisprudencial, construyó esas causales a partir del artículo 4º del Decreto 306 de 1992 y de su reglamento interno",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: como reconoció la docente, «la Corte se lo inventó vía jurisprudencia» — el régimen de nulidades contra sentencias de revisión es creación pretoriana, resuelto de plano por la Sala Plena, sin práctica de pruebas; las propuestas de reforma buscan incorporarlo al reglamento (Acuerdo 01 de 2025).",
     "b": "D. 306/1992 art. 4 · Acuerdo 01/2025 · Clase Huertas"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "La solicitud de nulidad de una sentencia de revisión de tutela se caracteriza porque:",
     "o": [
      "Se tramita como proceso verbal con período probatorio",
      "Se resuelve de plano por la Sala Plena, en un trámite eminentemente jurídico, sin traslados ni práctica de pruebas",
      "La decide el juez de primera instancia que profirió el fallo",
      "Suspende automáticamente los efectos de la sentencia"
     ],
     "a": 1,
     "e": "Es un trámite excepcionalísimo: la Sala Plena lo resuelve de plano, sobre argumentos estrictamente jurídicos (violación del debido proceso — cambio de jurisprudencia, incongruencia, etc.), sin etapa probatoria. No es una tercera instancia.",
     "b": "Jurisprudencia C. Const. · Clase Huertas"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "Desde el punto de vista FUNCIONAL, el superior en la jurisdicción constitucional — y por tanto el órgano llamado a unificar la jurisprudencia de tutela — es:",
     "o": [
      "La Corte Suprema de Justicia respecto de los jueces civiles",
      "El Consejo de Estado respecto de toda tutela contra autoridades",
      "La Corte Constitucional, cualquiera que sea el juez que conozca de la tutela",
      "El Tribunal Superior del respectivo distrito"
     ],
     "a": 2,
     "e": "Todo juez que tramita tutela actúa como juez constitucional, y su superior funcional en esa materia es la Corte Constitucional — no las cabezas de las demás jurisdicciones, cuyas decisiones de tutela no están llamadas a unificar jurisprudencia constitucional. Precisión conceptual clave de la clase.",
     "b": "C.P. arts. 86 y 241-9 · Clase Huertas"
    },
    {
     "t": 2,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "Sobre el requisito de SUBSIDIARIEDAD son ciertas:",
     "s": [
      "Es quizá el análisis más importante que hace el juez al estudiar la procedencia de la tutela",
      "La existencia de otro medio de defensa judicial la hace improcedente, salvo que se use como mecanismo transitorio para evitar un perjuicio irremediable",
      "La idoneidad y eficacia del otro medio deben evaluarse en concreto, según las circunstancias del accionante",
      "La tutela procede siempre que el accionante prefiera no usar el proceso ordinario por ser más lento"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (D. 2591/1991 arts. 6 y 8; jurisprudencia constante): el otro medio debe ser idóneo y eficaz en concreto, y aun existiendo cabe la tutela transitoria ante perjuicio irremediable. La mera preferencia o comodidad del actor (4) jamás habilita la tutela.",
     "b": "D. 2591/1991 arts. 6 y 8 · Clase Huertas"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "El INCIDENTE DE DESACATO, tema del taller de la docente, tiene por finalidad:",
     "o": [
      "Sustituir el cumplimiento de la orden por una indemnización",
      "Sancionar con arresto hasta de seis meses y multa hasta de 20 SMLMV a quien incumpla la orden de tutela, sin que la sanción releve del deber de cumplir",
      "Revocar el fallo de tutela incumplido",
      "Trasladar la competencia al superior del accionado"
     ],
     "a": 1,
     "e": "Art. 52 D. 2591/1991: el desacato es un mecanismo coercitivo — arresto hasta 6 meses y multa hasta 20 salarios — para presionar el cumplimiento; la sanción no extingue la obligación de acatar la orden, y el cumplimiento sobreviniente puede tornar innecesaria la sanción.",
     "b": "D. 2591/1991 art. 52 · Clase Huertas"
    },
    {
     "t": 3,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "af": "La sanción por desacato impuesta por el juez de primera instancia debe ser objeto de consulta ante el superior",
     "rz": "la consulta es un mecanismo de garantía que impide ejecutar la sanción de arresto o multa mientras el superior no la confirme",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el art. 52 del D. 2591/1991 somete a consulta la providencia sancionatoria, con efecto suspensivo — la sanción solo se ejecuta si el superior la confirma. Garantía esencial que el juez municipal no puede omitir.",
     "b": "D. 2591/1991 art. 52 · Clase Huertas"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "Distinción esencial trabajada en el taller: el CUMPLIMIENTO del fallo y la SANCIÓN por desacato se diferencian en que:",
     "o": [
      "Son lo mismo con nombres distintos",
      "El cumplimiento puede y debe procurarse con los poderes del juez (art. 27, D. 2591) aun sin sancionar, mientras el desacato es la vía sancionatoria por la desobediencia; puede haber cumplimiento sin desacato y trámite de desacato que cese por cumplimiento",
      "El desacato solo procede contra particulares",
      "El cumplimiento requiere nueva tutela"
     ],
     "a": 1,
     "e": "El juez conserva la competencia hasta que el derecho esté restablecido (art. 27): puede requerir, ordenar al superior, incluso disponer la apertura de investigaciones, sin necesidad de sancionar. El desacato (art. 52) castiga la renuencia; si el obligado cumple durante el incidente, la finalidad se satisface y la sanción pierde objeto.",
     "b": "D. 2591/1991 arts. 27 y 52 · Clase Huertas"
    },
    {
     "t": 2,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "En cuanto al marco normativo vigente de la tutela son ciertas:",
     "s": [
      "El Decreto 2591 de 1991 sigue siendo el estatuto básico de la acción",
      "El reparto y la competencia se rigen por el Decreto 333 de 2021, con la modificación del Decreto 0799 de 2025",
      "El reglamento interno de la Corte Constitucional es hoy el Acuerdo 01 de 2025",
      "La Ley 2213 de 2022 derogó el Decreto 2591 de 1991"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — el mapa normativo actualizado que la docente dejó: D. 2591/1991 (estatuto), D. 333/2021 + D. 0799/2025 (competencia y reparto), Acuerdo 01/2025 (reglamento interno de la Corte). La Ley 2213 regula la virtualidad, no derogó el estatuto de tutela.",
     "b": "Clase Huertas"
    },
    {
     "t": 1,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "q": "Si el juez municipal recibe una tutela contra una sentencia de un juez civil del circuito de su mismo distrito, conforme a las reglas de reparto vigentes debe:",
     "o": [
      "Tramitarla, pues todo juez es competente para toda tutela",
      "Remitirla conforme a las reglas de competencia del Decreto 333 de 2021 (mod. D. 0799/2025), pues las tutelas contra providencias judiciales se reparten al superior funcional del despacho accionado",
      "Rechazarla de plano por improcedente",
      "Enviarla directamente a la Corte Constitucional"
     ],
     "a": 1,
     "e": "Las tutelas contra providencias judiciales se dirigen al superior funcional de la autoridad accionada según el régimen de reparto del D. 333/2021 reformado. El juez que la recibe sin competencia de reparto debe remitirla de inmediato — sin declararla improcedente, porque las reglas de reparto no son de competencia en sentido estricto.",
     "b": "D. 333/2021 mod. D. 0799/2025 · Clase Huertas"
    },
    {
     "t": 3,
     "c": "Acción de Tutela · Huertas (ICDP)",
     "af": "Las decisiones de tutela de la Corte Suprema de Justicia y del Consejo de Estado no unifican la jurisprudencia constitucional",
     "rz": "en sede de tutela esos órganos actúan como jueces constitucionales sometidos a la revisión eventual de la Corte Constitucional, único órgano de cierre de esa jurisdicción",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: aunque sean órganos de cierre de sus jurisdicciones, en tutela operan como jueces constitucionales y sus fallos son revisables por la Corte Constitucional (art. 86 y 241-9 C.P.), verdadero unificador — precisión funcional subrayada en clase.",
     "b": "C.P. arts. 86 y 241 · Clase Huertas"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "q": "El artículo 374 de la Constitución establece que la Constitución puede ser reformada por:",
     "o": [
      "El Congreso, únicamente",
      "El Congreso (actos legislativos), una Asamblea Nacional Constituyente y el pueblo mediante referendo",
      "La Corte Constitucional",
      "El Presidente mediante decretos"
     ],
     "a": 1,
     "e": "Art. 374 C.P.: tres mecanismos de reforma — actos legislativos (Congreso), Asamblea Nacional Constituyente y referendo. El docente añadió el debate sobre un «cuarto mecanismo» surgido de la idea expansiva del bloque de constitucionalidad.",
     "b": "C.P. art. 374 · Clase Edgar Quiroga"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "q": "El CONTROL de sustitución de la Constitución, desarrollado por la Corte Constitucional, sostiene que:",
     "o": [
      "El Congreso puede reformar cualquier contenido sin límite",
      "El poder de reforma tiene límites competenciales: no puede sustituir o reemplazar ejes definitorios de la Constitución, so pena de exceder la competencia y vulnerar el poder constituyente originario",
      "La Corte puede modificar la Constitución",
      "Los actos legislativos no tienen control alguno"
     ],
     "a": 1,
     "e": "El juicio de sustitución distingue reformar (permitido) de sustituir (vedado al poder de reforma): un acto legislativo que reemplace un eje esencial (p. ej., separación de poderes, Estado de derecho) es inconstitucional por vicio de competencia, no de procedimiento.",
     "b": "Jurisprudencia C. Const. (C-551/03 y ss.) · Clase Quiroga"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "q": "Sobre las COMISIONES CONSTITUCIONALES PERMANENTES del Congreso son ciertas:",
     "s": [
      "Son siete comisiones",
      "Existen tanto en el Senado como en la Cámara de Representantes",
      "La Primera se encarga, entre otros, de reforma constitucional y leyes estatutarias",
      "Sus decisiones agotan el trámite legislativo sin intervención de las plenarias"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (Ley 3 de 1992): siete comisiones permanentes en cada cámara, con reparto temático; la Primera ve reforma constitucional, leyes estatutarias, derechos, etc. La 4 es falsa: tras la comisión, el proyecto sigue a la plenaria (cuatro debates en total).",
     "b": "C.P. art. 142 · Ley 3/1992 · Clase Quiroga"
    },
    {
     "t": 3,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "af": "Los particulares pueden ejercer funciones públicas y administrativas y, en tal caso, responder como si fueran servidores públicos",
     "rz": "la Constitución y la ley admiten la coadyuvancia de los particulares en los fines estatales, extendiéndoles regímenes de responsabilidad penal, fiscal y disciplinaria en el ejercicio de esas funciones",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fenómeno de la «gerencia pública» descrito en clase — los particulares que ejercen funciones públicas (notarios, cámaras de comercio, curadores, consultores) quedan sujetos a regímenes de responsabilidad pública (p. ej., Ley 1882/2018 para consultores y asesores).",
     "b": "C.P. arts. 123, 210 · Ley 1882/2018 · Clase Quiroga"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "q": "El BLOQUE DE CONSTITUCIONALIDAD, en sentido estricto, está integrado por:",
     "o": [
      "Solo el articulado de la Constitución",
      "La Constitución y los tratados internacionales de derechos humanos y de DIH que prohíben su limitación en estados de excepción, que prevalecen en el orden interno",
      "Todas las leyes ordinarias",
      "La jurisprudencia de tribunales extranjeros"
     ],
     "a": 1,
     "e": "Art. 93 C.P.: los tratados de DDHH ratificados que prohíben su limitación en estados de excepción integran el bloque en sentido estricto y prevalecen internamente; en sentido lato se suman otras normas de referencia para el control. El docente lo vinculó a la expansión del parámetro de constitucionalidad.",
     "b": "C.P. art. 93 · Jurisprudencia C. Const. · Clase Quiroga"
    },
    {
     "t": 1,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "q": "Entre las funciones del Congreso, además de reformar la Constitución y hacer las leyes, está:",
     "o": [
      "Administrar justicia ordinaria",
      "Ejercer control político sobre el Gobierno y la administración",
      "Ejecutar el presupuesto",
      "Nombrar a los jueces de la República"
     ],
     "a": 1,
     "e": "El control político (citaciones, mociones de censura, debates de control) es la tercera gran función legislativa que destacó el docente, junto a la función constituyente derivada y la legislativa propiamente dicha.",
     "b": "C.P. arts. 114, 135, 138 · Clase Quiroga"
    },
    {
     "t": 2,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "q": "Sobre las LEYES ESTATUTARIAS son ciertas:",
     "s": [
      "Regulan, entre otras materias, derechos y deberes fundamentales y sus mecanismos de protección",
      "Requieren mayoría absoluta y aprobación en una sola legislatura",
      "Están sujetas a control previo y automático de constitucionalidad por la Corte",
      "Pueden ser expedidas mediante decreto por el Presidente"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (art. 152-153 C.P.): materias reforzadas, mayoría absoluta, trámite en una legislatura y control previo, integral y automático de la Corte. La 4 es falsa: son competencia exclusiva del Congreso, no delegables al Ejecutivo.",
     "b": "C.P. arts. 152-153 · Clase Quiroga"
    },
    {
     "t": 3,
     "c": "Derecho Constitucional · Quiroga Natale (ICDP)",
     "af": "El advenimiento de la teoría de la gerencia pública ha ampliado la participación de particulares en el cumplimiento de funciones estatales",
     "rz": "ese modelo, de raíz anglosajona, propende por un Estado más pequeño que traslada funciones sustantivas a los particulares, a diferencia de la administración pública de raigambre continental",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: exposición literal de la clase — la gerencia pública (cuna sajona) frente a la administración pública (grecorromano-germánica) explica la creciente delegación de funciones a particulares y su correlativo régimen de responsabilidad.",
     "b": "Clase Quiroga"
    }
   ]
  },
  {
   "id": "laboral",
   "numero": "T5",
   "fecha": "Tema",
   "titulo": "Derecho Laboral y Seguridad Social",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Laboral individual y colectivo, procesal laboral y sistema pensional, incluidas las reformas de la Ley 2381 de 2024 y la Ley 2466 de 2025. Incluye Laboral Individual (Dr. Edgar Pérez), Proceso Laboral (Dr. Samir Bonett) y Seguridad Social (Dr. Carlos Prieto).",
   "preguntas": [
    {
     "t": 1,
     "c": "Laboral Individual",
     "q": "En materia de salario en especie, el Código Sustantivo del Trabajo establece que",
     "o": [
      "puede pactarse sin límite alguno si el trabajador lo acepta",
      "no puede superar el cincuenta por ciento (50%) de la totalidad del salario, y para quien devenga el mínimo no puede exceder del treinta por ciento (30%)",
      "está prohibido en todos los casos",
      "solo procede para trabajadores del servicio doméstico"
     ],
     "a": 1,
     "e": "El art. 129 del CST permite el salario en especie hasta el 50% de la totalidad del salario; cuando el trabajador devenga el salario mínimo, la especie no puede exceder el 30%.",
     "b": "Art. 129 CST · Módulo EJRLB Derecho Laboral Individual"
    },
    {
     "t": 2,
     "c": "Laboral Individual",
     "q": "Sobre los pagos que no constituyen salario (artículo 128 del CST) es cierto que:",
     "s": [
      "Las sumas que ocasionalmente y por mera liberalidad recibe el trabajador del empleador no constituyen salario",
      "Las comisiones pactadas no constituyen salario en ningún caso",
      "Las partes pueden acordar que ciertos beneficios o auxilios habituales u ocasionales extralegales no constituyan salario",
      "Los pactos de exclusión salarial pueden recaer válidamente sobre las sumas que retribuyen de manera directa el servicio prestado"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3, que reproducen el art. 128. Las comisiones sí son salario por retribuir directamente el servicio (art. 127) y, según la jurisprudencia de la Sala Laboral, los pactos de desalarización no pueden despojar de naturaleza salarial a lo que constituye contraprestación directa del trabajo.",
     "b": "Arts. 127 y 128 CST · Jurisprudencia CSJ Sala de Casación Laboral"
    },
    {
     "t": 3,
     "c": "Laboral Individual",
     "af": "Vencidas las tres prórrogas de un contrato de trabajo a término fijo inferior a un año, la siguiente renovación no puede ser inferior a un (1) año.",
     "rz": "El artículo 46 del CST dispone que el contrato a término fijo inferior a un año únicamente puede prorrogarse por períodos iguales o inferiores hasta por tres (3) veces.",
     "a": 0,
     "e": "Ambas proposiciones son verdaderas y la razón explica la afirmación: agotadas las tres prórrogas cortas que autoriza la norma, la renovación siguiente debe ser mínimo anual, sin que el contrato pierda su naturaleza a término fijo.",
     "b": "Art. 46 CST"
    },
    {
     "t": 1,
     "c": "Laboral Individual",
     "q": "Conforme a la reforma laboral contenida en la Ley 2466 de 2025, la jornada nocturna inicia a las",
     "o": [
      "6:00 p. m.",
      "7:00 p. m.",
      "9:00 p. m.",
      "10:00 p. m."
     ],
     "a": 1,
     "e": "La reforma laboral adelantó el inicio de la jornada nocturna a las 7:00 p. m. (antes 9:00 p. m.), ampliando el recargo nocturno; además estableció el incremento progresivo del recargo por trabajo en dominicales y festivos hasta llegar al 100%.",
     "b": "Ley 2466 de 2025"
    },
    {
     "t": 3,
     "c": "Laboral Individual",
     "af": "Para terminar el contrato con justa causa, el empleador debe manifestar al trabajador, en el momento de la extinción, la causal o motivo concreto de su decisión, sin que le sea posible alegar válidamente hechos o causales distintos con posterioridad.",
     "rz": "El despido con justa causa comprobada genera a cargo del empleador la obligación de pagar la indemnización prevista en el artículo 64 del CST.",
     "a": 2,
     "e": "La afirmación es verdadera (parágrafo del art. 62 del CST). La razón es falsa: la indemnización del art. 64 procede por la terminación unilateral SIN justa causa; el despido con justa causa comprobada no la genera.",
     "b": "Arts. 62 y 64 CST"
    },
    {
     "t": 2,
     "c": "Laboral Colectivo",
     "q": "En relación con el fuero sindical es cierto que:",
     "s": [
      "Ampara a los fundadores del sindicato desde su constitución y por el término previsto en la ley",
      "Ampara a los miembros de la junta directiva en el número y condiciones señalados por la ley",
      "Para despedir a un trabajador aforado el empleador necesita la calificación judicial previa de la justa causa (levantamiento del fuero)",
      "Cobija a la totalidad de los afiliados al sindicato, en todos los casos"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3 (arts. 405 y ss. CST y 113 y ss. CPTSS): el fuero es una garantía cualificada de ciertos trabajadores (fundadores, adherentes, directivos, comisión de reclamos) y exige permiso judicial previo. No ampara indistintamente a todos los afiliados.",
     "b": "Arts. 405 a 411 CST · Módulo EJRLB Derecho Laboral Colectivo"
    },
    {
     "t": 1,
     "c": "Laboral Colectivo",
     "q": "La diferencia entre convención colectiva y pacto colectivo consiste en que",
     "o": [
      "la convención se celebra con trabajadores no sindicalizados y el pacto con el sindicato",
      "el pacto colectivo se celebra con trabajadores no sindicalizados y no puede suscribirse cuando el sindicato agrupe más de la tercera parte de los trabajadores de la empresa",
      "ambas figuras son idénticas y se diferencian solo por su registro",
      "el pacto colectivo requiere homologación del Ministerio del Trabajo"
     ],
     "a": 1,
     "e": "La convención se celebra con uno o varios sindicatos (art. 467 CST); el pacto, con trabajadores no sindicalizados (art. 481). Cuando el sindicato agrupa más de la tercera parte de los trabajadores, la empresa no puede celebrar pactos colectivos ni prorrogar los existentes.",
     "b": "Arts. 467, 470 y 481 CST"
    },
    {
     "t": 3,
     "c": "Laboral Colectivo",
     "af": "La declaratoria de ilegalidad de una suspensión o paro colectivo de actividades corresponde al Ministerio del Trabajo.",
     "rz": "Desde la Ley 1210 de 2008, la legalidad o ilegalidad del cese colectivo de actividades la declara la jurisdicción ordinaria laboral, conociendo en primera instancia las salas laborales de los tribunales superiores, mediante trámite preferente.",
     "a": 3,
     "e": "La afirmación es falsa precisamente por lo que expresa la razón, que es verdadera: la Ley 1210 de 2008 trasladó esa competencia de la autoridad administrativa al juez del trabajo, en garantía del derecho de huelga.",
     "b": "Ley 1210 de 2008 · Art. 129A CPTSS"
    },
    {
     "t": 2,
     "c": "Procesal Laboral",
     "q": "Sobre el grado jurisdiccional de consulta en el proceso laboral (artículo 69 del CPTSS) es cierto que:",
     "s": [
      "Procede en favor del empleador particular cuando la condena supera veinte (20) SMLMV",
      "Procede cuando la sentencia de primera instancia es totalmente adversa a las pretensiones del trabajador o afiliado y no es apelada",
      "Es un recurso ordinario que la parte interesada debe interponer dentro de los tres días siguientes a la notificación",
      "Procede cuando la sentencia es adversa a la Nación, al departamento o al municipio, o a entidades en que la Nación sea garante, y no es apelada"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4: la consulta protege al trabajador vencido y al patrimonio público. No es un recurso sino un grado jurisdiccional que opera por ministerio de la ley, sin solicitud de parte (3 falsa), y no está instituida en favor del empleador particular (1 falsa).",
     "b": "Art. 69 CPTSS · Módulo EJRLB Derecho Procesal Laboral"
    },
    {
     "t": 1,
     "c": "Procesal Laboral",
     "q": "Las facultades ultra y extra petita en el proceso laboral",
     "o": [
      "corresponden a cualquier juez de la República en todas las instancias",
      "corresponden exclusivamente al juez laboral de primera instancia, siempre que los hechos que las sustenten hayan sido discutidos y probados en el proceso",
      "fueron derogadas por el Código General del Proceso",
      "solo pueden ejercerse a solicitud del trabajador demandante"
     ],
     "a": 1,
     "e": "El art. 50 del CPTSS autoriza al juez de primera instancia a ordenar el pago de salarios, prestaciones o indemnizaciones distintos de los pedidos, o condenar por cantidad superior, cuando los hechos que los originen hayan sido discutidos en el proceso y estén debidamente probados: es una facultad-deber exclusiva de esa instancia, expresión del carácter protector del derecho procesal del trabajo.",
     "b": "Art. 50 CPTSS"
    },
    {
     "t": 3,
     "c": "Procesal Laboral",
     "af": "La conciliación extrajudicial constituye requisito de procedibilidad para acudir a la jurisdicción ordinaria laboral.",
     "rz": "La Corte Constitucional, en la sentencia C-893 de 2001, declaró inexequible la conciliación extrajudicial obligatoria como requisito de procedibilidad en materia laboral, por afectar el acceso a la administración de justicia y la irrenunciabilidad de los derechos laborales.",
     "a": 3,
     "e": "La afirmación es falsa por lo que enuncia la razón, que es verdadera: en laboral la conciliación prejudicial es voluntaria; exigirla como presupuesto de la demanda desconocería el art. 53 de la Constitución.",
     "b": "Sentencia C-893 de 2001 · Art. 53 C.P."
    },
    {
     "t": 2,
     "c": "Procesal Laboral",
     "q": "En cuanto a los principios del proceso laboral tras la Ley 1149 de 2007 es cierto que:",
     "s": [
      "La oralidad y la actuación en audiencias públicas constituyen la regla general del proceso",
      "El proceso ordinario laboral se rige por un sistema escritural puro",
      "El juez tiene la dirección efectiva del proceso y amplias facultades para decretar pruebas de oficio",
      "Rige la tarifa legal probatoria, que excluye la libre formación del convencimiento"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3 (arts. 42, 48 y 54 CPTSS). La Ley 1149 de 2007 consolidó la oralidad por audiencias y el juez director del proceso; y el art. 61 del CPTSS consagra la libre formación del convencimiento, no la tarifa legal (2 y 4 falsas).",
     "b": "Arts. 42, 48, 54 y 61 CPTSS · Ley 1149 de 2007"
    },
    {
     "t": 1,
     "c": "Seguridad Social",
     "q": "NO es uno de los principios del servicio público esencial de seguridad social enunciados en el artículo 2º de la Ley 100 de 1993:",
     "o": [
      "La eficiencia",
      "La universalidad",
      "La solidaridad",
      "La libre competencia entre administradoras"
     ],
     "a": 3,
     "e": "El art. 2º de la Ley 100 enuncia la eficiencia, la universalidad, la solidaridad, la integralidad, la unidad y la participación. La libre competencia no figura entre esos principios rectores.",
     "b": "Art. 2º Ley 100 de 1993 · Módulos EJRLB de Seguridad Social"
    },
    {
     "t": 3,
     "c": "Seguridad Social",
     "af": "En el nuevo sistema de protección social integral para la vejez (Ley 2381 de 2024), el pilar contributivo se integra por un componente de prima media y un componente complementario de ahorro individual.",
     "rz": "El pilar solidario del nuevo sistema garantiza una renta básica a las personas mayores en situación de pobreza extrema y vulnerabilidad.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas: la reforma pensional, vigente desde el 1º de julio de 2025, estructura el sistema en pilares (solidario, semicontributivo, contributivo y de ahorro voluntario). Pero la razón describe un pilar distinto y no explica la composición del contributivo.",
     "b": "Ley 2381 de 2024"
    },
    {
     "t": 2,
     "c": "Seguridad Social",
     "q": "Sobre la pensión de sobrevivientes en el régimen de la Ley 100 de 1993 (modificada por la Ley 797 de 2003) es cierto que:",
     "s": [
      "Se causa por la muerte del afiliado que hubiere cotizado cincuenta (50) semanas dentro de los tres años inmediatamente anteriores al fallecimiento",
      "El cónyuge o compañero permanente supérstite debe acreditar, por regla general, convivencia con el causante no inferior a cinco (5) años",
      "También se causa por la muerte del pensionado por vejez o invalidez",
      "El requisito de densidad de cotizaciones del afiliado es de trescientas (300) semanas en cualquier tiempo"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3 (arts. 46 y 47 de la Ley 100, mod. Ley 797/03; la Sala Laboral unificó la exigencia de convivencia quinquenal). La opción 4 corresponde a un régimen anterior, no al vigente requisito de 50 semanas en los últimos tres años.",
     "b": "Arts. 46 y 47 Ley 100 de 1993 · Ley 797 de 2003 · CSJ Sala Laboral"
    },
    {
     "t": 3,
     "c": "Derecho Laboral",
     "af": "El juez puede declarar la existencia de un contrato de trabajo aunque las partes hayan denominado formalmente la relación como contrato de prestación de servicios.",
     "rz": "El artículo 53 de la Constitución consagra la primacía de la realidad sobre las formalidades establecidas por los sujetos de las relaciones laborales.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: el llamado «contrato realidad» es la aplicación directa del principio constitucional de primacía de la realidad, verificados los tres elementos del art. 23 del CST.",
     "b": "Art. 53 C.P. · Art. 23 CST"
    },
    {
     "t": 1,
     "c": "Derecho Laboral",
     "q": "El despido de un trabajador en situación de discapacidad o debilidad manifiesta por razones de salud, sin autorización de la oficina del Trabajo,",
     "o": [
      "es válido si se paga la indemnización legal por despido injusto",
      "se presume discriminatorio y es ineficaz, con derecho al reintegro y a la sanción de 180 días de salario",
      "solo genera una multa administrativa para el empleador",
      "es válido si el contrato era a término fijo"
     ],
     "a": 1,
     "e": "Conforme al art. 26 de la Ley 361 de 1997 y la jurisprudencia constitucional sobre estabilidad laboral reforzada, el despido sin autorización se presume motivado en la condición de salud y carece de eficacia, con reintegro y sanción de 180 días de salario.",
     "b": "Art. 26 Ley 361 de 1997 · Sentencia SU-049 de 2017"
    },
    {
     "t": 2,
     "c": "Derecho Laboral",
     "q": "Sobre la prescripción de los derechos laborales puede asegurarse que:",
     "s": [
      "Las acreencias laborales prescriben, por regla general, en cinco años",
      "La prescripción general en materia laboral es de un año",
      "El derecho a la pensión, en sí mismo considerado, prescribe en tres años",
      "Las acciones sobre derechos laborales prescriben por regla general en tres años, y el simple reclamo escrito del trabajador la interrumpe, por una sola vez, por un lapso igual"
     ],
     "a": 3,
     "e": "Solo es correcta la opción 4 (arts. 488-489 CST y 151 CPTSS). El derecho pensional como tal es imprescriptible; lo que prescribe son las mesadas no reclamadas (3 falsa).",
     "b": "Arts. 488 y 489 CST · Art. 151 CPTSS"
    },
    {
     "t": 3,
     "c": "Derecho Laboral",
     "af": "El ius variandi es una facultad absoluta del empleador para modificar unilateralmente las condiciones de trabajo.",
     "rz": "El ejercicio del ius variandi encuentra límites en el honor, la dignidad, la seguridad, los derechos mínimos del trabajador y sus condiciones personales, familiares y de salud.",
     "a": 3,
     "e": "La afirmación es falsa por lo que expresa la razón, que es verdadera: la facultad de variación es relativa y razonada; su ejercicio arbitrario puede vulnerar derechos fundamentales y ser controlado incluso por vía de tutela.",
     "b": "Art. 23 CST · Jurisprudencia constitucional y laboral"
    },
    {
     "t": 1,
     "c": "Derecho Laboral",
     "q": "Conforme al artículo 24 del CST, acreditada la prestación personal del servicio,",
     "o": [
      "el trabajador debe además probar la subordinación y el salario",
      "se presume la existencia del contrato de trabajo, y corresponde al beneficiario del servicio desvirtuar la subordinación",
      "se presume únicamente el pago del salario mínimo",
      "surge una relación legal y reglamentaria"
     ],
     "a": 1,
     "e": "La presunción del art. 24 del CST invierte la carga probatoria: probado el servicio personal, se presume el contrato de trabajo y es el demandado quien debe demostrar que la actividad se ejecutó con autonomía e independencia.",
     "b": "Art. 24 CST · Jurisprudencia CSJ Sala de Casación Laboral"
    },
    {
     "t": 2,
     "c": "Derecho Laboral",
     "q": "Son elementos esenciales del contrato de trabajo conforme al artículo 23 del CST:",
     "s": [
      "La actividad personal del trabajador",
      "La continuada subordinación o dependencia del trabajador respecto del empleador",
      "Un salario como retribución del servicio",
      "La exclusividad en la prestación del servicio a un solo empleador"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3: reunidos esos tres elementos, existe contrato de trabajo sin que deje de serlo por la denominación que se le dé. La exclusividad no es elemento esencial: solo obliga si se pacta.",
     "b": "Arts. 23 y 26 CST"
    },
    {
     "t": 1,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "El PRINCIPIO DE LA REALIDAD (primacía de la realidad sobre las formalidades), consagrado en el art. 53 de la Constitución, implica que:",
     "o": [
      "El juez debe atenerse a la denominación que las partes dieron al contrato",
      "Prevalecen los hechos y la conducta efectivamente desplegada sobre la forma o el nombre del contrato, de modo que un contrato de prestación de servicios que oculta una relación laboral se rige por el derecho del trabajo",
      "Solo aplica cuando el trabajador es un menor de edad",
      "Exige pacto escrito para tener efectos"
     ],
     "a": 1,
     "e": "El art. 53 C.P. y el 23 CST hacen prevalecer la realidad: verificados los tres elementos (actividad personal, subordinación y remuneración), existe contrato de trabajo aunque se le llame de otra forma. Es la herramienta central contra la tercerización y la informalidad que el docente subrayó.",
     "b": "C.P. art. 53 · CST arts. 22-24 · Clase Edgar Pérez"
    },
    {
     "t": 2,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "Son elementos esenciales del contrato de trabajo (art. 23 CST):",
     "s": [
      "La actividad personal del trabajador",
      "La continuada subordinación o dependencia respecto del empleador",
      "Un salario como retribución del servicio",
      "La existencia de un contrato escrito y solemne"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: prestación personal, subordinación y remuneración. La 4 es falsa — el contrato de trabajo puede ser verbal o escrito; la escritura no es elemento esencial (salvo excepciones como el contrato a término fijo, que exige escrito).",
     "b": "CST art. 23"
    },
    {
     "t": 3,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "af": "Los derechos ciertos e indiscutibles del trabajador son irrenunciables, de modo que una conciliación que los desconozca carece de validez",
     "rz": "el principio protector y el art. 53 constitucional impiden que la autonomía de la voluntad menoscabe las garantías mínimas del trabajador",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la irrenunciabilidad de los derechos ciertos e indiscutibles (art. 53 C.P., art. 14 CST) es núcleo del principio protector; solo los derechos inciertos y discutibles son transigibles o conciliables. El docente ilustró el riesgo con el trabajador que acepta menos de lo debido por necesidad.",
     "b": "C.P. art. 53 · CST arts. 14 y 15 · Clase Pérez"
    },
    {
     "t": 1,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "En materia de terminación del contrato sin justa causa, la consecuencia legal es:",
     "o": [
      "La reintegro forzoso en todos los casos",
      "El pago de la indemnización tarifada del art. 64 CST, según la modalidad y duración del contrato",
      "La nulidad del despido y el pago de salarios caídos indefinidos",
      "Una multa a favor del Ministerio del Trabajo"
     ],
     "a": 1,
     "e": "El despido sin justa causa da lugar a la indemnización del art. 64 CST (tarifada según sea contrato a término fijo, indefinido o por obra). El reintegro es excepcional (fueros, estabilidad reforzada). No existe reintegro automático general.",
     "b": "CST art. 64 · Clase Pérez"
    },
    {
     "t": 2,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "Gozan de estabilidad laboral reforzada, según la jurisprudencia constitucional:",
     "s": [
      "La mujer en estado de embarazo y lactancia (fuero de maternidad)",
      "La persona en situación de discapacidad o debilidad manifiesta por salud",
      "El trabajador aforado sindical",
      "Cualquier trabajador con contrato a término indefinido, por ese solo hecho"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: son supuestos de estabilidad reforzada que exigen autorización o levantamiento de fuero para el despido. La 4 es falsa: el contrato indefinido no confiere por sí mismo estabilidad reforzada; puede terminarse con justa causa o con indemnización.",
     "b": "C.P. arts. 13, 43, 53 · CST · Jurisprudencia C. Const."
    },
    {
     "t": 1,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "La Ley 2466 de 2025 (reforma laboral) introdujo, entre otros cambios, que la JORNADA NOCTURNA se cuenta a partir de:",
     "o": [
      "Las 10:00 p.m.",
      "Las 9:00 p.m.",
      "Las 7:00 p.m., con transición gradual",
      "Las 6:00 p.m."
     ],
     "a": 2,
     "e": "La reforma laboral redefinió el inicio del trabajo nocturno hacia las 7:00 p.m. (con implementación gradual), ampliando el recargo nocturno frente al esquema anterior. Dato normativo reciente de alto valor para el examen — verifica la fecha exacta de entrada en vigor de cada fase.",
     "b": "Ley 2466/2025 · Clase Pérez"
    },
    {
     "t": 3,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "af": "El salario en especie debe valorarse y no puede exceder el porcentaje legal del total del salario, debiendo el trabajador devengar siempre en dinero al menos el porcentaje mínimo legal",
     "rz": "la ley busca impedir que el pago en especie se convierta en un mecanismo para eludir garantías salariales y prestacionales",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el art. 129 CST limita el salario en especie (no más del 50% del total, y del 30% cuando se trata del salario mínimo), protegiendo el poder adquisitivo real — coherente con el principio protector expuesto en clase.",
     "b": "CST art. 129"
    },
    {
     "t": 1,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "Frente a la carga de la prueba en el proceso laboral, cuando el trabajador acredita la prestación personal del servicio:",
     "o": [
      "Debe además probar la subordinación con documento escrito",
      "Opera la presunción del art. 24 CST: se presume que toda relación de trabajo personal está regida por un contrato de trabajo, y corresponde al empleador desvirtuarla",
      "La carga se mantiene íntegra en el trabajador",
      "El juez no puede decretar pruebas de oficio"
     ],
     "a": 1,
     "e": "Art. 24 CST: probada la prestación personal del servicio, se presume la existencia del contrato de trabajo; el empresario debe desvirtuar la subordinación. Es la manifestación probatoria del principio protector — clave para resolver los casos de tercerización.",
     "b": "CST art. 24 · Clase Pérez"
    },
    {
     "t": 1,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "El principio IN DUBIO PRO OPERARIO (art. 53 C.P.) significa que:",
     "o": [
      "El trabajador siempre gana el proceso",
      "En caso de duda en la aplicación e interpretación de las fuentes formales de derecho, se prefiere la más favorable al trabajador, aplicada en su integridad",
      "El juez puede inventar derechos no consagrados en la ley",
      "Toda norma laboral se interpreta contra el empleador"
     ],
     "a": 1,
     "e": "Ante duda sobre cuál norma aplicar o cómo interpretarla, se opta por la más favorable al trabajador, tomada en su integridad (principio de favorabilidad / conglobamento). No autoriza crear derechos ni presumir hechos: opera sobre la interpretación de fuentes.",
     "b": "C.P. art. 53 · CST art. 21"
    },
    {
     "t": 2,
     "c": "Laboral Individual · Pérez Sanabria (ICDP)",
     "q": "Constituyen JUSTAS CAUSAS de terminación del contrato por parte del empleador (art. 62 CST) situaciones como:",
     "s": [
      "El engaño del trabajador mediante certificados falsos para su admisión",
      "Todo acto de violencia, injuria o grave indisciplina en que incurra el trabajador",
      "La deficiente rendición de estadísticas del despacho judicial",
      "La renuncia voluntaria del trabajador"
     ],
     "a": 2,
     "e": "Correctas 1 y 2 (art. 62-A CST). La 3 es un distractor ajeno a la relación laboral privada; la 4 es una forma de terminación por decisión del trabajador, no una justa causa del empleador. Bajo clave PGN, la combinación de las ciertas 1 y 3 no aplica: cuida la lectura — aquí la respuesta correcta sería la que agrupe solo 1 y 2, si estuviera; el ítem entrena el descarte del enunciado falso.",
     "b": "CST art. 62"
    },
    {
     "t": 1,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "q": "El docente dio una «pauta para acertar siempre» sobre competencia territorial laboral: NUNCA es juez competente el del domicilio del trabajador demandante por ese solo hecho. La regla general del art. 5 del C.P.T.S.S. fija la competencia en:",
     "o": [
      "El domicilio del demandante en todos los casos",
      "El lugar donde se prestó el servicio o el domicilio del demandado, a elección del demandante",
      "Exclusivamente el domicilio del demandado",
      "La sede principal de la empresa"
     ],
     "a": 1,
     "e": "El art. 5 del Código Procesal del Trabajo consagra el fuero: lugar de prestación del servicio o domicilio del demandado, a elección del actor. La pauta de descarte de clase: elimina de entrada las opciones ancladas en el mero domicilio del trabajador-demandante.",
     "b": "C.P.T.S.S. art. 5 · Clase Samir Bonett"
    },
    {
     "t": 3,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "af": "En el trabajo remoto o virtual desde el exterior puede no configurarse el fuero del «último lugar de prestación del servicio», quedando el del domicilio del demandado",
     "rz": "la estructura de competencia territorial del Código Procesal del Trabajo fue pensada sobre un esquema presencial que no previó plenamente la deslocalización del trabajo",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fue justamente la reflexión de clase — cuando la prestación se deslocaliza (extranjero, remoto), el fuero del lugar de prestación se torna problemático y cobra fuerza el del domicilio del demandado.",
     "b": "C.P.T.S.S. art. 5 · Clase Bonett"
    },
    {
     "t": 1,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "q": "El nuevo Código Procesal del Trabajo introduce el REPARTO NACIONAL, conforme al cual:",
     "o": [
      "Todo proceso laboral se tramita en Bogotá",
      "Los procesos que sean controversias jurídicas sin necesidad de práctica de pruebas podrán repartirse a cualquier juez o tribunal laboral del país, atendiendo al equilibrio de cargas y tramitándose virtualmente hasta su culminación",
      "Se elimina la competencia territorial por completo para todos los procesos",
      "El reparto lo decide el demandante libremente"
     ],
     "a": 1,
     "e": "El parágrafo sobre reparto nacional permite distribuir procesos de puro derecho (sin pruebas) a cualquier despacho laboral del país según las estadísticas de carga del Consejo Superior y los seccionales, con trámite virtual. El docente advirtió que su operatividad depende de la reglamentación del Consejo Superior de la Judicatura.",
     "b": "Nuevo C.P.T. · Clase Bonett"
    },
    {
     "t": 1,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "q": "El PRINCIPIO DE GRATUIDAD en el proceso del trabajo implica que:",
     "o": [
      "El trabajador debe pagar arancel judicial reducido",
      "La actuación en la jurisdicción laboral no causa erogación alguna para las partes por concepto del servicio de justicia",
      "Solo el empleador asume costos",
      "La gratuidad depende de la cuantía"
     ],
     "a": 1,
     "e": "La gratuidad (art. 39 C.P.T.S.S.) es principio estructural del proceso laboral: se busca no imponer barreras económicas al acceso, dada la posición del trabajador. Distinto de las costas, que pueden imponerse a la parte vencida.",
     "b": "C.P.T.S.S. art. 39"
    },
    {
     "t": 2,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "q": "Caracterizan al proceso ordinario laboral colombiano:",
     "s": [
      "La oralidad y concentración en audiencias",
      "La libre apreciación de la prueba conforme a la sana crítica, sin sujeción a tarifa legal",
      "La facultad y el deber del juez de decretar pruebas de oficio para el esclarecimiento de la verdad",
      "La imposibilidad de conciliar por versar sobre derechos laborales"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (arts. 42, 61 y 54 C.P.T.S.S.): oralidad, libre convicción y pruebas de oficio son rasgos definitorios. La 4 es falsa: los derechos inciertos y discutibles SÍ son conciliables; la conciliación es incluso etapa obligatoria (audiencia del art. 77).",
     "b": "C.P.T.S.S. arts. 42, 54, 61, 77"
    },
    {
     "t": 1,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "q": "La técnica de resolver por EXCLUSIÓN que enseñó el docente sirve para el examen porque:",
     "o": [
      "Permite adivinar sin estudiar",
      "Cuando no se domina la respuesta directa, descartar las opciones claramente erróneas (p. ej., las ancladas en el domicilio del demandante) aumenta la probabilidad de acertar la correcta",
      "Garantiza siempre la respuesta correcta",
      "Solo funciona en preguntas de competencia"
     ],
     "a": 1,
     "e": "Es una habilidad metodológica: identificar y eliminar los distractores que contradicen una regla firme reduce el universo de opciones. El docente la ilustró con la competencia territorial, pero aplica a todo el examen — habilidad transversal valiosa.",
     "b": "Clase Bonett · Metodología PGN"
    },
    {
     "t": 3,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "af": "En segunda instancia el reparto nacional también puede operar bajo las disposiciones del parágrafo respectivo",
     "rz": "la finalidad de equilibrar cargas y agilizar la resolución de controversias de puro derecho no se agota en la primera instancia",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el propio texto extiende la posibilidad de reparto nacional a la segunda instancia para controversias jurídicas sin pruebas, coherente con el objetivo de descongestión y equilibrio de cargas.",
     "b": "Nuevo C.P.T. · Clase Bonett"
    },
    {
     "t": 1,
     "c": "Proceso Laboral · Bonett Ortiz (ICDP)",
     "q": "La primera audiencia del proceso ordinario laboral (art. 77 C.P.T.S.S.) es de:",
     "o": [
      "Solo alegatos y sentencia",
      "Conciliación, decisión de excepciones previas, saneamiento y fijación del litigio",
      "Únicamente práctica de pruebas",
      "Lectura de la demanda"
     ],
     "a": 1,
     "e": "La audiencia del art. 77 concentra conciliación obligatoria, resolución de excepciones previas, saneamiento del proceso y fijación del litigio. Es pieza clave de la oralidad y la concentración laborales.",
     "b": "C.P.T.S.S. art. 77"
    },
    {
     "t": 1,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "En la SUSTITUCIÓN PENSIONAL, la tesis jurisprudencial vigente expuesta en clase reconoce el derecho, tratándose de compañero o compañera permanente, a quien acredite:",
     "o": [
      "Convivencia con el causante durante los últimos 5 años anteriores a la muerte",
      "Cualquier convivencia, sin importar el tiempo",
      "Solo el vínculo matrimonial vigente",
      "Haber dependido económicamente sin convivencia"
     ],
     "a": 0,
     "e": "La regla: para el compañero(a) permanente, convivencia con el causante durante los últimos 5 años anteriores al fallecimiento; para el cónyuge con sociedad conyugal vigente, 5 años en cualquier tiempo. Este es el criterio que dirime los conflictos entre beneficiarios que el docente ilustró con casos reales.",
     "b": "Ley 100/1993 art. 47 · Jurisprudencia · Clase Carlos Prieto"
    },
    {
     "t": 2,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "Son prestaciones del Sistema General de Pensiones:",
     "s": [
      "La pensión de vejez",
      "La pensión de invalidez de origen común",
      "La pensión de sobrevivientes (y la sustitución pensional)",
      "El auxilio de cesantía"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — las tres contingencias del sistema pensional (vejez, invalidez, muerte). La 4 es falsa: la cesantía es una prestación social a cargo del empleador, no una pensión del SGP.",
     "b": "Ley 100/1993 · CST"
    },
    {
     "t": 1,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "La Ley 2381 de 2024 (reforma pensional) estructura el sistema de protección para la vejez sobre un modelo de:",
     "o": [
      "Un único régimen de ahorro individual",
      "PILARES (solidario, semicontributivo, contributivo y de ahorro voluntario), con un componente de prima media y otro complementario de ahorro individual",
      "La eliminación de Colpensiones",
      "La capitalización privada obligatoria total"
     ],
     "a": 1,
     "e": "La reforma adopta el esquema de pilares (solidario, semicontributivo, contributivo con un umbral en prima media, y ahorro voluntario), integrando administración pública y privada por tramos de ingreso. Dato normativo reciente de alto valor — confirma vigencia y régimen de transición.",
     "b": "Ley 2381/2024 · Clase Prieto"
    },
    {
     "t": 3,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "af": "Cuando concurren cónyuge y compañero(a) permanente con convivencias simultáneas, la pensión de sobrevivientes puede dividirse en proporción al tiempo de convivencia con el causante",
     "rz": "la jurisprudencia ha privilegiado el criterio material de convivencia efectiva sobre el mero vínculo formal para distribuir el derecho",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: ante convivencias simultáneas o sucesivas, la Corte ha admitido la distribución proporcional al tiempo de convivencia, dando primacía a la convivencia real — precisamente los «cuentos» de sustitución que narró el docente.",
     "b": "Ley 100/1993 art. 47 · Jurisprudencia CSJ y C. Const. · Clase Prieto"
    },
    {
     "t": 1,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "La pensión de INVALIDEZ de origen común exige, por regla general, acreditar una pérdida de capacidad laboral igual o superior al:",
     "o": [
      "25%",
      "50%",
      "60% (y un mínimo de semanas cotizadas en un período determinado)",
      "75%"
     ],
     "a": 2,
     "e": "Se requiere PCL igual o superior al 50% para calificar como inválido; el derecho a la pensión exige además haber cotizado un mínimo de semanas (generalmente 50 en los 3 años anteriores a la estructuración). La cifra del 50% de PCL es el umbral de invalidez; el 60% referido corresponde a invalidez «severa» en ciertos efectos — verifica el supuesto exacto de la pregunta.",
     "b": "Ley 100/1993 arts. 38-39"
    },
    {
     "t": 1,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "El principio de que el juez de seguridad social debe entender que «detrás del expediente hay vida», enfatizado en clase, se traduce jurídicamente en:",
     "o": [
      "Fallar siempre a favor del solicitante",
      "Aplicar los principios de la seguridad social (universalidad, solidaridad, favorabilidad) y valorar la realidad de la convivencia y la dependencia, más allá del formalismo documental",
      "Ignorar los requisitos legales",
      "Resolver por equidad pura sin norma"
     ],
     "a": 1,
     "e": "La invitación humanística del docente tiene anclaje normativo: los principios del art. 48 C.P. y de la Ley 100 orientan al juez a interpretar los requisitos a la luz de la finalidad protectora del sistema, valorando la realidad material — sin renunciar a la legalidad.",
     "b": "C.P. art. 48 · Ley 100/1993 · Clase Prieto"
    },
    {
     "t": 2,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "Son principios constitucionales del servicio público de seguridad social (art. 48 C.P.):",
     "s": [
      "Eficiencia",
      "Universalidad",
      "Solidaridad",
      "Gratuidad absoluta en todos los regímenes"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 — eficiencia, universalidad y solidaridad son los principios expresos del art. 48. La 4 es falsa: el sistema es contributivo en su componente principal; no hay gratuidad absoluta general.",
     "b": "C.P. art. 48"
    },
    {
     "t": 1,
     "c": "Seguridad Social · Prieto Monroy (ICDP)",
     "q": "La CONDICIÓN MÁS BENEFICIOSA en materia pensional permite que:",
     "o": [
      "Se apliquen siempre las normas vigentes al momento del fallo",
      "Se aplique una norma anterior más favorable, ya derogada, cuando el afiliado consolidó una expectativa legítima bajo su vigencia, en supuestos de pensión de invalidez o sobrevivientes",
      "Se ignore el régimen de transición",
      "El juez fije libremente el monto"
     ],
     "a": 1,
     "e": "La condición más beneficiosa, de construcción jurisprudencial, protege expectativas legítimas: permite acudir a la norma derogada inmediatamente anterior cuando el afiliado cumplió sus densidades de cotización bajo ella, evitando la desprotección por el tránsito normativo — típico en invalidez y sobrevivientes.",
     "b": "Jurisprudencia CSJ y C. Const. · Clase Prieto"
    }
   ]
  },
  {
   "id": "teoria",
   "numero": "T6",
   "fecha": "Tema",
   "titulo": "Filosofía, Argumentación y Dogmática Jurídica",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Kelsen, Hart, Dworkin, Alexy, Radbruch, Ferrajoli, antinomias, textura abierta y teoría de la argumentación aplicada a la función judicial. Incluye Argumentación Jurídica (Dr. Daniel Sarmiento): justificación interna/externa, falacias y sesgos cognitivos.",
   "preguntas": [
    {
     "t": 3,
     "c": "Filosofía del Derecho",
     "af": "Para Kelsen, la norma fundante básica (Grundnorm) es una norma positiva puesta por el constituyente originario.",
     "rz": "En la Teoría Pura, la validez de cada norma deriva de otra superior en la estructura escalonada, hasta llegar a un presupuesto lógico-trascendental del conocimiento jurídico que no es una norma puesta sino supuesta.",
     "a": 3,
     "e": "La afirmación es falsa: la Grundnorm no es una norma positiva, sino una hipótesis presupuesta por la ciencia jurídica. La razón es verdadera y describe correctamente la construcción escalonada (Stufenbau).",
     "b": "Kelsen, Teoría Pura del Derecho · Módulo EJRLB Filosofía del Derecho"
    },
    {
     "t": 2,
     "c": "Filosofía del Derecho",
     "q": "Respecto de la teoría de H.L.A. Hart puede afirmarse que:",
     "s": [
      "La regla de reconocimiento es una regla secundaria que suministra los criterios de identificación del derecho válido",
      "La regla de reconocimiento deriva su validez de la norma fundante básica kelseniana",
      "La textura abierta del lenguaje jurídico genera casos de penumbra en los que el juez ejerce discrecionalidad",
      "El punto de vista interno corresponde al observador externo que solo registra regularidades de conducta"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3. La regla de reconocimiento no deriva de la Grundnorm: es una práctica social cuya existencia es una cuestión de hecho (2 falsa). El punto de vista interno es el del participante que acepta las reglas como pautas de conducta, no el del observador externo (4 falsa).",
     "b": "Hart, El Concepto de Derecho"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho",
     "q": "La denominada «fórmula de Radbruch» sostiene que",
     "o": [
      "toda ley positiva debe obedecerse incondicionalmente por razones de seguridad jurídica",
      "cuando la contradicción entre la ley positiva y la justicia alcanza una medida insoportable, la ley, como «derecho injusto», debe ceder ante la justicia",
      "el derecho y la moral son sistemas normativos totalmente independientes y sin conexión posible",
      "la justicia de la ley depende exclusivamente de su eficacia social"
     ],
     "a": 1,
     "e": "Tras la experiencia del nacionalsocialismo, Radbruch sostuvo que la seguridad jurídica cede cuando la injusticia de la ley positiva es extrema e insoportable, e incluso que la norma que ni siquiera pretende la justicia carece de naturaleza jurídica.",
     "b": "Radbruch, Arbitrariedad legal y derecho supralegal (1946)"
    },
    {
     "t": 2,
     "c": "Filosofía del Derecho",
     "q": "Respecto de la teoría de Ronald Dworkin puede afirmarse que:",
     "s": [
      "Los principios poseen una dimensión de peso o importancia de la que carecen las reglas",
      "Las reglas se aplican a la manera del «todo o nada»",
      "En los casos difíciles el juez no crea derecho con discrecionalidad fuerte, pues los principios ofrecen una respuesta correcta",
      "El derecho válido se identifica exclusivamente mediante un test de pedigrí u origen"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3, tesis centrales de «Los derechos en serio». La opción 4 es la tesis positivista que Dworkin ataca: precisamente porque los principios no se identifican por su pedigrí, la regla de reconocimiento resulta insuficiente.",
     "b": "Dworkin, Taking Rights Seriously · Módulo EJRLB Argumentación Judicial"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho",
     "af": "En la teoría de Alexy, las colisiones entre principios se resuelven mediante ponderación, estableciendo relaciones de precedencia condicionada, y no mediante la declaración de invalidez de uno de ellos.",
     "rz": "Los principios son mandatos de optimización que ordenan que algo se realice en la mayor medida posible dentro de las posibilidades jurídicas y fácticas existentes.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: como los principios admiten cumplimiento gradual, su colisión no se resuelve en el plano de la validez (propio de las reglas) sino en el del peso, según las circunstancias del caso.",
     "b": "Alexy, Teoría de los Derechos Fundamentales"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho",
     "q": "Frente a una antinomia entre una norma superior anterior y una norma inferior posterior (antinomia de segundo grado entre los criterios jerárquico y cronológico), la solución aceptada es que",
     "o": [
      "prevalece la norma posterior por el criterio cronológico",
      "prevalece la norma superior anterior, pues el criterio jerárquico prima sobre el cronológico",
      "ambas normas se invalidan recíprocamente",
      "el juez elige libremente la norma aplicable"
     ],
     "a": 1,
     "e": "En los conflictos entre criterios, el jerárquico (lex superior) prevalece sobre el cronológico (lex posterior): la norma inferior posterior no puede derogar la superior anterior.",
     "b": "Bobbio, Teoría General del Derecho"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho",
     "af": "Según Norberto Bobbio, es posible adoptar el positivismo jurídico como enfoque metodológico sin comprometerse con el positivismo ideológico.",
     "rz": "El positivismo ideológico sostiene que el derecho, por el solo hecho de ser positivo, es justo y debe ser obedecido incondicionalmente, tesis que no se sigue de estudiar el derecho tal como es.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: Bobbio distingue el positivismo como modo de acercarse al estudio del derecho (describir el derecho que es), como teoría y como ideología; aceptar el primero no implica la adhesión valorativa del último.",
     "b": "Bobbio, El positivismo jurídico"
    },
    {
     "t": 2,
     "c": "Dogmática Jurídica",
     "q": "En materia de lagunas normativas y su integración es cierto que:",
     "s": [
      "La analogía legis extiende la regla prevista para un supuesto específico a un caso semejante no regulado",
      "La analogía iuris acude a los principios generales que se inducen del conjunto del ordenamiento",
      "El artículo 8º de la Ley 153 de 1887 ordena aplicar las leyes que regulen casos o materias semejantes y, en su defecto, la doctrina constitucional y las reglas generales de derecho",
      "En materia penal la analogía procede in malam partem cuando la gravedad del caso lo exige"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3. La opción 4 es inadmisible: el principio de legalidad estricta solo tolera la analogía in bonam partem en materia penal (art. 6º C.P. y art. 6º Ley 599 de 2000).",
     "b": "Ley 153 de 1887, art. 8º · Art. 6º Ley 599 de 2000"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho",
     "q": "Para el realismo jurídico de Alf Ross, afirmar que una norma es «derecho vigente» significa que",
     "o": [
      "fue promulgada conforme a la norma fundante básica",
      "es socialmente eficaz entre los ciudadanos, con independencia de los jueces",
      "constituye una directiva que con probabilidad será aplicada por los tribunales, porque estos la viven como socialmente obligatoria",
      "es intrínsecamente justa según la conciencia jurídica popular"
     ],
     "a": 2,
     "e": "Ross traduce la vigencia a un enunciado de probabilidad sobre el comportamiento judicial futuro: el derecho vigente es el conjunto de directivas que previsiblemente operarán en las decisiones de los tribunales por ser sentidas como vinculantes.",
     "b": "Ross, Sobre el derecho y la justicia"
    },
    {
     "t": 2,
     "c": "Dogmática Jurídica",
     "q": "Sobre la justificación de las decisiones judiciales puede afirmarse que:",
     "s": [
      "La justificación interna atañe a la validez lógica de la inferencia entre las premisas y la conclusión",
      "La justificación externa se satisface con la sola corrección formal del silogismo judicial",
      "La justificación externa exige aportar razones sobre la corrección de la premisa normativa y de la premisa fáctica",
      "En los casos fáciles la justificación externa resulta lógicamente imposible"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3 (Wróblewski, MacCormick, Alexy). La justificación externa es precisamente lo que excede al silogismo (2 falsa) y es posible —y debida— también en los casos fáciles, aunque sea menos exigente (4 falsa).",
     "b": "Módulo EJRLB Argumentación Judicial · Wróblewski"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho",
     "af": "En el garantismo de Ferrajoli, una norma puede estar vigente y, sin embargo, ser inválida.",
     "rz": "Para Ferrajoli la validez exige la coherencia sustancial de la norma con los contenidos de las normas superiores —especialmente los derechos fundamentales—, y no solo la observancia del procedimiento formal de producción.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: la distinción entre vigencia (existencia formal) y validez (compatibilidad sustancial) es la base de la crítica garantista al paleopositivismo y del papel del juez como garante de los derechos.",
     "b": "Ferrajoli, Derecho y razón"
    },
    {
     "t": 1,
     "c": "Dogmática Jurídica",
     "q": "La distinción entre «disposición» y «norma» significa que",
     "o": [
      "ambas expresiones son sinónimas en la teoría del derecho",
      "la disposición es el enunciado lingüístico del texto legal y la norma es el significado que la interpretación le atribuye, pudiendo una disposición expresar varias normas",
      "la norma es el texto escrito y la disposición su interpretación",
      "solo las disposiciones constitucionales contienen normas"
     ],
     "a": 1,
     "e": "La distinción (Crisafulli, Guastini) explica, entre otras cosas, las sentencias interpretativas o condicionadas: la Corte expulsa una de las normas (significados) manteniendo la disposición (texto).",
     "b": "Guastini, Interpretar y argumentar · Jurisprudencia sobre sentencias condicionadas"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho",
     "q": "La tesis hartiana de la «textura abierta» del derecho sostiene que",
     "o": [
      "todas las normas jurídicas son radicalmente indeterminadas",
      "los términos clasificatorios generales poseen un núcleo de significado claro y una zona de penumbra, en la cual el juez debe ejercer discrecionalidad",
      "la indeterminación del derecho se elimina con una buena técnica legislativa",
      "solo el lenguaje constitucional padece indeterminación"
     ],
     "a": 1,
     "e": "Hart toma de Waismann la idea de open texture: ni el precedente ni la legislación eliminan la penumbra de los términos generales, de modo que en los casos marginales el juez completa el derecho; sin que ello implique, como en el escepticismo extremo, que todo caso sea indeterminado.",
     "b": "Hart, El Concepto de Derecho, cap. VII"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho",
     "af": "Según Dworkin, en los casos difíciles el juez crea derecho nuevo ejerciendo una discrecionalidad en sentido fuerte.",
     "rz": "Para Dworkin, los principios jurídicos vinculan al juez incluso allí donde las reglas no ofrecen respuesta, por lo que existe, en principio, una única respuesta correcta que el juez debe descubrir.",
     "a": 3,
     "e": "La afirmación es falsa: describe la posición de Hart que Dworkin combate. La razón es verdadera y expresa la tesis dworkiniana de la respuesta correcta y del juez Hércules como aplicador —no creador— del derecho.",
     "b": "Dworkin, Los derechos en serio"
    },
    {
     "t": 2,
     "c": "Dogmática Jurídica",
     "q": "Sobre los conceptos de validez, vigencia y eficacia puede afirmarse que:",
     "s": [
      "La validez alude a la pertenencia de la norma al ordenamiento conforme a sus criterios de producción",
      "La eficacia social es condición necesaria y suficiente de la validez de cada norma individualmente considerada",
      "Una norma puede ser válida y, no obstante, carecer de eficacia social",
      "Para Kelsen, la eficacia general del ordenamiento es jurídicamente irrelevante para la validez"
     ],
     "a": 1,
     "e": "Son correctas 1 y 3. En Kelsen la eficacia no es fundamento de validez de cada norma (2 falsa), pero la eficacia general del ordenamiento sí es condición —conditio sine qua non, no per quam— de su validez, por lo que tampoco es irrelevante (4 falsa).",
     "b": "Kelsen, Teoría Pura del Derecho · Módulo EJRLB Filosofía del Derecho"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho",
     "af": "La «pretensión de corrección» formulada por Alexy sustenta una conexión conceptual necesaria entre el derecho y la moral.",
     "rz": "Todo sistema jurídico y todo acto jurídico institucional formulan, al menos implícitamente, una pretensión de ser correctos o justos, cuya negación explícita resultaría performativamente contradictoria.",
     "a": 0,
     "e": "Ambas son verdaderas y la razón explica la afirmación: del argumento de la pretensión de corrección deriva Alexy su no positivismo moderado, junto con el argumento de la injusticia (fórmula de Radbruch) y el de los principios.",
     "b": "Alexy, El concepto y la validez del derecho"
    },
    {
     "t": 2,
     "c": "Dogmática Jurídica",
     "q": "Sobre los criterios de solución de antinomias normativas es cierto que:",
     "s": [
      "El criterio cronológico prevalece siempre sobre el jerárquico",
      "La ley general posterior deroga, automáticamente y en todos los casos, la ley especial anterior",
      "Las antinomias solo pueden presentarse entre normas de idéntica jerarquía",
      "En el conflicto entre el criterio jerárquico y el cronológico prevalece el jerárquico: la norma superior anterior prima sobre la inferior posterior"
     ],
     "a": 3,
     "e": "Solo es correcta la opción 4. El jerárquico prima sobre el cronológico (1 falsa); conforme a la Ley 57 de 1887 y a la doctrina, la especialidad resiste en principio a la ley general posterior, salvo voluntad derogatoria clara (2 falsa); y las antinomias pueden darse entre niveles distintos (3 falsa).",
     "b": "Bobbio, Teoría General del Derecho · Leyes 57 y 153 de 1887"
    },
    {
     "t": 1,
     "c": "Dogmática Jurídica",
     "q": "El aporte central del finalismo de Welzel a la teoría del delito consistió en",
     "o": [
      "ubicar el dolo y la culpa como formas de la culpabilidad",
      "trasladar el dolo y la culpa de la culpabilidad al tipo, como consecuencia del concepto ontológico de acción final",
      "suprimir la categoría de la antijuridicidad",
      "negar toda relevancia a la voluntad en la acción"
     ],
     "a": 1,
     "e": "Para el finalismo la acción humana es ejercicio de actividad final; por ello el dolo pertenece al tipo subjetivo y la culpabilidad queda como puro juicio de reproche (conciencia de antijuridicidad, exigibilidad), estructura que influyó decisivamente en la dogmática y en el Código Penal de 2000.",
     "b": "Welzel, Derecho Penal Alemán · Dogmática de la Ley 599 de 2000"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "q": "En el caso analizado en clase, la Procuraduría rechazó el acceso a la justicia por no haberse agotado un requisito de procedibilidad, aplicando la norma en su tenor literal; el Consejo de Estado corrigió esa decisión invocando la prevalencia del derecho de acceso a la administración de justicia. La postura de la Procuraduría refleja el:",
     "o": [
      "Iusnaturalismo racionalista",
      "Positivismo jurídico (a la manera de Kelsen): aplicación estricta de la norma como condición del sistema",
      "Realismo jurídico norteamericano",
      "Constitucionalismo principialista de Alexy"
     ],
     "a": 1,
     "e": "La aplicación literal del requisito, desatendiendo consideraciones sustanciales, ejemplifica el positivismo kelseniano: la validez y aplicación de la norma como dato del sistema. La corrección del Consejo de Estado, en cambio, opera desde la prevalencia de principios constitucionales (acceso a la justicia, art. 228 y 229 C.P.).",
     "b": "Kelsen · C.P. arts. 228-229 · Clase Edgar Garzón"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "af": "Para Kelsen, la validez de una norma no depende de su justicia o de su contenido moral, sino de haber sido creada conforme al procedimiento previsto por una norma superior",
     "rz": "en la Teoría Pura del Derecho la validez se explica por la estructura escalonada del ordenamiento, cuyo vértice es la norma hipotética fundamental",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: Kelsen separa derecho y moral; la validez es intrasistemática (Stufenbau), y la Grundnorm cierra la cadena de validez. Base teórica del positivismo que el docente contrastó con las posturas principialistas.",
     "b": "Kelsen, Teoría Pura del Derecho · Clase Garzón"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "q": "La tesis de H.L.A. Hart sobre la «textura abierta» del derecho sostiene que:",
     "o": [
      "Todas las normas son siempre indeterminadas",
      "El lenguaje jurídico tiene un núcleo de significado claro y una zona de penumbra donde el juez ejerce discrecionalidad para resolver casos difíciles",
      "El juez nunca crea derecho",
      "El derecho se reduce a la moral"
     ],
     "a": 1,
     "e": "Hart: las reglas, por el lenguaje, tienen casos claros (núcleo) y casos dudosos (penumbra); en estos el juez decide con discrecionalidad. Frente a esto, Dworkin objetará que aun en casos difíciles hay respuesta correcta vía principios.",
     "b": "Hart, El Concepto de Derecho · Clase Garzón"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "af": "Para Dworkin, en los casos difíciles el juez no ejerce discrecionalidad fuerte, sino que debe hallar la respuesta correcta integrando reglas y principios",
     "rz": "el derecho no se compone solo de reglas aplicables por todo o nada, sino también de principios que operan con una dimensión de peso",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: Dworkin distingue reglas (todo-o-nada) de principios (dimensión de peso) y, contra Hart, niega la discrecionalidad fuerte, postulando la «única respuesta correcta» (el juez Hércules). Contraste medular de la clase.",
     "b": "Dworkin, Los Derechos en Serio · Clase Garzón"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "q": "La «fórmula de Radbruch» resuelve la tensión entre seguridad jurídica y justicia estableciendo que:",
     "o": [
      "La ley siempre prevalece sobre la justicia",
      "La injusticia extrema no es derecho: la ley positiva debe ceder ante la justicia cuando su contradicción con ella alcanza una medida intolerable",
      "La justicia carece de relevancia jurídica",
      "El juez debe aplicar la ley aunque sea genocida"
     ],
     "a": 1,
     "e": "Radbruch: normalmente prima la seguridad (ley positiva), pero cuando la ley es «intolerablemente injusta» deja de ser derecho válido. Fórmula clave en el tránsito del positivismo hacia posturas que reincorporan la justicia — muy usada tras regímenes totalitarios.",
     "b": "Radbruch, Arbitrariedad legal y derecho supralegal · Clase Garzón"
    },
    {
     "t": 2,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "q": "Sobre la teoría de los principios de Robert Alexy son ciertas:",
     "s": [
      "Los principios son mandatos de optimización, que ordenan realizar algo en la mayor medida posible según las posibilidades fácticas y jurídicas",
      "La colisión de principios se resuelve mediante ponderación",
      "La ley de la ponderación relaciona el grado de afectación de un principio con la importancia de satisfacer el otro",
      "Las reglas también se aplican por ponderación, igual que los principios"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: para Alexy los principios son mandatos de optimización y su colisión se resuelve ponderando (test de proporcionalidad). La 4 es falsa: las reglas se aplican por subsunción (todo-o-nada), no por ponderación — distinción esencial reglas/principios.",
     "b": "Alexy, Teoría de los Derechos Fundamentales · Clase Garzón"
    },
    {
     "t": 1,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "q": "El principio de proporcionalidad, herramienta central del control constitucional contemporáneo, se compone de los subprincipios de:",
     "o": [
      "Legalidad, publicidad y motivación",
      "Idoneidad, necesidad y proporcionalidad en sentido estricto (ponderación)",
      "Oralidad, inmediación y concentración",
      "Buena fe, confianza legítima y seguridad"
     ],
     "a": 1,
     "e": "Los tres subprincipios: idoneidad (la medida sirve al fin), necesidad (no hay medio menos lesivo igualmente eficaz) y proporcionalidad en sentido estricto (ponderación costo-beneficio entre principios). Es la estructura del juicio que aplica la Corte Constitucional.",
     "b": "Alexy · Jurisprudencia C. Const. · Clase Garzón"
    },
    {
     "t": 3,
     "c": "Filosofía del Derecho · Garzón Buenaventura (ICDP)",
     "af": "La decisión judicial que sacrifica el derecho sustancial en aras de un rigorismo formal puede ser reprochada desde la filosofía del derecho contemporánea",
     "rz": "tanto el principialismo como el propio artículo 228 de la Constitución subordinan las formas a la efectividad del derecho material",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la crítica al formalismo (caso de la Procuraduría en clase) se apoya en el principialismo y en el mandato del art. 228 C.P. de prevalencia del derecho sustancial — puente entre la teoría y la práctica judicial.",
     "b": "C.P. art. 228 · Clase Garzón"
    },
    {
     "t": 1,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "q": "En la teoría estándar de la argumentación jurídica (Atienza), la JUSTIFICACIÓN INTERNA de una decisión se refiere a:",
     "o": [
      "La corrección material de las premisas",
      "La validez lógica de la inferencia: que la conclusión se siga de las premisas (normativa y fáctica) conforme a las reglas de la lógica",
      "La motivación política del fallo",
      "La bondad moral del juez"
     ],
     "a": 1,
     "e": "La justificación interna atiende a la coherencia lógica entre premisas y conclusión (subsunción válida). La justificación externa, en cambio, evalúa la corrección o solidez de las propias premisas (por qué esa norma, por qué esos hechos). Distinción central de Wróblewski recogida por Atienza.",
     "b": "Atienza, Curso de Argumentación Jurídica · Clase Daniel Sarmiento"
    },
    {
     "t": 1,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "q": "La JUSTIFICACIÓN EXTERNA de una decisión judicial se ocupa de:",
     "o": [
      "La mera concatenación silogística",
      "La fundamentación de las premisas mismas: la elección e interpretación de la norma aplicable y la valoración de la prueba que sustenta la premisa fáctica",
      "La redacción gramatical de la sentencia",
      "El cumplimiento de plazos procesales"
     ],
     "a": 1,
     "e": "La justificación externa justifica las premisas: por qué esa norma y esa interpretación (premisa normativa) y por qué se tienen por probados esos hechos (premisa fáctica). Es donde se juega la calidad argumentativa real de la motivación.",
     "b": "Atienza · Clase Sarmiento"
    },
    {
     "t": 3,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "af": "Una decisión puede ser lógicamente válida (justificada internamente) y, sin embargo, incorrecta o injusta",
     "rz": "la validez lógica solo garantiza que la conclusión se sigue de las premisas, no que las premisas sean verdaderas, adecuadas o justas",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: un silogismo impecable a partir de una premisa normativa mal elegida o de hechos mal probados produce una conclusión válida pero incorrecta. Por eso la justificación externa es indispensable — idea nuclear de la clase.",
     "b": "Atienza · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "q": "Una FALACIA (Atienza, La guerra de las falacias) es:",
     "o": [
      "Todo argumento con el que no estamos de acuerdo",
      "Un argumento que parece válido o correcto pero no lo es, y que puede resultar persuasivo pese a su incorrección lógica o material",
      "Cualquier error gramatical",
      "Una premisa verdadera mal ubicada"
     ],
     "a": 1,
     "e": "La falacia es un argumento incorrecto con apariencia de corrección, capaz de persuadir indebidamente. Distinguir falacias formales (fallo en la estructura lógica) de las informales (ambigüedad, apelaciones indebidas) es destreza clave del juez para no ser inducido a error ni incurrir en ellas.",
     "b": "Atienza, La guerra de las falacias · Clase Sarmiento"
    },
    {
     "t": 2,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "q": "Son ejemplos de falacias informales relevantes en el razonamiento judicial:",
     "s": [
      "Ad hominem (atacar a la persona en lugar del argumento)",
      "Ad verecundiam mal empleada (apelación indebida a la autoridad)",
      "Petición de principio (dar por probado lo que se debe demostrar)",
      "Modus ponens (afirmar el antecedente para inferir el consecuente)"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: ad hominem, apelación indebida a la autoridad y petición de principio son falacias. La 4 es falsa: el modus ponens es una forma de inferencia VÁLIDA, no una falacia — distractor típico para quien confunde forma válida con falacia.",
     "b": "Atienza · Lógica · Clase Sarmiento"
    },
    {
     "t": 3,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "af": "Los SESGOS COGNITIVOS pueden afectar la imparcialidad y la calidad de la decisión judicial aun en jueces de buena fe",
     "rz": "heurísticos como el anclaje, la confirmación o la disponibilidad operan de forma no consciente en la valoración de la prueba y la construcción de las premisas",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la literatura sobre sesgos (Kahneman; Kohan en el módulo) muestra que anclaje, sesgo de confirmación y heurística de disponibilidad distorsionan juicios sin intención — de ahí la importancia de protocolos, motivación explícita y autocrítica.",
     "b": "Kohan, Sesgos cognitivos · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "q": "El SESGO DE CONFIRMACIÓN, especialmente peligroso en la valoración probatoria, consiste en:",
     "o": [
      "Confirmar la identidad de los testigos",
      "La tendencia a buscar, interpretar y recordar la información de modo que confirme las hipótesis o creencias previas del juzgador, descartando la evidencia en contrario",
      "La obligación de confirmar las notificaciones",
      "Un método válido de análisis probatorio"
     ],
     "a": 1,
     "e": "El sesgo de confirmación lleva a sobrevalorar lo que respalda la hipótesis inicial y a minimizar lo que la contradice — grave en la prueba, donde el juez debe mantener apertura y someter su hipótesis a refutación. Conocerlo es el primer paso para contrarrestarlo.",
     "b": "Kohan · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Argumentación Jurídica · Sarmiento (ICDP)",
     "q": "El marco dentro del cual el juez despliega su creatividad argumentativa —según la síntesis del docente— está dado por:",
     "o": [
      "La libre convicción sin límites",
      "La Constitución y la ley, el debido proceso y la tutela jurisdiccional efectiva, dentro de los cuales el razonamiento puede ser dinámico y creativo",
      "Las preferencias personales del juez",
      "Únicamente el precedente vertical"
     ],
     "a": 1,
     "e": "El docente insistió: las reglas del juego son la Constitución, la ley, el debido proceso y la tutela judicial efectiva; dentro de ese marco, el jurista puede —y debe— argumentar con creatividad y rigor. Libertad argumentativa no es arbitrariedad: es razonamiento justificado dentro del ordenamiento.",
     "b": "C.P. arts. 29, 228, 229 · Clase Sarmiento"
    }
   ]
  },
  {
   "id": "penal",
   "numero": "T7",
   "fecha": "Tema",
   "titulo": "Derecho Penal y Proceso Penal",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Teoría del delito (conducta, tipicidad, antijuridicidad, culpabilidad), causales de ausencia de responsabilidad, legalidad y estructura del juicio penal. Sesiones de los Dres. José María Peláez (Penal General) y Luisa Caldas (Proceso Penal).",
   "preguntas": [
    {
     "t": 1,
     "c": "Derecho Penal",
     "q": "La diferencia entre el dolo eventual y la culpa con representación radica en que en el dolo eventual el sujeto",
     "o": [
      "no prevé el resultado en ningún momento",
      "prevé el resultado como probable y su no producción la deja librada al azar",
      "confía razonablemente en poder evitar el resultado previsto",
      "actúa con la intención directa de producir el resultado"
     ],
     "a": 1,
     "e": "El art. 22 del Código Penal recoge la fórmula: hay dolo eventual cuando la realización de la infracción ha sido prevista como probable y su no producción se deja librada al azar; en la culpa con representación el sujeto prevé el resultado pero confía imprudentemente en evitarlo.",
     "b": "Arts. 22 y 23 Ley 599 de 2000"
    },
    {
     "t": 2,
     "c": "Derecho Penal",
     "q": "En materia de error como eximente o atenuante de responsabilidad (art. 32 del Código Penal) es cierto que:",
     "s": [
      "El error de tipo vencible excluye en todos los casos cualquier forma de responsabilidad penal",
      "El error de tipo invencible elimina la responsabilidad penal",
      "El error de prohibición vencible convierte la conducta dolosa en culposa",
      "El error de prohibición vencible da lugar a una rebaja de la pena en la mitad"
     ],
     "a": 2,
     "e": "Son correctas 2 y 4. El error de tipo vencible deja subsistente la responsabilidad culposa si la ley prevé el tipo imprudente (1 falsa); el error de prohibición no muta el título de imputación a culpa, sino que, si es vencible, rebaja la pena en la mitad (3 falsa).",
     "b": "Art. 32 nums. 10 y 11 Ley 599 de 2000"
    },
    {
     "t": 3,
     "c": "Derecho Penal",
     "af": "En los delitos de comisión por omisión, el resultado solo puede imputarse a quien ostente una posición de garante respecto del bien jurídico.",
     "rz": "La posición de garante surge exclusivamente de la ley y del contrato.",
     "a": 2,
     "e": "La afirmación es verdadera (art. 25 C.P.). La razón es falsa: además de las fuentes formales, el Código reconoce la asunción voluntaria de protección, la comunidad de vida, la actividad conjunta riesgosa y la injerencia (creación precedente de un riesgo).",
     "b": "Art. 25 Ley 599 de 2000"
    },
    {
     "t": 1,
     "c": "Derecho Penal",
     "q": "En virtud del principio de favorabilidad penal,",
     "o": [
      "la ley permisiva o favorable solo se aplica si estaba vigente al momento de la sentencia",
      "la ley posterior desfavorable puede aplicarse retroactivamente por razones de política criminal",
      "la ley permisiva o favorable, aun cuando sea posterior, se aplica de preferencia, y la doctrina admite incluso la aplicación de la ley intermedia más benigna",
      "el principio solo opera a petición expresa del condenado"
     ],
     "a": 2,
     "e": "El art. 29 C.P. y el art. 6º del Código Penal consagran la aplicación preferente de la ley favorable, incluso posterior; jurisprudencia y doctrina extienden el beneficio a la lex intermedia, y su aplicación procede aun de oficio.",
     "b": "Art. 29 C.P. · Art. 6º Ley 599 de 2000"
    },
    {
     "t": 2,
     "c": "Derecho Penal",
     "q": "Conforme a la teoría de la imputación objetiva del resultado es cierto que:",
     "s": [
      "La imputación exige la creación de un riesgo jurídicamente desaprobado",
      "La imputación exige que el resultado sea la concreción o realización del riesgo creado",
      "La actuación dentro del riesgo permitido excluye la imputación, aunque la conducta haya causado naturalísticamente el resultado",
      "La sola relación de causalidad natural es suficiente para la imputación jurídica del resultado"
     ],
     "a": 0,
     "e": "Son correctas 1, 2 y 3, núcleos de la teoría desarrollada por Roxin y acogida por la jurisprudencia. La opción 4 es justamente lo que la teoría niega: el art. 9º del C.P. advierte que la causalidad por sí sola no basta para la imputación jurídica del resultado.",
     "b": "Art. 9º Ley 599 de 2000 · Roxin, Derecho Penal PG"
    },
    {
     "t": 3,
     "c": "Derecho Penal",
     "af": "La antijuridicidad material exige que la conducta típica lesione o ponga efectivamente en peligro, sin justa causa, el bien jurídico tutelado por la ley penal.",
     "rz": "En el derecho penal colombiano basta la contradicción puramente formal entre la conducta y la norma para afirmar la antijuridicidad.",
     "a": 2,
     "e": "La afirmación es verdadera y reproduce el art. 11 del Código Penal (principio de lesividad). La razón es falsa: precisamente ese artículo descarta la concepción puramente formal, exigiendo la afectación real o el peligro efectivo del bien jurídico.",
     "b": "Art. 11 Ley 599 de 2000"
    },
    {
     "t": 1,
     "c": "Derecho Penal General · Peláez (ICDP)",
     "q": "La AUSENCIA DE CONDUCTA (o ausencia de acción) como categoría dogmática significa que no hay delito porque falta el primer elemento del delito. NO hay conducta penalmente relevante en:",
     "o": [
      "Los delitos culposos",
      "Los hechos realizados por animales o fuerzas de la naturaleza sin intervención humana dominable, los hechos sin significado social y los hechos físicamente indominables",
      "Los delitos de omisión",
      "Los actos preparatorios punibles"
     ],
     "a": 1,
     "e": "La conducta exige fuente humana, exteriorización con significado social y dominabilidad física. Faltan cuando el hecho proviene de animales o de la naturaleza (sin posición de garante), no trasciende la esfera interna, o es físicamente indominable (p. ej., fuerza mayor del art. 32-1 C. Penal).",
     "b": "C. Penal art. 32-1 · Clase José María Peláez"
    },
    {
     "t": 3,
     "c": "Derecho Penal General · Peláez (ICDP)",
     "af": "En derecho penal el caso fortuito y la fuerza mayor no se equiparan sin más, a diferencia de lo que ocurre en otros sectores del ordenamiento",
     "rz": "la dogmática penal distingue sus efectos y su ubicación sistemática, de modo que no basta con asimilarlos como 'eventos de la naturaleza' como suele hacerse en el derecho civil",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: advertencia expresa de clase — en penal no se manejan como sinónimos (como a veces en civil). El docente subrayó la distinción, relevante para la teoría del delito y las causales de ausencia de responsabilidad.",
     "b": "C. Penal art. 32 · Clase Peláez"
    },
    {
     "t": 1,
     "c": "Derecho Penal General · Peláez (ICDP)",
     "q": "La estructura tripartita del delito en la dogmática penal contemporánea (acogida por el Código Penal colombiano) exige que la conducta sea:",
     "o": [
      "Típica, antijurídica y culpable",
      "Dolosa, grave y consumada",
      "Pública, notoria y probada",
      "Voluntaria, útil y necesaria"
     ],
     "a": 0,
     "e": "El delito es conducta típica, antijurídica y culpable (art. 9 C. Penal). La tipicidad (adecuación al tipo), la antijuridicidad (lesión o puesta en peligro del bien jurídico sin justificación) y la culpabilidad (reproche) son sus categorías. La ausencia de cualquiera excluye el delito.",
     "b": "C. Penal arts. 9-12 · Clase Peláez"
    },
    {
     "t": 2,
     "c": "Derecho Penal General · Peláez (ICDP)",
     "q": "Son causales de ausencia de responsabilidad del art. 32 del Código Penal:",
     "s": [
      "La legítima defensa",
      "El estado de necesidad",
      "El caso fortuito y la fuerza mayor",
      "La sola condición de servidor público del autor"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (art. 32 C. Penal, entre otras: cumplimiento de deber legal, orden legítima, insuperable coacción ajena, error). La 4 es un distractor: la calidad de servidor público no es causal de ausencia de responsabilidad; puede ser incluso agravante o elemento del tipo.",
     "b": "C. Penal art. 32"
    },
    {
     "t": 1,
     "c": "Derecho Penal General · Peláez (ICDP)",
     "q": "El principio de LEGALIDAD en materia penal (nullum crimen, nulla poena sine lege) implica, entre otras garantías, que:",
     "o": [
      "El juez puede crear tipos penales por analogía in malam partem",
      "No hay delito ni pena sin ley previa, escrita, estricta y cierta que los defina; y se prohíbe la analogía en perjuicio del reo",
      "La costumbre es fuente de delitos",
      "La retroactividad penal opera siempre"
     ],
     "a": 1,
     "e": "Legalidad estricta (art. 29 C.P.; art. 6 C. Penal): ley previa, escrita, cierta y estricta; prohibición de analogía in malam partem; favorabilidad y retroactividad solo de la ley más benigna. Garantía nuclear del debido proceso penal.",
     "b": "C.P. art. 29 · C. Penal arts. 6 y 10"
    },
    {
     "t": 1,
     "c": "Proceso Penal · Caldas Botero (ICDP)",
     "q": "En la AUDIENCIA PREPARATORIA del proceso penal, el juez, además de resolver competencia, impedimentos, recusaciones y nulidades, tiene una facultad probatoria que la docente subrayó:",
     "o": [
      "No puede intervenir en materia probatoria",
      "Puede decretar pruebas de oficio cuando lo considere necesario para el esclarecimiento de los hechos, aun sin solicitud de parte",
      "Solo admite las pruebas de la fiscalía",
      "Debe rechazar toda prueba no pedida por la defensa"
     ],
     "a": 1,
     "e": "En la preparatoria el juez sanea el proceso y decide sobre las pruebas; la docente destacó que conserva facultades probatorias de oficio para ordenar pruebas necesarias, aun sin petición de parte, en procura de la verdad. Las decisiones sobre nulidades y pruebas admiten recursos.",
     "b": "Régimen procesal penal · Clase Luisa Caldas"
    },
    {
     "t": 2,
     "c": "Proceso Penal · Caldas Botero (ICDP)",
     "q": "Sobre la estructura del juicio penal son ciertas:",
     "s": [
      "Tras el saneamiento, se fija fecha de inicio del juicio oral",
      "La práctica probatoria sigue la regla: primero las pruebas de la fiscalía, luego las de la defensa",
      "El juicio culmina con alegatos de conclusión y sentencia, susceptible de apelación y eventual casación",
      "El procesado está obligado a declarar en su contra al inicio del juicio"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: fijada la fecha, el juicio oral practica primero la prueba de la fiscalía y luego la de la defensa, y concluye con alegatos, sentencia, apelación y casación. La 4 es falsa: el procesado tiene derecho a guardar silencio y a no autoincriminarse (art. 33 C.P.).",
     "b": "C.P. art. 33 · Régimen procesal penal · Clase Caldas"
    },
    {
     "t": 3,
     "c": "Proceso Penal · Caldas Botero (ICDP)",
     "af": "Las decisiones que el juez adopta en la audiencia preparatoria sobre nulidades y sobre pruebas son susceptibles de recursos antes de fijarse la fecha del juicio oral",
     "rz": "garantizar la impugnación de esas decisiones de saneamiento y probatorias asegura el debido proceso y la depuración del trámite antes del juicio",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la docente precisó que tanto la decisión sobre nulidades como la de pruebas admiten recursos; resueltos estos, se fija fecha del juicio oral. La impugnación previa protege el debido proceso.",
     "b": "Clase Caldas"
    }
   ]
  },
  {
   "id": "transversales",
   "numero": "T8",
   "fecha": "Tema",
   "titulo": "Formación Judicial y Organización de la Rama",
   "docente": "Banco consolidado · módulos EJRLB y metodología PGN",
   "resumen": "Módulos transversales EJRLB: ética judicial, argumentación, género, despacho judicial y estructura de la Rama Judicial. Incluye Enfoques Diferenciales y perspectiva de género (Dra. Liliana Rojas). Incluye Ley Estatutaria de Administración de Justicia (Dr. Daniel Sarmiento) y Competencias/juicio situacional (Dra. Giovanna Rosso).",
   "preguntas": [
    {
     "t": 1,
     "c": "Formación Judicial EJRLB",
     "q": "El criterio sistemático de interpretación consiste en:",
     "o": [
      "Atender el tenor literal de las palabras de la ley",
      "Indagar la voluntad histórica del legislador",
      "Entender la norma dentro del contexto del ordenamiento jurídico como un todo coherente",
      "Buscar el fin social de la norma"
     ],
     "a": 2,
     "e": "El módulo de Interpretación Judicial de la EJRLB recoge los criterios clásicos (gramatical, histórico, sistemático y teleológico): el sistemático exige leer la disposición en armonía con el conjunto del ordenamiento.",
     "b": "Módulo EJRLB Interpretación Judicial · Arts. 27-32 C.C."
    },
    {
     "t": 1,
     "c": "Formación Judicial EJRLB",
     "q": "En argumentación jurídica, la justificación interna de una decisión se refiere a:",
     "o": [
      "La solidez y corrección de las premisas normativa y fáctica",
      "La validez lógica de la inferencia entre las premisas y la conclusión",
      "La aceptación social del fallo",
      "El estilo de redacción de la providencia"
     ],
     "a": 1,
     "e": "El módulo de Argumentación Judicial distingue la justificación interna (corrección lógico-deductiva del silogismo) de la externa (razones que sustentan la premisa normativa y la premisa fáctica).",
     "b": "Módulo EJRLB Argumentación Judicial en Debates Orales y Escritos"
    },
    {
     "t": 1,
     "c": "Formación Judicial EJRLB",
     "q": "El principio de congruencia de la sentencia (art. 281 CGP) impide al juez civil, por regla general:",
     "o": [
      "Interpretar la demanda",
      "Condenar por cantidad superior o por objeto distinto del pretendido, o por causa diferente a la invocada",
      "Valorar pruebas de oficio",
      "Declarar excepciones probadas"
     ],
     "a": 1,
     "e": "La sentencia debe estar en consonancia con los hechos y pretensiones aducidos; las facultades ultra y extra petita son excepcionales (por ejemplo, en asuntos de familia y agrarios).",
     "b": "Art. 281 CGP · Módulo EJRLB Estructura de la Sentencia"
    },
    {
     "t": 1,
     "c": "Formación Judicial EJRLB",
     "q": "En ética judicial, la diferencia entre independencia e imparcialidad radica en que:",
     "o": [
      "Son sinónimos",
      "La independencia protege al juez de injerencias externas al proceso; la imparcialidad garantiza equidistancia frente a las partes y al objeto del litigio",
      "La imparcialidad solo aplica a los jueces colegiados",
      "La independencia se predica únicamente del poder ejecutivo"
     ],
     "a": 1,
     "e": "El Código Iberoamericano de Ética Judicial y el módulo de Ética Judicial de la EJRLB distinguen la independencia (frente a presiones de otros poderes o actores) de la imparcialidad (posición del juez frente a las partes y la causa).",
     "b": "Código Iberoamericano de Ética Judicial · Módulo EJRLB Ética Judicial"
    },
    {
     "t": 1,
     "c": "Formación Judicial EJRLB",
     "q": "Juzgar con perspectiva de género implica que el juez:",
     "o": [
      "Falle siempre a favor de la mujer",
      "Identifique y corrija situaciones estructurales de desigualdad y estereotipos que incidan en el caso, sin comprometer su imparcialidad",
      "Invierta la carga de la prueba en todos los procesos",
      "Aplique la ley solo cuando favorezca a la parte débil"
     ],
     "a": 1,
     "e": "El módulo EJRLB de Perspectiva de Género en la Decisión Judicial, con fundamento en la CEDAW y la Convención de Belém do Pará, lo concibe como un deber metodológico de análisis del contexto de desigualdad, compatible con la imparcialidad.",
     "b": "Módulo EJRLB Perspectiva de Género · CEDAW · Belém do Pará"
    },
    {
     "t": 1,
     "c": "Organización Judicial",
     "q": "Según la Ley 270 de 1996, el ingreso a los cargos de carrera judicial se produce:",
     "o": [
      "Por libre nombramiento y remoción",
      "Con base en concurso de méritos y proceso de selección",
      "Por elección popular",
      "Por cooptación de los tribunales"
     ],
     "a": 1,
     "e": "La carrera judicial se funda en el carácter profesional de funcionarios y empleados, la eficacia y el mérito: el ingreso exige concurso y la conformación del registro de elegibles.",
     "b": "Arts. 156 y ss. Ley 270 de 1996"
    },
    {
     "t": 1,
     "c": "Organización Judicial",
     "q": "El registro de elegibles conformado en los concursos de la Rama Judicial tiene una vigencia de:",
     "o": [
      "Dos años",
      "Tres años",
      "Cuatro años",
      "Vigencia indefinida"
     ],
     "a": 2,
     "e": "El art. 165 de la Ley 270 de 1996 dispone que el registro de elegibles tiene vigencia de cuatro años; la administración de la carrera corresponde al Consejo Superior de la Judicatura.",
     "b": "Art. 165 Ley 270 de 1996"
    },
    {
     "t": 1,
     "c": "Organización Judicial",
     "q": "Constituye causal de impedimento del juez, entre otras (art. 141 CGP):",
     "o": [
      "Haber estudiado en la misma universidad que el apoderado",
      "Tener interés directo o indirecto en el proceso, o haber conocido de él en instancia anterior",
      "Residir en el mismo municipio de una de las partes",
      "Haber fallado casos similares"
     ],
     "a": 1,
     "e": "El art. 141 del CGP enumera las causales taxativas: interés en el proceso, haber conocido de él antes, parentesco, amistad íntima o enemistad grave, entre otras. El juez tiene el deber de declararse impedido tan pronto advierta la causal.",
     "b": "Arts. 140 a 142 CGP"
    },
    {
     "t": 1,
     "c": "Formación Judicial EJRLB",
     "q": "El criterio sistemático de interpretación de la ley consiste en",
     "o": [
      "atender exclusivamente el tenor literal de las palabras",
      "indagar la voluntad histórica del legislador",
      "entender la norma dentro del contexto del ordenamiento jurídico como un todo coherente",
      "buscar únicamente la finalidad social de la norma"
     ],
     "a": 2,
     "e": "El módulo de Interpretación Judicial de la EJRLB recoge los criterios clásicos (gramatical, histórico, sistemático y teleológico): el sistemático exige leer la disposición en armonía con el conjunto del ordenamiento.",
     "b": "Módulo EJRLB Interpretación Judicial · Arts. 27 a 32 C.C."
    },
    {
     "t": 2,
     "c": "Organización Judicial",
     "q": "En relación con la carrera judicial regulada en la Ley 270 de 1996 es cierto que:",
     "s": [
      "El ingreso a los cargos de carrera se realiza con base en concurso de méritos",
      "Su administración corresponde al Consejo Superior de la Judicatura",
      "El registro de elegibles tiene una vigencia de cuatro (4) años",
      "Los cargos de juez de la República son de libre nombramiento y remoción"
     ],
     "a": 0,
     "e": "Las opciones 1, 2 y 3 corresponden a los arts. 156 y ss. y 165 de la Ley 270. Los cargos de juez son de carrera, no de libre nombramiento y remoción.",
     "b": "Arts. 156 y 165 Ley 270 de 1996"
    },
    {
     "t": 3,
     "c": "Formación Judicial EJRLB",
     "af": "El juez puede apartarse de la doctrina probable y del precedente exponiendo clara y razonadamente los fundamentos jurídicos que justifican su decisión.",
     "rz": "El registro de elegibles conformado en los concursos de la Rama Judicial tiene una vigencia de cuatro años.",
     "a": 1,
     "e": "Ambas proposiciones son verdaderas (art. 7º CGP y art. 165 Ley 270), pero la vigencia del registro de elegibles nada explica sobre las cargas argumentativas para apartarse del precedente.",
     "b": "Art. 7º CGP · Art. 165 Ley 270 de 1996"
    },
    {
     "t": 1,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "q": "Administrar justicia con PERSPECTIVA DE GÉNERO significa, según la jurisprudencia y los módulos de la Comisión Nacional de Género de la Rama Judicial:",
     "o": [
      "Fallar siempre a favor de la mujer",
      "Identificar y corregir estereotipos y relaciones de poder desiguales, valorar el contexto de discriminación y remover barreras para garantizar igualdad material en la decisión",
      "Aplicar un derecho distinto según el sexo de las partes",
      "Una recomendación sin efectos jurídicos"
     ],
     "a": 1,
     "e": "La perspectiva de género es un método de análisis: detecta asimetrías y estereotipos, contextualiza la discriminación estructural y ajusta la valoración probatoria y la interpretación para lograr igualdad sustantiva (arts. 13 y 43 C.P.; CEDAW; Convención de Belém do Pará). No es parcialidad, sino corrección de sesgos.",
     "b": "C.P. arts. 13, 43 · CEDAW · Belém do Pará · Clase Liliana Rojas"
    },
    {
     "t": 3,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "af": "El ENFOQUE DIFERENCIAL obliga a considerar las condiciones particulares de sujetos de especial protección constitucional al momento de decidir",
     "rz": "la igualdad material exige tratar de manera distinta a quienes se encuentran en situaciones de desventaja o vulnerabilidad, para no perpetuar la discriminación",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el enfoque diferencial (mujeres, niñez, personas con discapacidad, grupos étnicos, personas mayores) deriva de la igualdad material del art. 13 C.P. — tratar igual a los iguales y distinto a los desiguales para remover barreras.",
     "b": "C.P. art. 13 · Jurisprudencia C. Const. · Clase Rojas"
    },
    {
     "t": 1,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "q": "La concepción DUALISTA de los derechos humanos expuesta en clase (Peces-Barba) sostiene que estos tienen:",
     "o": [
      "Solo una dimensión jurídica positiva",
      "Una dimensión ética (pretensiones morales justificadas ligadas a la dignidad) y una dimensión jurídica (su incorporación al derecho positivo, que los hace exigibles)",
      "Únicamente una dimensión política",
      "Una naturaleza puramente iusnaturalista"
     ],
     "a": 1,
     "e": "La tesis dualista integra la dimensión ética (los derechos como pretensiones morales fundadas en la dignidad) y la jurídica (positivización que los torna exigibles), superando la pugna entre iusnaturalismo y positivismo radical: uno necesita del otro.",
     "b": "Peces-Barba · Clase Rojas"
    },
    {
     "t": 3,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "af": "El derecho al CUIDADO ha sido reconocido por la Corte Constitucional, que ha ordenado a las EPS servicios de cuidador o asistente personal en ciertos casos",
     "rz": "históricamente la labor de cuidado ha recaído de forma desproporcionada en las mujeres, afectando sus proyectos de vida, por lo que el Estado y la sociedad comparten esa carga en virtud del principio de solidaridad",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la Corte ha avanzado en el reconocimiento del cuidado como derecho, ordenando asistencia personal y destacando que la carga no puede recaer solo en la familia (mujeres), sino compartirse por solidaridad — con perspectiva de género.",
     "b": "Jurisprudencia C. Const. · C.P. arts. 43, 49 · Clase Rojas"
    },
    {
     "t": 2,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "q": "Integran el marco normativo de la igualdad y no discriminación aplicable por el juez:",
     "s": [
      "El artículo 13 de la Constitución",
      "La CEDAW (Convención sobre la eliminación de todas las formas de discriminación contra la mujer)",
      "La Convención de Belém do Pará sobre violencia contra la mujer",
      "Un régimen que excluye a los hombres de la protección contra la discriminación"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: art. 13 C.P., CEDAW y Belém do Pará son parámetros vinculantes (bloque de constitucionalidad). La 4 es falsa: la igualdad protege a toda persona; el enfoque de género no excluye a los hombres, que también pueden ser cuidadores o víctimas.",
     "b": "C.P. art. 13 · CEDAW · Belém do Pará"
    },
    {
     "t": 1,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "q": "La INTERSECCIONALIDAD, como herramienta de análisis, se refiere a:",
     "o": [
      "La suma aritmética de normas aplicables",
      "La concurrencia de varios factores de discriminación (género, etnia, discapacidad, edad, pobreza) que se entrecruzan y agravan la situación de vulnerabilidad de una persona",
      "La competencia entre jurisdicciones",
      "Un método exclusivo del derecho penal"
     ],
     "a": 1,
     "e": "La interseccionalidad reconoce que las discriminaciones no operan aisladas: una mujer indígena con discapacidad enfrenta una vulnerabilidad cualitativamente distinta. El juez debe leer el caso considerando esa superposición para dar respuesta adecuada.",
     "b": "Jurisprudencia C. Const. · Clase Rojas"
    },
    {
     "t": 1,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "q": "Frente a un caso de violencia basada en género, la valoración probatoria con perspectiva de género implica, entre otras cosas:",
     "o": [
      "Invertir siempre la carga de la prueba contra el hombre",
      "Analizar el contexto, evitar exigir pruebas imposibles, no revictimizar y reconocer el valor del testimonio de la víctima en contextos de violencia intrafamiliar o sexual",
      "Descartar el testimonio de la víctima por interés",
      "Exigir prueba científica en todos los casos"
     ],
     "a": 1,
     "e": "La perspectiva de género en la prueba manda contextualizar, no imponer estándares probatorios inalcanzables, evitar la revictimización y ponderar adecuadamente el testimonio de la víctima —frecuentemente la única prueba directa en violencia intrafamiliar/sexual— sin estereotipos que lo descalifiquen a priori.",
     "b": "Jurisprudencia C. Const. y CSJ · Clase Rojas"
    },
    {
     "t": 3,
     "c": "Enfoques Diferenciales · Rojas (ICDP)",
     "af": "Los derechos fundamentales positivizados resultan más exigibles que las meras aspiraciones morales no incorporadas al ordenamiento",
     "rz": "en un régimen democrático la consagración expresa de un derecho (p. ej., la protesta) refuerza su protección, mientras su ausencia formal —como en una dictadura— debilita su exigibilidad",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: es el corolario práctico de la tesis dualista de clase — la dimensión jurídica (positivización) convierte la pretensión moral en derecho exigible; su supresión, típica de regímenes autoritarios, erosiona la garantía.",
     "b": "Peces-Barba · Clase Rojas"
    },
    {
     "t": 1,
     "c": "Ley Estatutaria de Administración de Justicia · Sarmiento (ICDP)",
     "q": "La AUTONOMÍA E INDEPENDENCIA judicial, garantía estructural de la administración de justicia, significa que:",
     "o": [
      "El juez puede fallar sin sujeción a la Constitución y la ley",
      "El juez decide con base en el ordenamiento jurídico, libre de injerencias indebidas, pero SOMETIDO al imperio de la Constitución y la ley",
      "El juez no responde por sus decisiones",
      "El juez puede apartarse del debido proceso"
     ],
     "a": 1,
     "e": "Independencia no es arbitrariedad: el juez resuelve sin presiones externas ni internas, pero vinculado a la Constitución y la ley (art. 230 C.P.; Ley 270/1996). El docente advirtió que invocar la 'independencia' para decidir contra derecho es una falacia.",
     "b": "C.P. art. 230 · Ley 270/1996 · Clase Daniel Sarmiento"
    },
    {
     "t": 3,
     "c": "Ley Estatutaria de Administración de Justicia · Sarmiento (ICDP)",
     "af": "El hecho de ser juez no confiere por sí mismo una presunción de acierto ni exime de fundamentar debidamente las decisiones",
     "rz": "la autonomía judicial protege la decisión frente a injerencias, pero no releva al juez del deber de motivación conforme al ordenamiento, ni convierte su sola investidura en garantía de corrección",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fue la advertencia enfática de clase — la independencia no es una 'presunción de legalidad' automática por la investidura; el juez debe motivar y sujetarse al derecho, y su formación concreta determina la calidad de sus fallos.",
     "b": "Ley 270/1996 · Clase Sarmiento"
    },
    {
     "t": 2,
     "c": "Ley Estatutaria de Administración de Justicia · Sarmiento (ICDP)",
     "q": "Son principios de la administración de justicia (Ley 270 de 1996) que orientan al juez:",
     "s": [
      "El acceso a la justicia",
      "La celeridad y la eficiencia",
      "La autonomía e independencia, y la responsabilidad de los funcionarios judiciales",
      "La gratuidad absoluta que excluye toda condena en costas"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: acceso, celeridad, eficiencia, autonomía, independencia y responsabilidad son principios de la Ley 270/1996. La 4 es falsa: la administración de justicia es gratuita como principio, pero ello no excluye la condena en costas a la parte vencida.",
     "b": "Ley 270/1996 · Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Ley Estatutaria de Administración de Justicia · Sarmiento (ICDP)",
     "q": "El principio de PREVALENCIA DEL DERECHO SUSTANCIAL en la administración de justicia (art. 228 C.P. y Ley 270) implica que el juez:",
     "o": [
      "Debe privilegiar las formas procesales sobre el fondo",
      "No puede sacrificar la justicia material por un rigorismo formal, evitando el exceso ritual manifiesto",
      "Puede ignorar el procedimiento",
      "Solo aplica normas sustanciales, nunca procesales"
     ],
     "a": 1,
     "e": "La prevalencia del derecho sustancial ordena que las formas sirvan a la efectividad de los derechos; su desconocimiento por formalismo excesivo configura un defecto (exceso ritual manifiesto) corregible incluso por tutela. No autoriza saltarse el procedimiento, sino interpretarlo teleológicamente.",
     "b": "C.P. art. 228 · Ley 270/1996 · Clase Sarmiento"
    },
    {
     "t": 3,
     "c": "Ley Estatutaria de Administración de Justicia · Sarmiento (ICDP)",
     "af": "El juez debe ser prudente al trasladar argumentos y precedentes de una especialidad a otra, pues cada jurisdicción tiene reglas propias",
     "rz": "lo que es válido en materia civil puede no serlo en laboral o administrativo, dadas las particularidades de términos, recursos y principios de cada área",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la 'prudencia' que insistió el docente — argumentar en civil con fundamentos laborales (o viceversa) puede romper el esquema, porque cada especialidad tiene sus reglas. El juez integral conoce las fronteras entre jurisdicciones.",
     "b": "Clase Sarmiento"
    },
    {
     "t": 1,
     "c": "Ley Estatutaria de Administración de Justicia · Sarmiento (ICDP)",
     "q": "La estructura de la Rama Judicial, conforme a la Constitución y la Ley 270, comprende como altas cortes:",
     "o": [
      "Solo la Corte Suprema de Justicia",
      "La Corte Constitucional, la Corte Suprema de Justicia, el Consejo de Estado y la Comisión Nacional de Disciplina Judicial, además del Consejo Superior de la Judicatura",
      "Únicamente la Corte Constitucional",
      "La Fiscalía General de la Nación como máximo tribunal"
     ],
     "a": 1,
     "e": "La Rama Judicial se integra por la jurisdicción constitucional (Corte Constitucional), la ordinaria (Corte Suprema), la de lo contencioso administrativo (Consejo de Estado), la disciplinaria (Comisión Nacional de Disciplina Judicial) y los órganos de administración y gobierno (Consejo Superior de la Judicatura). La Fiscalía integra la Rama pero no es tribunal de cierre.",
     "b": "C.P. arts. 116, 228 ss. · Ley 270/1996"
    },
    {
     "t": 1,
     "c": "Competencias y Aptitudes · Rosso (ICDP)",
     "q": "Las PRUEBAS DE JUICIO SITUACIONAL (PJS) empleadas en concursos de la Rama Judicial evalúan:",
     "o": [
      "Conocimientos memorísticos de normas",
      "La capacidad de la persona para analizar situaciones laborales o profesionales realistas y elegir la respuesta más adecuada conforme a competencias y valores institucionales",
      "La velocidad de lectura",
      "La aptitud física"
     ],
     "a": 1,
     "e": "Las PJS presentan escenarios verosímiles del ejercicio del cargo y piden elegir la actuación más apropiada. Miden competencias comportamentales (juicio, ética, relaciones interpersonales, orientación al servicio), no memoria normativa. Es prueba distinta de la de conocimientos.",
     "b": "FORMATO PJS · Clase Giovanna Rosso"
    },
    {
     "t": 3,
     "c": "Competencias y Aptitudes · Rosso (ICDP)",
     "af": "En una prueba de juicio situacional no siempre hay una única respuesta 'correcta' en abstracto, sino opciones más y menos adecuadas según el perfil de competencias esperado",
     "rz": "estas pruebas valoran el ajuste del comportamiento elegido a las competencias y valores institucionales, más que la aplicación de una regla técnica cerrada",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: las PJS gradúan las respuestas por su idoneidad frente al perfil del cargo; conviene elegir la conducta que mejor concilie legalidad, ética, servicio y prudencia institucional, no la más 'ingeniosa'.",
     "b": "Clase Rosso · Metodología PJS"
    },
    {
     "t": 1,
     "c": "Competencias y Aptitudes · Rosso (ICDP)",
     "q": "Entre las recomendaciones de estudio y manejo de la ansiedad para el examen, la docente sugirió, con respaldo en la neurociencia del aprendizaje:",
     "o": [
      "Estudiar con el celular al lado para responder rápido",
      "Estudiar en bloques de concentración plena (p. ej., una hora) sin el celular cerca, aprovechando la neuroplasticidad mediante práctica y repetición",
      "No descansar nunca",
      "Memorizar sin comprender"
     ],
     "a": 1,
     "e": "La docente enfatizó bloques de concentración real sin distractores (el celular reduce una hora a 30-40 minutos efectivos) y el papel de la práctica repetida, que fortalece las conexiones sinápticas (neuroplasticidad). El aprendizaje profundo vence al memorístico.",
     "b": "Clase Rosso · Neurociencia del aprendizaje"
    },
    {
     "t": 2,
     "c": "Competencias y Aptitudes · Rosso (ICDP)",
     "q": "Son competencias comportamentales habitualmente evaluadas en la selección de servidores judiciales:",
     "s": [
      "La orientación al servicio y la ética en el ejercicio",
      "El razonamiento y la toma de decisiones bajo presión",
      "Las relaciones interpersonales y el trabajo en equipo",
      "La afinidad política con el nominador"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: servicio, juicio/decisión y relaciones interpersonales son competencias evaluadas. La 4 es abiertamente contraria a los principios de mérito, imparcialidad e independencia que rigen la carrera judicial.",
     "b": "Perfiles de competencias · Clase Rosso"
    },
    {
     "t": 1,
     "c": "Competencias y Aptitudes · Rosso (ICDP)",
     "q": "Frente a un ítem de juicio situacional que plantea un conflicto entre un compañero y el aspirante en el despacho, la respuesta mejor valorada suele ser aquella que:",
     "o": [
      "Impone la autoridad y sanciona de inmediato",
      "Prioriza el diálogo, la solución institucional del conflicto y el cuidado del clima laboral, sin desatender el cumplimiento de las funciones",
      "Ignora el problema para no 'cargarse'",
      "Escala el conflicto a instancias externas de entrada"
     ],
     "a": 1,
     "e": "Las PJS premian conductas que concilian eficacia y buen trato: abordar el conflicto por vías institucionales, preservar el ambiente y la continuidad del servicio. Ni autoritarismo, ni evasión, ni escalamiento prematuro — prudencia y orientación a la solución.",
     "b": "Clase Rosso · Metodología PJS"
    },
    {
     "t": 3,
     "c": "Competencias y Aptitudes · Rosso (ICDP)",
     "af": "La preparación para las pruebas psicotécnicas y de competencias es tan importante como el estudio de los contenidos jurídicos",
     "rz": "en los concursos de la Rama estas pruebas tienen valor dentro del puntaje total y evalúan dimensiones que el examen de conocimientos no captura",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: descuidar las pruebas de competencias/psicotécnicas es un error frecuente; ponderan en el resultado y miden juicio, ética y habilidades que el examen de conocimientos no mide. Conviene practicarlas con anticipación.",
     "b": "Clase Rosso"
    }
   ]
  },
  {
   "id": "publico",
   "numero": "T10",
   "fecha": "Tema",
   "titulo": "Derecho Administrativo y Responsabilidad del Estado",
   "docente": "Módulos ICDP · resp. del Estado, acto administrativo y control judicial",
   "resumen": "Responsabilidad patrimonial del Estado (art. 90 C.P., daño antijurídico, títulos de imputación), medios de control del CPACA, acto administrativo y nulidad electoral. Sesiones de los Dres. Martín Bermúdez y Samuel Urueta. Incluye Contrato Estatal y Derecho Electoral (Dra. Calero), Extinción de Dominio (Dr. Páez) y Justicia y Paz (Dr. Pérez).",
   "preguntas": [
    {
     "t": 1,
     "c": "Responsabilidad del Estado · Bermúdez / módulos ICDP",
     "q": "El fundamento constitucional de la responsabilidad patrimonial del Estado es el artículo 90 de la Constitución, cuyo eje es:",
     "o": [
      "La culpa probada del agente estatal en todos los casos",
      "El DAÑO ANTIJURÍDICO imputable a la acción u omisión de las autoridades públicas, que la víctima no está en el deber jurídico de soportar",
      "La mera existencia de un perjuicio, con o sin imputación",
      "La responsabilidad exclusivamente contractual"
     ],
     "a": 1,
     "e": "El art. 90 C.P. centra la responsabilidad en el daño antijurídico —el que la víctima no tiene el deber jurídico de soportar— imputable al Estado. Es un régimen objetivado en su fundamento: importa la antijuridicidad del daño, no necesariamente la culpa.",
     "b": "C.P. art. 90 · Jurisprudencia C.E. · Módulo Resp. del Estado"
    },
    {
     "t": 2,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "q": "Son títulos de imputación de la responsabilidad extracontractual del Estado reconocidos por el Consejo de Estado:",
     "s": [
      "La falla del servicio",
      "El daño especial",
      "El riesgo excepcional",
      "La responsabilidad objetiva por el solo hecho de existir un perjuicio, sin imputación alguna"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: falla del servicio (subjetivo), y los objetivos daño especial (rompimiento de la igualdad ante las cargas públicas por actuación lícita) y riesgo excepcional (creación de un riesgo). La 4 es falsa: siempre se requiere imputación; no hay responsabilidad sin nexo imputable.",
     "b": "Jurisprudencia C.E. · Módulo Resp. del Estado"
    },
    {
     "t": 1,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "q": "El medio de control idóneo para reclamar los daños causados por un hecho, omisión, operación administrativa u ocupación de inmueble imputable al Estado es:",
     "o": [
      "La nulidad y restablecimiento del derecho",
      "La reparación directa (art. 140 CPACA)",
      "La nulidad electoral",
      "La acción de tutela"
     ],
     "a": 1,
     "e": "La reparación directa (art. 140 CPACA) procede cuando la causa del daño es un hecho, una omisión, una operación administrativa o la ocupación temporal o permanente de un inmueble —no un acto administrativo, que se ataca por nulidad y restablecimiento.",
     "b": "CPACA art. 140 · Módulo Resp. del Estado"
    },
    {
     "t": 3,
     "c": "Responsabilidad del Estado · Bermúdez (ICDP)",
     "af": "Cuando una persona ha sido condenada en proceso penal, en el posterior proceso de responsabilidad no puede volver a discutirse la existencia del hecho ni su autoría, sino, a lo sumo, el monto de los perjuicios",
     "rz": "la declaratoria de responsabilidad penal produce efectos de cosa juzgada que vinculan al juez de la responsabilidad en cuanto a la ocurrencia del hecho y su autor",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fue el punto de clase sobre los efectos de la cosa juzgada penal (antiguo art. 28 C. Penal; art. 57 Ley 600) — la condena penal impide rediscutir hecho y autoría; queda abierto el debate sobre los perjuicios.",
     "b": "Ley 600/2000 art. 57 · Clase Martín Bermúdez"
    },
    {
     "t": 1,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "q": "La CADUCIDAD del medio de control de reparación directa es, por regla general, de:",
     "o": [
      "Cuatro meses",
      "Dos años contados a partir del día siguiente al de la ocurrencia del hecho, omisión, operación u ocupación, con reglas especiales en ciertos supuestos",
      "Diez años",
      "No caduca en ningún caso"
     ],
     "a": 1,
     "e": "Art. 164 CPACA: dos años desde el día siguiente al hecho dañoso (o desde que se conoció, en daños de conocimiento diferido). Existen reglas especiales, y la jurisprudencia ha exceptuado la caducidad frente a graves violaciones de DDHH y crímenes de lesa humanidad.",
     "b": "CPACA art. 164 · Jurisprudencia C.E."
    },
    {
     "t": 1,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "q": "La FALLA DEL SERVICIO como título de imputación exige acreditar:",
     "o": [
      "Solo el daño, sin más",
      "Un funcionamiento anormal o defectuoso del servicio (o su no funcionamiento o funcionamiento tardío), el daño antijurídico y el nexo causal",
      "Que el agente actuó con dolo penal",
      "La ruptura de la igualdad ante las cargas públicas por acto lícito"
     ],
     "a": 1,
     "e": "La falla del servicio es el título subjetivo por excelencia: se prueba la anormalidad en la prestación (no funcionó, funcionó mal o tardíamente), el daño antijurídico y el nexo. La ruptura de la igualdad por acto lícito (opción D) describe el daño especial, otro título distinto.",
     "b": "Jurisprudencia C.E. · Módulo Resp. del Estado"
    },
    {
     "t": 3,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "af": "El daño especial permite comprometer la responsabilidad del Estado aun cuando su actuación haya sido lícita",
     "rz": "impone reparar cuando una actividad legítima del Estado rompe la igualdad de los ciudadanos ante las cargas públicas, causando a algunos un daño anormal y especial",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el daño especial es un título objetivo — no se reprocha ilicitud, sino que se restablece la igualdad ante las cargas públicas cuando la actuación lícita del Estado sacrifica desproporcionadamente a una persona.",
     "b": "Jurisprudencia C.E."
    },
    {
     "t": 2,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "q": "Son CAUSALES EXIMENTES de responsabilidad (causa extraña) que rompen el nexo causal:",
     "s": [
      "La fuerza mayor",
      "El hecho exclusivo y determinante de un tercero",
      "La culpa exclusiva de la víctima",
      "El caso fortuito interno propio de la actividad riesgosa creada por el Estado"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: fuerza mayor, hecho de tercero y culpa de la víctima son causas extrañas que exoneran. La 4 es discutible/falsa como eximente en riesgo excepcional: el caso fortuito interno, ligado a la actividad riesgosa del propio Estado, no suele exonerar en regímenes objetivos.",
     "b": "Jurisprudencia C.E."
    },
    {
     "t": 1,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "q": "La privación injusta de la libertad da lugar a responsabilidad del Estado principalmente cuando:",
     "o": [
      "Nunca, pues es una carga que todos deben soportar",
      "La persona es absuelta o se precluye a su favor porque el hecho no existió, no lo cometió, o la conducta no era típica —y, según la jurisprudencia, también en otros supuestos donde el daño resulta antijurídico",
      "Solo si hubo dolo del fiscal",
      "Únicamente cuando la detención excede diez años"
     ],
     "a": 1,
     "e": "La privación injusta genera responsabilidad, sobre todo cuando se absuelve porque el hecho no existió, el sindicado no lo cometió o la conducta era atípica (in dubio pro reo incluido, con matices jurisprudenciales). El eje es la antijuridicidad del daño que la persona no debía soportar.",
     "b": "Jurisprudencia C.E. y C. Const. (SU-072/2018 y ss.)"
    },
    {
     "t": 3,
     "c": "Responsabilidad del Estado · módulos ICDP",
     "af": "En reparación directa puede ser relevante determinar si la víctima obtuvo previamente algún tipo de reparación por el mismo daño",
     "rz": "lo ya recibido puede descontarse para evitar una doble reparación, en aplicación del principio de reparación integral sin enriquecimiento",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fue el punto de la 'parte silenciosa' que mencionó Bermúdez — la reparación integral no puede convertirse en fuente de enriquecimiento; lo ya percibido por el mismo daño se pondera para no reparar dos veces.",
     "b": "Clase Bermúdez · Principio de reparación integral"
    },
    {
     "t": 1,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "q": "A través del medio de control de NULIDAD ELECTORAL (art. 139 CPACA) únicamente pueden demandarse:",
     "o": [
      "Todos los actos administrativos generales",
      "Los actos electorales: elecciones por voto popular, elecciones por cuerpos colegiados, nombramientos y llamamientos",
      "Los contratos estatales",
      "Las sentencias judiciales"
     ],
     "a": 1,
     "e": "La nulidad electoral está reservada a los actos electorales, que según el art. 139 CPACA son de cuatro tipos: elecciones por voto popular, elecciones por cuerpos colegiados, nombramientos y llamamientos. No procede contra actos administrativos ordinarios.",
     "b": "CPACA art. 139 · Clase Samuel Urueta"
    },
    {
     "t": 1,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "q": "La diferencia entre una ELECCIÓN y un NOMBRAMIENTO, como actos electorales, radica en que:",
     "o": [
      "La elección la hace una sola persona y el nombramiento un cuerpo plural",
      "La elección la realiza un número plural de personas (voto popular o cuerpo colegiado), mientras el nombramiento lo hace una sola persona (p. ej., el Presidente al designar un ministro)",
      "No hay diferencia jurídica",
      "La elección es siempre por voto popular y el nombramiento por sorteo"
     ],
     "a": 1,
     "e": "Distinción de clase: elección = decisión de un número plural (electorado o cuerpo colegiado, como el Senado eligiendo magistrados de la Corte Constitucional); nombramiento = decisión de una sola autoridad (el Presidente nombrando un ministro).",
     "b": "CPACA art. 139 · Clase Urueta"
    },
    {
     "t": 1,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "q": "El LLAMAMIENTO como acto electoral, regulado por la Ley 5ª de 1992, opera para:",
     "o": [
      "Designar ministros",
      "Suplir las curules ante la falta absoluta de un congresista (por muerte, condena penal con inhabilidad, etc.)",
      "Elegir al Presidente",
      "Nombrar notarios"
     ],
     "a": 1,
     "e": "El llamamiento cubre la falta absoluta de un congresista (fallecimiento, condena penal que ordena su inhabilidad, renuncia): se llama al siguiente en la lista. Es un acto electoral cuestionable por nulidad electoral, como precisó el docente.",
     "b": "Ley 5ª/1992 · CPACA art. 139 · Clase Urueta"
    },
    {
     "t": 3,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "af": "El acto administrativo goza de presunción de legalidad y es, por regla general, de obligatorio cumplimiento mientras no sea suspendido o anulado por el juez",
     "rz": "la presunción de legalidad garantiza la eficacia de la función administrativa, sin perjuicio del control judicial que puede desvirtuarla",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la presunción de legalidad (base del régimen de los actos administrativos) los hace ejecutivos y ejecutorios; solo el juez, mediante los medios de control del CPACA, puede desvirtuarla (nulidad, suspensión provisional).",
     "b": "CPACA · Clase Urueta"
    },
    {
     "t": 2,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "q": "Son medios de control del CPACA distintos de la nulidad electoral:",
     "s": [
      "La nulidad simple (art. 137)",
      "La nulidad y restablecimiento del derecho (art. 138)",
      "La reparación directa (art. 140)",
      "La acción de tutela contra la ley"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: nulidad simple, nulidad y restablecimiento, y reparación directa son medios de control del CPACA. La 4 es falsa: la tutela no procede contra la ley en abstracto (art. 6 D. 2591/1991) y no es un medio de control contencioso.",
     "b": "CPACA arts. 137, 138, 140"
    },
    {
     "t": 1,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "q": "La NULIDAD Y RESTABLECIMIENTO DEL DERECHO se distingue de la nulidad simple porque:",
     "o": [
      "No requiere acto administrativo",
      "Además de la anulación del acto (generalmente particular), persigue el restablecimiento del derecho subjetivo lesionado y, en su caso, la reparación del daño",
      "Solo procede contra actos generales",
      "Es imprescriptible"
     ],
     "a": 1,
     "e": "La nulidad y restablecimiento (art. 138 CPACA) ataca actos que lesionan derechos subjetivos y busca, además de la nulidad, restablecer el derecho e indemnizar; la nulidad simple protege la legalidad objetiva (actos generales, o particulares con interés para la legalidad) y no persigue restablecimiento individual.",
     "b": "CPACA arts. 137-138 · Clase Urueta"
    },
    {
     "t": 1,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "q": "La SUSPENSIÓN PROVISIONAL de un acto administrativo en el proceso contencioso:",
     "o": [
      "Es automática con la sola presentación de la demanda",
      "Es una medida cautelar que el juez decreta cuando la violación de las normas invocadas surge del análisis del acto y su confrontación con las normas superiores o con las pruebas allegadas",
      "Solo la puede pedir la administración",
      "Procede únicamente en nulidad electoral"
     ],
     "a": 1,
     "e": "La suspensión provisional (arts. 229-231 CPACA) es una cautelar que exige que la infracción surja del acto confrontado con las normas superiores o con las pruebas; ya no requiere una violación 'manifiesta' como en el régimen anterior, pero sí un juicio de probabilidad de la ilegalidad.",
     "b": "CPACA arts. 229-231 · Clase Urueta"
    },
    {
     "t": 3,
     "c": "Acto Administrativo y Control Judicial · Urueta (ICDP)",
     "af": "La resolución que hace un nombramiento en un concurso de méritos es un acto administrativo susceptible de control judicial",
     "rz": "todo acto que produce efectos jurídicos y proviene del ejercicio de la función administrativa está sujeto al control de legalidad ante la jurisdicción de lo contencioso administrativo",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: fue la duda resuelta en clase — los actos de nombramiento derivados de concursos son actos administrativos controlables (por nulidad electoral si califican como acto electoral, o por nulidad y restablecimiento según el caso), pues emanan de la función administrativa.",
     "b": "CPACA · Clase Urueta"
    },
    {
     "t": 1,
     "c": "Contrato Estatal y Electoral · Calero Tafur (ICDP)",
     "q": "Cuando la JURISDICCIÓN DE LO CONTENCIOSO ADMINISTRATIVO produce el acto (p. ej., el Consejo de Estado designa magistrados de tribunal), el control de ese acto corresponde a:",
     "o": [
      "El mismo Consejo de Estado que lo profirió",
      "La jurisdicción ordinaria (la Corte Suprema de Justicia), en un esquema de control cruzado",
      "La Corte Constitucional en única instancia",
      "No hay control posible"
     ],
     "a": 1,
     "e": "Regla de control cruzado destacada en clase: cuando el acto lo produce la propia jurisdicción contenciosa, lo controla la ordinaria (la Corte Suprema controla decisiones del Consejo de Estado y viceversa), para preservar la imparcialidad. Aplica a designaciones que, siendo materialmente de nombramiento, son revisables por nulidad electoral.",
     "b": "Jurisprudencia · Clase María Andrea Calero"
    },
    {
     "t": 1,
     "c": "Contrato Estatal y Electoral · Calero Tafur (ICDP)",
     "q": "Para escoger el medio de control adecuado frente a un nombramiento cuestionado, la docente insistió en identificar:",
     "o": [
      "El color político del nominado",
      "El móvil y la finalidad de la demanda (las pretensiones concretas del actor), pues de ellos depende si procede la nulidad electoral o la nulidad y restablecimiento del derecho",
      "El domicilio del demandante",
      "La cuantía del salario del cargo"
     ],
     "a": 1,
     "e": "El móvil y la finalidad (las pretensiones) orientan la escogencia: si se persigue la sola legalidad del acto electoral, nulidad electoral; si se busca además restablecer un derecho subjetivo del aspirante, nulidad y restablecimiento. Leer la intención de la demanda es clave para no equivocar la vía.",
     "b": "CPACA arts. 138-139 · Clase Calero"
    },
    {
     "t": 2,
     "c": "Contrato Estatal · módulos ICDP",
     "q": "Son principios de la contratación estatal (Ley 80 de 1993 y concordantes):",
     "s": [
      "Transparencia",
      "Economía",
      "Responsabilidad",
      "Secreto y reserva de todas las etapas del proceso de selección"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3: transparencia, economía y responsabilidad son principios rectores (art. 23 Ley 80/1993), junto con la selección objetiva. La 4 es falsa: rige la publicidad, no el secreto; la reserva es excepcional.",
     "b": "Ley 80/1993 art. 23"
    },
    {
     "t": 1,
     "c": "Contrato Estatal · módulos ICDP",
     "q": "El medio de control de CONTROVERSIAS CONTRACTUALES (art. 141 CPACA) procede para:",
     "o": [
      "Atacar actos electorales",
      "Que se declare la existencia o nulidad del contrato estatal, su incumplimiento, y se ordenen las restituciones, indemnizaciones o revisiones a que haya lugar",
      "Reclamar daños por hechos u omisiones ajenos a todo contrato",
      "Cuestionar leyes"
     ],
     "a": 1,
     "e": "Las controversias contractuales (art. 141 CPACA) permiten discutir la existencia, validez, interpretación, revisión y cumplimiento del contrato estatal y las pretensiones consecuenciales. Se distingue de la reparación directa (daños extracontractuales) y de la nulidad electoral.",
     "b": "CPACA art. 141"
    },
    {
     "t": 3,
     "c": "Contrato Estatal y Electoral · Calero Tafur (ICDP)",
     "af": "Un acto que designa a un magistrado de tribunal, aunque materialmente sea un nombramiento, puede ser controlable por el medio de control de nulidad electoral",
     "rz": "la jurisprudencia ha entendido con amplitud el objeto de la nulidad electoral, que abarca elecciones, nombramientos y llamamientos de dignatarios y funcionarios",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: la docente mostró la amplitud del medio de control de nulidad electoral, que cobija nombramientos (no solo elecciones por voto popular), incluidos los de altos funcionarios designados por corporaciones judiciales.",
     "b": "CPACA art. 139 · Clase Calero"
    },
    {
     "t": 1,
     "c": "Extinción de Dominio · Páez (ICDP)",
     "q": "La acción de EXTINCIÓN DE DOMINIO (Ley 1708 de 2014) se caracteriza por ser:",
     "o": [
      "Una pena accesoria dentro del proceso penal",
      "Una acción autónoma, real, de contenido patrimonial y de naturaleza jurisdiccional, independiente de la responsabilidad penal del afectado",
      "Un trámite administrativo de la Fiscalía",
      "Una medida cautelar transitoria"
     ],
     "a": 1,
     "e": "La extinción de dominio es autónoma e independiente de la acción penal (art. 18 Ley 1708/2014): recae sobre los bienes (acción real), no requiere condena penal previa ni la sobrevive, y persigue declarar la pérdida del derecho de dominio a favor del Estado sin contraprestación.",
     "b": "Ley 1708/2014 arts. 15-18 · Clase Juan Camilo Páez"
    },
    {
     "t": 2,
     "c": "Extinción de Dominio · Páez (ICDP)",
     "q": "Son causales de extinción de dominio (Ley 1708 de 2014) los bienes que:",
     "s": [
      "Provienen directa o indirectamente de una actividad ilícita",
      "Han sido utilizados como medio o instrumento para la comisión de actividades ilícitas",
      "Constituyen un incremento patrimonial no justificado",
      "Pertenecen a un tercero de buena fe exenta de culpa"
     ],
     "a": 0,
     "e": "Correctas 1, 2 y 3 (art. 16 Ley 1708/2014): origen ilícito, instrumento del delito e incremento injustificado son causales. La 4 es precisamente el límite de la acción: el tercero de buena fe exenta de culpa está protegido y sus bienes no se extinguen.",
     "b": "Ley 1708/2014 arts. 16 y 3"
    },
    {
     "t": 3,
     "c": "Extinción de Dominio · Páez (ICDP)",
     "af": "La extinción de dominio no vulnera la garantía de la propiedad privada del artículo 58 constitucional",
     "rz": "la Constitución solo protege la propiedad adquirida con arreglo a las leyes civiles y con justo título, no la que tiene origen o destinación ilícita",
     "a": 0,
     "e": "Ambas verdaderas y la razón explica la afirmación: el art. 34 C.P. autoriza la extinción por sentencia judicial en casos de enriquecimiento ilícito, perjuicio al patrimonio público o grave deterioro de la moral social; la propiedad protegida (art. 58) es la de origen lícito, de modo que no hay lesión a la garantía.",
     "b": "C.P. arts. 34 y 58 · Ley 1708/2014 · Clase Páez"
    },
    {
     "t": 1,
     "c": "Justicia y Paz · Pérez Alarcón (ICDP)",
     "q": "Las Salas de Justicia y Paz (Ley 975 de 2005) tienen competencia para juzgar:",
     "o": [
      "Solo delitos de narcotráfico",
      "Cualquier delito cometido durante y con ocasión de la pertenencia al grupo armado organizado al margen de la ley, respecto de personas postuladas por el Gobierno e imputadas por la Fiscalía",
      "Exclusivamente crímenes de lesa humanidad",
      "Delitos comunes de personas no desmovilizadas"
     ],
     "a": 1,
     "e": "Las Salas de Justicia y Paz pueden juzgar cualquier delito cometido en virtud del conflicto por postulados (aunque el grueso sean crímenes de guerra y de lesa humanidad). Los delitos ajenos a la militancia —narcotráfico y homicidios a título personal— no acceden a los beneficios, como precisó el docente.",
     "b": "Ley 975/2005 · Clase Carlos Pérez"
    }
   ]
  }
 ],
 "materiales": [
  {
   "modulo": "Accin de Tutela",
   "url": "https://drive.google.com/drive/folders/1ZHcVOd7mJf8fUOk6QTBTEJ94dD9MK8K2",
   "archivos": [
    "Incidente de desacato en la accin de tutela -precongreso Yopal Laura Huertas.pptx",
    "Transcripcio n Laura Huertas Montero.txt",
    "bibliograf a complementaria capacitacin tutela.docx",
    "m11-8.pdf"
   ]
  },
  {
   "modulo": "Acto administrativo y control judicial",
   "url": "https://drive.google.com/drive/folders/1BlK_P29fqs7R5TnyFSTwhH8aSmUg3nVq",
   "archivos": [
    "Control judicial del acto administrativo - ICDP.pptx",
    "Copia de He ctor Santaella. Debates y dilemas en materia de control judicial del acto administrativo.pdf",
    "He ctor Santaella. Debates y dilemas en materia de control judicial del acto administrativo.pdf",
    "Transcripcio n Samuel Ureta Rojas.txt"
   ]
  },
  {
   "modulo": "Aptitudes y competencias",
   "url": "https://drive.google.com/drive/folders/1k-9PpgRLwYP6S51JZPx6rBLnIwByVU7m",
   "archivos": [
    "Copia de Competencias y aptitudes - Paul Cifuentes.pptx.pdf",
    "Copia de Links de consulta.rtf",
    "Copia de Operadores lo gicos.docx",
    "Copia de Transcripcio n Paul Cifuentes.txt"
   ]
  },
  {
   "modulo": "Argumentacin jurdica",
   "url": "https://drive.google.com/drive/folders/1BUXXCIb22ZcKYgfTTFmFkTIrX1x15alh",
   "archivos": [
    "452 modulo argumentacion pj.pdf",
    "Curso-de-Argumentacion-Juridica-Manuel-Atienza.pdf",
    "La-guerra-de-las-falacias-by-Manuel-Atienza-z-lib.org .pdf",
    "Transcripcio n Daniel Ricardo Sarmiento 1.txt",
    "Transcripcio n Daniel Ricardo Sarmiento 2.txt",
    "sesgos-cognitivos-toma-de-decisiones-kohan.pdf"
   ]
  },
  {
   "modulo": "Aspectos Procesales",
   "url": "https://drive.google.com/drive/folders/1MywutlDlaYHXHxDUWZntYOc_CNa6mEU3",
   "archivos": [
    "ICDP PROCESAL ADMINISTRATIVO 2026.pptx",
    "Transcripcio n Ricardo Ricardo Ezqueda.txt"
   ]
  },
  {
   "modulo": "Aspectos procesales de la responsabilidad del Estado",
   "url": "https://drive.google.com/drive/folders/148SdptEHc8xeRcIifIVTPoXGH6UbZA6V",
   "archivos": [
    "Transcripcio n Marti n Bermu dez Mun oz.txt"
   ]
  },
  {
   "modulo": "Bienes y tierras",
   "url": "https://drive.google.com/drive/folders/1ePuAMjUreCqyB9T7-vpjgxR6g5gZxIxo",
   "archivos": [
    "20260820 DT Bienes y Tierras ICDP Convocatoria 28.pdf",
    "Transcripcio n Jaime Gusto Correa.txt"
   ]
  },
  {
   "modulo": "Competencias aptitudes y o habilidades 1",
   "url": "https://drive.google.com/drive/folders/170M6xvNHYEv0Ag4NKgxuIJhgHY1ffP3m",
   "archivos": [
    "ESTRUCTURAS DE PRUEBAS EN CONCURSOS 22 AGOSTO 2026.pdf",
    "FORMATO MODELO DE PRUEBAS DE JUICIO SITUACIONAL PJS.docx",
    "FORMATOS Y MODELOS DE PRUEBAS ESCRITAS-25 JULIO 2026.pdf",
    "LAS PRUEBAS EN LA SELECCIO N DE PERSONAL 18 DE JULIO 2026.pdf",
    "Transcripcio n Giovanna Rosso 3.txt",
    "Transcripcio n Giovanna Rosso London o 2.txt",
    "Trasncripcio n Giovanna Rosso London o.txt"
   ]
  },
  {
   "modulo": "Competencias aptitudes y o habilidades 2",
   "url": "https://drive.google.com/drive/folders/170M6xvNHYEv0Ag4NKgxuIJhgHY1ffP3m",
   "archivos": [
    "ESTRUCTURAS DE PRUEBAS EN CONCURSOS 22 AGOSTO 2026.pdf",
    "FORMATO MODELO DE PRUEBAS DE JUICIO SITUACIONAL PJS.docx",
    "FORMATOS Y MODELOS DE PRUEBAS ESCRITAS-25 JULIO 2026.pdf",
    "LAS PRUEBAS EN LA SELECCIO N DE PERSONAL 18 DE JULIO 2026.pdf",
    "Transcripcio n Giovanna Rosso 3.txt",
    "Transcripcio n Giovanna Rosso London o 2.txt",
    "Trasncripcio n Giovanna Rosso London o.txt"
   ]
  },
  {
   "modulo": "Competencias aptitudes y o habilidades 3",
   "url": "https://drive.google.com/drive/folders/170M6xvNHYEv0Ag4NKgxuIJhgHY1ffP3m",
   "archivos": [
    "ESTRUCTURAS DE PRUEBAS EN CONCURSOS 22 AGOSTO 2026.pdf",
    "FORMATO MODELO DE PRUEBAS DE JUICIO SITUACIONAL PJS.docx",
    "FORMATOS Y MODELOS DE PRUEBAS ESCRITAS-25 JULIO 2026.pdf",
    "LAS PRUEBAS EN LA SELECCIO N DE PERSONAL 18 DE JULIO 2026.pdf",
    "Transcripcio n Giovanna Rosso 3.txt",
    "Transcripcio n Giovanna Rosso London o 2.txt",
    "Trasncripcio n Giovanna Rosso London o.txt"
   ]
  },
  {
   "modulo": "Consejo Seccionales de la Judicatura",
   "url": "https://drive.google.com/drive/folders/1afXZ1GvenTE_MbXep8j6WdpKmPecZ4bu",
   "archivos": [
    "Microcurr culo CONSEJO SECCIONAL DE LA JUDICATURA ajustado jul 14 2026.pdf",
    "Transcripcio n De bora Guerra.rtf"
   ]
  },
  {
   "modulo": "Contrato estatal y controversias contractuales Derecho electoral",
   "url": "https://drive.google.com/drive/folders/1Joc1tRCMuu6gyekPWL63QEUuTOIcpDA1",
   "archivos": [
    "FalloAMerlanoNulidad.pdf",
    "Lecturas.rtf",
    "SE-DECLARA-NULA-ELECCIO N-DE-LA-GOBERNADORA-DE-LA-GUAJIRA.pdf",
    "Transcripcio n Mari a Andrea Calero Tafur.txt"
   ]
  },
  {
   "modulo": "Datos Diplomado Convocatoria No. 28",
   "url": "https://drive.google.com/drive/folders/1aq8wjjF4oSXOza1mQR9L95MunwxMRsdj",
   "archivos": []
  },
  {
   "modulo": "Derecho Constitucional",
   "url": "https://drive.google.com/drive/folders/1rAdIpoHys2eQVxL0k2XJrUL8qWjpuE97",
   "archivos": [
    "Copia de Derecho Constitucional 2026 - Edgar Andre s Quiroga Natale.pdf",
    "Copia de Portada Libro Derecho y Justicia Constitucional 2024 - Edgar Andre s Quiroga Natale 1 .pdf",
    "Copia de Transcripcio n Edgar Andre s Quiroga Natale.txt",
    "Derecho Constitucional 2026 - Edgar Andre s Quiroga Natale.pdf",
    "Portada Libro Derecho y Justicia Constitucional 2024 - Edgar Andre s Quiroga Natale 1 .pdf",
    "Transcripcio n Edgar Andre s Quiroga Natale.txt"
   ]
  },
  {
   "modulo": "Derecho Laboral Colectivo",
   "url": "https://drive.google.com/drive/folders/1BgACG8-LfZiaSusjpcbOtpwbnzvWIYyp",
   "archivos": [
    "Derecho Laboral Colectivo Unificado 4 horas.pptx",
    "Derecho laboral colectivo.pptx",
    "Guion estudio Derecho Laboral Colectivo Convocatoria 28.docx",
    "Transcripcioo n Mo nica Hidalgo.txt"
   ]
  },
  {
   "modulo": "Derecho Laboral Individual",
   "url": "https://drive.google.com/drive/folders/1W2PbN6ktR-_WxFP4fvE-hi7Y4427t6Lm",
   "archivos": [
    "Pla Rodriguez Americo - Los principios del derecho del trabajo.pdf",
    "Presentacio n CONVOCATORIA 28. Derecho Laboral Individual.pptx",
    "Presentacion Derecho Laboral Individual.pptx",
    "SL1439-2021.pdf",
    "SL2857-2023.pdf",
    "SL5288-2021.doc",
    "Transcripcio n Edgar David Pe rez.txt"
   ]
  },
  {
   "modulo": "Derecho Penal General",
   "url": "https://drive.google.com/drive/folders/1KgcceOE5u6aea1sgf-ulc4Q-cdxF_1K_",
   "archivos": [
    "CASO 1.pdf",
    "Transcripcio n Jose Mari a Pela ez.rtf"
   ]
  },
  {
   "modulo": "Derecho de infancia y adolescencia",
   "url": "https://drive.google.com/drive/folders/1ePg0oQ21wK2fqrc7cDE8CJ3TgCAglqX7",
   "archivos": [
    "Bibliografi a sobre derechos de la nin ez.rtf",
    "Proceso Administrativo de Restablecimiento de Derechos.pdf",
    "Transcripcio n Natalia Margarita Rueda Vallejo.rtf"
   ]
  },
  {
   "modulo": "Enfoques Diferenciales Derechos humanos",
   "url": "https://drive.google.com/drive/folders/1uxBvMkKfKt6i9VrwS1AfLI9oOUfwnB0_",
   "archivos": [
    "CASO BEDOYA LIMA Y OTRA VS. COLOMBIA.pdf",
    "Clase de Derechos Humanos.pptx",
    "Derechos humanos qu son tipos ejemplos y cmo se protegen.pdf",
    "Educacin jur dica en el posconflicto Derechos humanos y mecanismos de proteccin.pdf",
    "Enfoques Diferenciales y Justicia.pptx",
    "Herramientas para la aplicacin del enfoque de g nero en la administracin de justicia.pdf",
    "Interseccionalidad.pdf",
    "Ley Jineth bedoya.pdf",
    "Mdulo de Autoformacin Perspectivas de G nero en el Acceso a la Justicia.pdf",
    "Mdulo de Formacin Autodirigida T cnicas de Interrogatorio con Enfoque Diferencial de Sujetos .pdf",
    "STC9593-2026.pdf",
    "Transcripccio n Clase Liliana Rojas.txt"
   ]
  },
  {
   "modulo": "Extincin de dominio",
   "url": "https://drive.google.com/drive/folders/1KTuU2Ns1e6MYcoOy_RJfz9KYCg4xaAnV",
   "archivos": [
    "Capacitacion Extincion Dominio Convocatoria 28 2.pptx",
    "Transcripcio n Juan Camilo Pa ez.rtf"
   ]
  },
  {
   "modulo": "Filosofa del Derecho",
   "url": "https://drive.google.com/drive/folders/1NZlU5wnzHkjbAiv1jnMpSjucivu0htmA",
   "archivos": [
    "FILOSOF A DEL DERECHO - ICDP.pptx",
    "Rbrica ICDP.pdf",
    "TALLER 2 ICDP.pdf",
    "Transcripcio n Edgar Fabian Garzo n Buenaventura.txt"
   ]
  },
  {
   "modulo": "Justicia y Paz",
   "url": "https://drive.google.com/drive/folders/15FpYJA4iATAH8JSbWS6xyZIwclJrVeR0",
   "archivos": [
    "JUSTICIA Y PAZ. ICDP 2026.pdf",
    "Transcripcio n Carlos Andre s Pe rez .rtf"
   ]
  },
  {
   "modulo": "Ley 2213 de 2022",
   "url": "https://drive.google.com/drive/folders/1Tfmj11oULcxpu3umBNCBtEiICePne21D",
   "archivos": [
    "Ley 2213 de 2022.pdf",
    "Transcripcio n Nattan Nisimblat Murillo.txt"
   ]
  },
  {
   "modulo": "Ley Estatutaria de Administracin de Justicia",
   "url": "https://drive.google.com/drive/folders/1BUXXCIb22ZcKYgfTTFmFkTIrX1x15alh",
   "archivos": [
    "452 modulo argumentacion pj.pdf",
    "Curso-de-Argumentacion-Juridica-Manuel-Atienza.pdf",
    "La-guerra-de-las-falacias-by-Manuel-Atienza-z-lib.org .pdf",
    "Transcripcio n Daniel Ricardo Sarmiento 1.txt",
    "Transcripcio n Daniel Ricardo Sarmiento 2.txt",
    "sesgos-cognitivos-toma-de-decisiones-kohan.pdf"
   ]
  },
  {
   "modulo": "Obligaciones y contratos",
   "url": "https://drive.google.com/drive/folders/1TjSze-u405NyCc5TxDYf3XJ92m5pTpTO",
   "archivos": [
    "Transcripcio n Daniel Ricardo Sarmiento.rtf",
    "libros-derecho-abierto-uniandes 1 .pdf"
   ]
  },
  {
   "modulo": "Proceso Laboral",
   "url": "https://drive.google.com/drive/folders/19A7Y4Q6vwVb3YJIwacvxCU_R1OeSLjOU",
   "archivos": [
    "Links de Consulta.rtf",
    "Samir Alberto Bonett Ortiz - Proceso laboral 24.07.26.docx",
    "Transcripcio n Samir Bonett Ortiz.txt"
   ]
  },
  {
   "modulo": "Proceso Penal",
   "url": "https://drive.google.com/drive/folders/1hbL-W6thGYgx2HtqLUemcT-q06Ff-Vo4",
   "archivos": [
    "CARTILLA ESTRUCTURA DEL PROCESO.pdf",
    "CARTILLA PPIO OPORTUNIDAD.pdf",
    "MODULO PROCESAL PENAL.pptx",
    "SISTEMA PROBATORIO - JJU.pdf",
    "Transcripcio n Luisa Caldas Botero.txt"
   ]
  },
  {
   "modulo": "Responsabilidad Civil",
   "url": "https://drive.google.com/drive/folders/1ecCHg6GGwJcl9VsIgTkAqhkQuLud63tI",
   "archivos": [
    "Libro DanS os.pdf",
    "PPT Clase ICDP Agosto 2026.pptx",
    "SC072-2025 2013-00141-01 .pdf",
    "SC780-2020-2010-00053-01.pdf",
    "Transcripcio n Maximiliano Aramburo Calle.txt"
   ]
  },
  {
   "modulo": "Responsabilidad del Estado",
   "url": "https://drive.google.com/drive/folders/1BWrZwwBEOisXjkmHQGwshF-3d9Lbgn7M",
   "archivos": [
    "15001-23-31-000-2000-03838-01 19146 .pdf",
    "2019-00169-01 Tutela Unificacio n Privacio n de la Libertad copia.pdf",
    "25000-23-26-000-2001-00852-01 28675 .pdf",
    "25000-23-26-000-2003-00208-01 28769 IJ completa.pdf",
    "41793 Responsabilidad me dica Fallecimiento Recien nacido.docx",
    "42990 - Sentencia Supervalores NV F.docx",
    "43647 error judicial Trebilcock - Sancio n abogado.docx",
    "44.572 UNIFICACION PERJUICIOS MATERIALES DAN O EMERGENTE LUCRO CENSANTE.docx",
    "44670 Afectacio n ambiental cerros orientales NV SA F 63 .docx",
    "44670 Afectacio n ambiental cerros orientales NV SA F.docx",
    "45518 Amputacio n pierna .docx",
    "51012 RPG Salvamento F.docx",
    "54064 masacre Currulao F.docx",
    "59969- Secuestro.pdf",
    "68702 AG.- Nin os fundacio n.pdf",
    "ART. DANZ OS DERECHOS FUNDAMENTALES copia.pdf",
    "C-037-96 copia.rtf",
    "C-038-06 copia.rtf",
    "C-644-11 copy.rtf",
    "CE SENTENCIA UNIFICACIO N PENSIO N INVALIDEZ NO EXCLUYE LUCRO CESANTE.pdf",
    "CE-29-julio-de-1947-El-Siglo-c.-Nacion 1 .pdf",
    "Caducidad lesa humanidad.pdf",
    "Dan o emergente.pdf",
    "Dialnet-OrigenYEvolucionDeLasTeoriasSobreLaResponsabilidad-4696257 copia.pdf",
    "F15001233100020000383801S3ADJUNTASENTENCIA20150422112254.doc",
    "Incendio causa determinante.docx",
    "Inexistencia de titulos.pdf",
    "LA PROBABILIDAD PREPONDERANTE COMO CRITERIO DE CAUSALIDAD EN LA RESPONSABILIDAD CIVIL EXTRACONTRACTUAL.pdf",
    "Las causales eximentes de responsabilidad.pdf",
    "Las formas de reparacin en la responsabilidad del Estado- hacia su unificacin sustancial en todas las acciones contra el Estado.pdf",
    "Pe rdida de oportunidad en me dica.pdf",
    "Privacin injusta masiva.docx",
    "Pro logo responsabilidad del Estado GSL.pdf",
    "Referentes dan o inmaterial Consejo de Estado.pdf",
    "Responsabilidad actos del constituyenteSentencia 470 de 1995 Consejo de Estado.pdf",
    "Responsabilidad extracontractual.pdf.pdf",
    "Responsabilidad por actos del constituyente.docx",
    "S-21-07-1922-GJ-29-218.pdf",
    "causa determinante.pdf",
    "club el nogal.doc",
    "iii UNIFICACION ENRIQUECIMIENTO SIN CAUSA.doc",
    "para metros de la prueba del dan o antijuri dico y los perjuicios en la jurisprudencia del consejo de estado.pdf",
    "responsabilidad extracontracual del estado derivada de la actividad contractual casos excepcionales.pdf",
    "riesgo excecpcional.pdf"
   ]
  },
  {
   "modulo": "Seguridad Social",
   "url": "https://drive.google.com/drive/folders/1Nz3_kkCIDSOaZnCTwtn2O6Pud4X4Flwb",
   "archivos": [
    "Presentacion Principios Ley 100.pptx",
    "Transcripcio n Carlos Adolfo Prieto Monroy.txt",
    "ppt clase pensiones.pptx"
   ]
  },
  {
   "modulo": "Sociedades",
   "url": "https://drive.google.com/drive/folders/1l_ysGzUOTxxUozMb8SnT27L0sG0g_SxQ",
   "archivos": [
    "Ley 222 de 1995.pdf",
    "Transcripcio n Omar Ca rdenas Caicedo.txt"
   ]
  },
  {
   "modulo": "Teora General de la Prueba",
   "url": "https://drive.google.com/drive/folders/19DVAcY8i1TvOALDSIii_ISUwOLfYLjG7",
   "archivos": [
    "ICDP DIPLOMADO CONVOCATORIA RJ - TEORI A GENERAL DE LA PRUEBA.pdf",
    "Transcripcio n Ulises Canosa Sua rez.txt"
   ]
  },
  {
   "modulo": "Teora General del Proceso",
   "url": "https://drive.google.com/drive/folders/1mzIrvzVR8kE3uDEbkF3CpFKTI9n1j7jH",
   "archivos": [
    "260715 Teori a general del proceso - Aspectos clave Curso jueces y magistrados .pdf",
    "Links de consulta.txt",
    "Transcripcio n Mo nica Alejandra Leo n Gil.txt"
   ]
  }
 ],
 "driveUrl": "https://drive.google.com/drive/folders/1aq8wjjF4oSXOza1mQR9L95MunwxMRsdj"
};
