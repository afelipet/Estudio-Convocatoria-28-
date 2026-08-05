/* ═══════════════════════════════════════════════════════════════════
   DIPLOMADO CONVOCATORIA No. 28 — ICDP · Banco completo de preguntas
   ═══════════════════════════════════════════════════════════════════
   CONTENIDO: 12 tandas · 175 preguntas
   L  · Derecho Laboral y Seguridad Social (15)
   C1-C2 · Banco básico civil/procesal Tipo I (25 + 25)
   P1-P2 · Simulacro metodología PGN Tipos I-II-III (25 + 25)
   A1-A6 · Nivel avanzado combinado (10 c/u)
   ───────────────────────────────────────────────────────────────────
   PARA AGREGAR UN DÍA NUEVO DEL DIPLOMADO: pide a Claude la tanda "en
   el formato data.js del sitio" y pega el objeto que te devuelva justo
   después de la línea  dias: [  , terminando con una coma.
   Formato de cada pregunta (a: 0=A, 1=B, 2=C, 3=D):
   Tipo I : {t:1,c,q,o:[4 opciones],a,e,b}
   Tipo II: {t:2,c,q,s:[4 afirmaciones],a,e,b}  (A=1,2,3 · B=1,3 · C=2,4 · D=solo 4)
   Tipo III:{t:3,c,af,rz,a,e,b}
   ═══════════════════════════════════════════════════════════════════ */

const DIPLOMADO = {
  "titulo": "Diplomado Convocatoria No. 28 · ICDP",
  "subtitulo": "Banco de preguntas · Metodología PGN (Tipos I, II y III) · Juez Civil Municipal",
  "fuente": "https://icdp.org.co/diplomado-convocatoria-no-28/",
  "dias": [
    {
      "id": "laboral-ejrlb",
      "numero": "L",
      "fecha": "Tanda especial",
      "titulo": "Derecho Laboral y Seguridad Social · Módulos EJRLB",
      "docente": "Ejes: individual, colectivo, procesal y seguridad social",
      "resumen": "Set de 15 preguntas construido sobre los ejes temáticos de los módulos laborales de la Escuela Judicial Rodrigo Lara Bonilla, actualizado con la reforma laboral (Ley 2466 de 2025) y la reforma pensional (Ley 2381 de 2024).",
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
        }
      ]
    },
    {
      "id": "civil-basico-1",
      "numero": "C1",
      "fecha": "Banco básico",
      "titulo": "Civil y Procesal · Fundamentos I (Tipo I)",
      "docente": "Módulos EJRLB · CGP y eje temático del cargo",
      "resumen": "Primera mitad del banco básico de fundamentos (preguntas de única respuesta): CGP, régimen probatorio y derecho civil sustancial.",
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
        }
      ]
    },
    {
      "id": "civil-basico-2",
      "numero": "C2",
      "fecha": "Banco básico",
      "titulo": "Civil y Procesal · Fundamentos II (Tipo I)",
      "docente": "Módulos EJRLB · CGP y eje temático del cargo",
      "resumen": "Segunda mitad del banco básico: civil sustancial, constitucional y tutela, módulos transversales EJRLB y organización judicial.",
      "preguntas": [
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
        }
      ]
    },
    {
      "id": "pgn-1",
      "numero": "P1",
      "fecha": "Metodología PGN",
      "titulo": "Simulacro metodología PGN · Parte I",
      "docente": "Tipos I, II y III · Guía de pruebas PGN",
      "resumen": "Primera mitad del simulacro con los tres tipos de ítem de la guía de la Procuraduría, sobre el temario del cargo de Juez Civil Municipal.",
      "preguntas": [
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
          "q": "La notificación realizada por medios electrónicos se entiende surtida",
          "o": [
            "el mismo día del envío del mensaje de datos",
            "al día siguiente del envío",
            "transcurridos dos días hábiles siguientes al envío, y los términos corren a partir del día siguiente",
            "cuando el destinatario confirme su recepción"
          ],
          "a": 2,
          "e": "Regla de los dos días del art. 8º de la Ley 2213 de 2022; su alcance frente a la acción de tutela fue unificado por la Corte Constitucional en la sentencia SU-487 de 2024.",
          "b": "Art. 8º Ley 2213 de 2022 · Art. 291 CGP · SU-487/24"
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
          "t": 1,
          "c": "Derecho Procesal Civil",
          "q": "El desistimiento tácito por inactividad opera cuando el proceso permanece inactivo en primera o única instancia durante",
          "o": [
            "seis meses",
            "un año",
            "dos años en todos los casos",
            "tres años"
          ],
          "a": 1,
          "e": "El art. 317 num. 2 del CGP ordena la terminación cuando el expediente permanece inactivo un (1) año en primera o única instancia; el término es de dos años si el fenómeno se repite en el mismo proceso.",
          "b": "Art. 317 CGP"
        },
        {
          "t": 1,
          "c": "Régimen Probatorio",
          "q": "En el CGP, el decreto de pruebas de oficio es",
          "o": [
            "una facultad discrecional del juez",
            "un deber del juez cuando resulten útiles para verificar los hechos",
            "procedente solo a solicitud del Ministerio Público",
            "exclusivo de la segunda instancia"
          ],
          "a": 1,
          "e": "El art. 170 del CGP emplea el imperativo: el juez «deberá» decretar pruebas de oficio cuando sean útiles para la verificación de los hechos relacionados con las alegaciones de las partes.",
          "b": "Arts. 169 y 170 CGP"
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
          "t": 1,
          "c": "Régimen Probatorio",
          "q": "En el CGP, la contradicción del dictamen pericial se ejerce principalmente mediante",
          "o": [
            "la objeción por error grave",
            "la solicitud de comparecencia del perito a audiencia o la aportación de otro dictamen",
            "la tacha de falsedad",
            "la apelación del auto que lo decreta"
          ],
          "a": 1,
          "e": "El CGP eliminó la objeción por error grave del régimen anterior; la contradicción se surte interrogando al perito en audiencia o presentando dictamen de contradicción (art. 228 CGP).",
          "b": "Art. 228 CGP"
        },
        {
          "t": 1,
          "c": "Derecho Civil",
          "q": "NO es fuente de las obligaciones según el art. 1494 del Código Civil",
          "o": [
            "el contrato",
            "el cuasicontrato",
            "la costumbre mercantil",
            "el delito"
          ],
          "a": 2,
          "e": "El art. 1494 C.C. enuncia el contrato, el cuasicontrato, el delito, la culpa (cuasidelito) y la ley. La costumbre no figura como fuente autónoma en esa disposición.",
          "b": "Art. 1494 C.C."
        },
        {
          "t": 1,
          "c": "Derecho Civil",
          "q": "La nulidad absoluta de un acto o contrato",
          "o": [
            "solo puede alegarla la parte en cuyo beneficio se estableció",
            "puede y debe ser declarada de oficio por el juez cuando aparezca de manifiesto",
            "se sanea siempre por ratificación de las partes",
            "únicamente puede solicitarla el Ministerio Público"
          ],
          "a": 1,
          "e": "El art. 1742 C.C. (mod. Ley 50 de 1936) permite la declaración oficiosa cuando la nulidad es manifiesta; puede alegarla todo interesado y el Ministerio Público, y solo se ratifica cuando no proviene de objeto o causa ilícita.",
          "b": "Arts. 1741 y 1742 C.C."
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
          "t": 1,
          "c": "Derecho Civil",
          "q": "La compraventa de bienes inmuebles se perfecciona",
          "o": [
            "con el acuerdo verbal sobre cosa y precio",
            "con la entrega material del bien",
            "mediante el otorgamiento de escritura pública",
            "con el registro del pago del precio"
          ],
          "a": 2,
          "e": "Aunque la venta es en principio consensual, el art. 1857 inc. 2º C.C. exige escritura pública para la venta de bienes raíces, servidumbres y sucesiones hereditarias; la tradición se cumple con la inscripción en el registro.",
          "b": "Art. 1857 C.C."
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
          "t": 1,
          "c": "Organización Judicial",
          "q": "El registro de elegibles conformado en los concursos de la Rama Judicial tiene una vigencia de",
          "o": [
            "dos años",
            "tres años",
            "cuatro años",
            "vigencia indefinida"
          ],
          "a": 2,
          "e": "El art. 165 de la Ley 270 de 1996 dispone que el registro de elegibles tiene vigencia de cuatro (4) años.",
          "b": "Art. 165 Ley 270 de 1996"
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
          "q": "Contra los autos proferidos en procesos de única instancia procede:",
          "s": [
            "El recurso de apelación ante el juez civil del circuito",
            "El recurso de súplica",
            "El recurso extraordinario de casación",
            "El recurso de reposición ante el mismo juez"
          ],
          "a": 3,
          "e": "Solo es correcta la opción 4: en única instancia no existe superior funcional, por lo que el único recurso disponible contra los autos es la reposición (arts. 318 y 320 CGP).",
          "b": "Arts. 318 y 320 CGP"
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
        }
      ]
    },
    {
      "id": "pgn-2",
      "numero": "P2",
      "fecha": "Metodología PGN",
      "titulo": "Simulacro metodología PGN · Parte II",
      "docente": "Tipos I, II y III · Guía de pruebas PGN",
      "resumen": "Segunda mitad del simulacro PGN: probatorio, civil, constitucional, módulos transversales y organización judicial.",
      "preguntas": [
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
          "c": "Régimen Probatorio",
          "af": "El juez civil solo puede decretar las pruebas que las partes soliciten oportunamente.",
          "rz": "El artículo 170 del CGP ordena al juez decretar pruebas de oficio cuando sean útiles para la verificación de los hechos relacionados con las alegaciones de las partes.",
          "a": 3,
          "e": "La afirmación es falsa precisamente porque la razón es verdadera: el CGP consagra el decreto oficioso de pruebas como un deber del juez.",
          "b": "Arts. 169 y 170 CGP"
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
          "c": "Constitucional y Tutela",
          "af": "La acción de tutela procede para obtener la protección de los derechos colectivos.",
          "rz": "Los derechos e intereses colectivos se protegen a través de las acciones populares y de grupo.",
          "a": 3,
          "e": "La afirmación es falsa: el art. 6 num. 3 del Decreto 2591 de 1991 declara improcedente la tutela para proteger derechos colectivos. La razón es verdadera: su protección corresponde a las acciones del art. 88 de la Constitución.",
          "b": "Art. 6 num. 3 Decreto 2591 de 1991 · Art. 88 C.P."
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
          "c": "Formación Judicial EJRLB",
          "af": "El juez puede apartarse de la doctrina probable y del precedente exponiendo clara y razonadamente los fundamentos jurídicos que justifican su decisión.",
          "rz": "El registro de elegibles conformado en los concursos de la Rama Judicial tiene una vigencia de cuatro años.",
          "a": 1,
          "e": "Ambas proposiciones son verdaderas (art. 7º CGP y art. 165 Ley 270), pero la vigencia del registro de elegibles nada explica sobre las cargas argumentativas para apartarse del precedente.",
          "b": "Art. 7º CGP · Art. 165 Ley 270 de 1996"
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
          "t": 3,
          "c": "Constitucional y Tutela",
          "af": "El término general para resolver el derecho de petición es de quince días hábiles.",
          "rz": "El juez de tutela debe proferir su fallo dentro del término improrrogable de diez días.",
          "a": 1,
          "e": "Ambas proposiciones son verdaderas (Ley 1755 de 2015 y art. 86 C.P.), pero pertenecen a instituciones distintas: el término de la tutela no explica el término del derecho de petición.",
          "b": "Ley 1755 de 2015 · Art. 86 C.P."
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
          "t": 3,
          "c": "Derecho Procesal Civil",
          "af": "En la audiencia inicial, la inasistencia injustificada de las partes carece de consecuencias probatorias.",
          "rz": "El artículo 372 numeral 4 del CGP dispone que la inasistencia injustificada hace presumir ciertos los hechos susceptibles de confesión en que se funde la demanda o las excepciones, según el caso.",
          "a": 3,
          "e": "La afirmación es falsa justamente porque la razón es verdadera: la norma atribuye a la inasistencia el efecto de confesión presunta, además de consecuencias pecuniarias.",
          "b": "Art. 372 num. 4 CGP"
        }
      ]
    },
    {
      "id": "avanzada-1",
      "numero": "A1",
      "fecha": "Nivel avanzado",
      "titulo": "Tanda avanzada 1 · Filosofía, dogmática y áreas combinadas",
      "docente": "Kelsen, Hart y Radbruch · imprevisión · C-590/05",
      "resumen": "Alta dificultad: filosofía del derecho y dogmática jurídica combinadas con civil, constitucional, laboral, familia y penal.",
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
          "c": "Derecho Laboral",
          "af": "El juez puede declarar la existencia de un contrato de trabajo aunque las partes hayan denominado formalmente la relación como contrato de prestación de servicios.",
          "rz": "El artículo 53 de la Constitución consagra la primacía de la realidad sobre las formalidades establecidas por los sujetos de las relaciones laborales.",
          "a": 0,
          "e": "Ambas son verdaderas y la razón explica la afirmación: el llamado «contrato realidad» es la aplicación directa del principio constitucional de primacía de la realidad, verificados los tres elementos del art. 23 del CST.",
          "b": "Art. 53 C.P. · Art. 23 CST"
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
        }
      ]
    },
    {
      "id": "avanzada-2",
      "numero": "A2",
      "fecha": "Nivel avanzado",
      "titulo": "Tanda avanzada 2 · Filosofía, dogmática y áreas combinadas",
      "docente": "Dworkin y Alexy · simulación · juicio de sustitución",
      "resumen": "Alta dificultad: filosofía del derecho y dogmática jurídica combinadas con civil, constitucional, laboral, familia y penal.",
      "preguntas": [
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
        }
      ]
    },
    {
      "id": "avanzada-3",
      "numero": "A3",
      "fecha": "Nivel avanzado",
      "titulo": "Tanda avanzada 3 · Filosofía, dogmática y áreas combinadas",
      "docente": "Bobbio y Ross · solidaridad · estado de cosas inconstitucional",
      "resumen": "Alta dificultad: filosofía del derecho y dogmática jurídica combinadas con civil, constitucional, laboral, familia y penal.",
      "preguntas": [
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
          "t": 3,
          "c": "Derecho Penal",
          "af": "En los delitos de comisión por omisión, el resultado solo puede imputarse a quien ostente una posición de garante respecto del bien jurídico.",
          "rz": "La posición de garante surge exclusivamente de la ley y del contrato.",
          "a": 2,
          "e": "La afirmación es verdadera (art. 25 C.P.). La razón es falsa: además de las fuentes formales, el Código reconoce la asunción voluntaria de protección, la comunidad de vida, la actividad conjunta riesgosa y la injerencia (creación precedente de un riesgo).",
          "b": "Art. 25 Ley 599 de 2000"
        }
      ]
    },
    {
      "id": "avanzada-4",
      "numero": "A4",
      "fecha": "Nivel avanzado",
      "titulo": "Tanda avanzada 4 · Filosofía, dogmática y áreas combinadas",
      "docente": "Justificación y Ferrajoli · obligaciones naturales · test de igualdad",
      "resumen": "Alta dificultad: filosofía del derecho y dogmática jurídica combinadas con civil, constitucional, laboral, familia y penal.",
      "preguntas": [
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
          "t": 3,
          "c": "Derecho Laboral",
          "af": "El ius variandi es una facultad absoluta del empleador para modificar unilateralmente las condiciones de trabajo.",
          "rz": "El ejercicio del ius variandi encuentra límites en el honor, la dignidad, la seguridad, los derechos mínimos del trabajador y sus condiciones personales, familiares y de salud.",
          "a": 3,
          "e": "La afirmación es falsa por lo que expresa la razón, que es verdadera: la facultad de variación es relativa y razonada; su ejercicio arbitrario puede vulnerar derechos fundamentales y ser controlado incluso por vía de tutela.",
          "b": "Art. 23 CST · Jurisprudencia constitucional y laboral"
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
        }
      ]
    },
    {
      "id": "avanzada-5",
      "numero": "A5",
      "fecha": "Nivel avanzado",
      "titulo": "Tanda avanzada 5 · Filosofía, dogmática y áreas combinadas",
      "docente": "Textura abierta · pérdida de oportunidad · precedente",
      "resumen": "Alta dificultad: filosofía del derecho y dogmática jurídica combinadas con civil, constitucional, laboral, familia y penal.",
      "preguntas": [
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
          "t": 3,
          "c": "Derecho de Familia",
          "af": "La sociedad patrimonial entre compañeros permanentes se presume y hay lugar a declararla judicialmente cuando la unión marital de hecho ha durado un lapso no inferior a dos años.",
          "rz": "La jurisprudencia constitucional extendió el régimen de la Ley 54 de 1990 a las parejas del mismo sexo.",
          "a": 1,
          "e": "Ambas proposiciones son verdaderas (Ley 54 de 1990 y sentencia C-075 de 2007), pero la extensión a parejas del mismo sexo no es la explicación del término bienal de la presunción: son reglas distintas del mismo régimen.",
          "b": "Ley 54 de 1990 · Sentencia C-075 de 2007"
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
        }
      ]
    },
    {
      "id": "avanzada-6",
      "numero": "A6",
      "fecha": "Nivel avanzado",
      "titulo": "Tanda avanzada 6 · Filosofía, dogmática y áreas combinadas",
      "docente": "Pretensión de corrección · antinomias · finalismo",
      "resumen": "Alta dificultad: filosofía del derecho y dogmática jurídica combinadas con civil, constitucional, laboral, familia y penal.",
      "preguntas": [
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
          "t": 3,
          "c": "Derecho Penal",
          "af": "La antijuridicidad material exige que la conducta típica lesione o ponga efectivamente en peligro, sin justa causa, el bien jurídico tutelado por la ley penal.",
          "rz": "En el derecho penal colombiano basta la contradicción puramente formal entre la conducta y la norma para afirmar la antijuridicidad.",
          "a": 2,
          "e": "La afirmación es verdadera y reproduce el art. 11 del Código Penal (principio de lesividad). La razón es falsa: precisamente ese artículo descarta la concepción puramente formal, exigiendo la afectación real o el peligro efectivo del bien jurídico.",
          "b": "Art. 11 Ley 599 de 2000"
        }
      ]
    }
  ]
};
