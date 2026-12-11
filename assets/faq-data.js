/* DIFTEL SJ · Base de conocimiento del asistente de Telemática.
   Arreglo único de preguntas y respuestas para el chatbot (assets/chatbot.js) y la página /faq/.
   Actualizado: 2026-10-19 */
window.DIFTEL_FAQ = {
  updated: '2026-10-19',
  intro: 'Respuestas frecuentes sobre Ingeniería Civil Telemática USM.',
  disclaimer: 'DIFTEL SJ es un proyecto estudiantil, no un sitio oficial de la USM. Las cifras de admisión y los aranceles cambian cada año.',
  categories: [
    { id: 'carrera', name: 'La carrera' },
    { id: 'admision', name: 'Admisión y costos' },
    { id: 'malla', name: 'Malla y vida académica' },
    { id: 'futuro', name: 'Después de la carrera' },
    { id: 'contacto', name: 'Contacto y DIFTEL' }
  ],
  items: [
    // ---------- La carrera ----------
    {
      id: 'que-es',
      category: 'carrera',
      q: '¿Qué es Ingeniería Civil Telemática?',
      keywords: ['que es telematica', 'de que trata', 'carrera', 'telematica', 'definicion', 'ingenieria', 'a que se dedica'],
      a: 'Es la ingeniería que une redes, telecomunicaciones, informática y electrónica para diseñar y operar la infraestructura digital: redes, servidores, nube, ciberseguridad y servicios TIC.\nEn simple: se ocupa de que los sistemas se comuniquen bien, rápido y de forma segura.'
    },
    {
      id: 'informatica',
      category: 'carrera',
      q: '¿Telemática es lo mismo que Informática o Electrónica?',
      keywords: ['informatica', 'electronica', 'diferencia', 'es lo mismo', 'comparacion', 'vs', 'civil informatica'],
      a: 'No. Imagina un triángulo: Electrónica trabaja la capa física (hardware), Informática la capa de aplicación (software) y Telemática conecta ambos mundos desde las redes, las comunicaciones y los sistemas.\nPor eso pesan más las redes, las comunicaciones y la planificación de infraestructura, sin dejar de lado la base de software y datos.'
    },
    {
      id: 'desde',
      category: 'carrera',
      q: '¿Desde cuándo existe la carrera?',
      keywords: ['desde cuando', 'historia', '2003', 'pionera', 'antiguedad', 'fundacion'],
      a: 'Se imparte desde 2003 en la Casa Central de Valparaíso y es la primera carrera TIC de Chile. El proyecto se aprobó en el Consejo Académico en 2001 y en el Consejo Superior en 2002.'
    },
    {
      id: 'campus',
      category: 'carrera',
      q: '¿Dónde se estudia y en qué régimen?',
      keywords: ['donde', 'campus', 'sede', 'valparaiso', 'san joaquin', 'santiago', 'diurno', 'jornada', 'estudia', 'se estudia', 'estudiar', 'imparte', 'se imparte'],
      a: 'Se imparte en el Campus Casa Central Valparaíso y en el Campus San Joaquín (Santiago), en jornada diurna. La carrera llegó a San Joaquín en 2019.'
    },
    {
      id: 'duracion',
      category: 'carrera',
      q: '¿Cuánto dura la carrera?',
      keywords: ['cuanto dura', 'duracion', 'anos', 'semestres', 'cuantos semestres'],
      a: '10 semestres académicos, es decir 5 años.\nEn DIFTEL puedes recorrer los 10 semestres con sus ramos en /malla/.'
    },
    {
      id: 'titulo',
      category: 'carrera',
      q: '¿Qué título y grado entrega?',
      keywords: ['titulo', 'grado', 'licenciado', 'licenciatura', 'que saco', 'profesional'],
      a: 'Entrega el título profesional de Ingeniero/a Civil Telemático/a y el grado académico de Licenciado/a en Ciencias de la Ingeniería Telemática.'
    },

    // ---------- Admisión y costos ----------
    {
      id: 'paes',
      category: 'admision',
      q: '¿Qué es la PAES y qué pruebas incluye?',
      keywords: ['paes', 'prueba', 'pruebas', 'que es la paes', 'matematica 1', 'matematica 2', 'm1', 'm2', 'competencia lectora', 'ciencias', 'historia'],
      a: 'La PAES es la Prueba de Acceso a la Educación Superior. Considera Competencia Lectora, Matemática 1, Matemática 2 y una prueba de Ciencias o de Historia y Ciencias Sociales, según la carrera.\nPara Telemática se exige Matemática 2.'
    },
    {
      id: 'postulacion',
      category: 'admision',
      q: '¿Qué necesito para postular por PAES?',
      keywords: ['postular', 'postulacion', 'postulo', 'postulante', 'paes', 'puntaje', 'requisitos', 'm2', 'ponderaciones', 'nem', 'ranking', 'como entro', 'como postulo', 'ingresar', 'entrar'],
      a: 'Se postula por el sistema PAES. La PAES de Matemática 2 es obligatoria y el puntaje ponderado mínimo es 600.\nPonderaciones: NEM 15%, Ranking 20%, Matemática 1 35%, Matemática 2 10%, Competencia Lectora 10% y Ciencias o Historia y Ciencias Sociales 10%.\nAdemás se debe cumplir el requisito nacional de 485 puntos en el promedio de Competencia Lectora y Matemática 1.'
    },
    {
      id: 'cupos',
      category: 'admision',
      q: '¿Cuántos cupos hay?',
      keywords: ['cupos', 'vacantes', 'cuantos cupos', 'codigo demre', '15161', '15361'],
      a: 'Los cupos cambian cada proceso. En la última oferta publicada figuran 35 vacantes en Casa Central Valparaíso (código DEMRE 15161) y 75 en Campus San Joaquín (código 15361).'
    },
    {
      id: 'corte',
      category: 'admision',
      q: '¿Cuál es el puntaje de corte?',
      keywords: ['corte', 'puntaje de corte', 'ultimo matriculado', 'puntaje minimo'],
      a: 'El corte es el puntaje del último seleccionado y cambia cada año. Como referencia del último proceso, fue 697,4 en Casa Central Valparaíso y 763,3 en San Joaquín.\nTómalo con margen: no es una garantía.'
    },
    {
      id: 'fechas',
      category: 'admision',
      q: '¿Cuándo se rinde la PAES y cuándo se postula?',
      keywords: ['fechas', 'cuando postular', 'cuando me inscribo', 'inscripcion', 'plazos', 'calendario', 'cuando es la paes'],
      a: 'La PAES se rinde a fines del año y las postulaciones se concentran en enero. Las fechas exactas se publican año a año, así que conviene revisarlas cuando se abra la inscripción.'
    },
    {
      id: 'arancel',
      category: 'admision',
      q: '¿Cuánto cuesta estudiar y hay beneficios?',
      keywords: ['arancel', 'costo', 'precio', 'matricula', 'gratuidad', 'becas', 'beneficios', 'financiamiento'],
      a: 'La USM está adscrita a gratuidad y cuenta con becas y beneficios. El arancel y la matrícula se actualizan cada año y dependen de la carrera y de la vía de ingreso.'
    },
    {
      id: 'programar',
      category: 'admision',
      q: '¿Necesito saber programar antes de entrar?',
      keywords: ['programar', 'programacion', 'saber programar', 'python', 'lenguaje', 'experiencia previa'],
      a: 'No es requisito. La malla incluye programación desde los primeros semestres, por ejemplo Introducción a la Programación y Seminario de Programación.\nAyuda más una buena base en matemáticas y curiosidad por entender cómo funciona la tecnología.'
    },

    // ---------- Malla y vida académica ----------
    {
      id: 'ramos',
      category: 'malla',
      q: '¿Qué ramos se ven en la malla?',
      keywords: ['ramos', 'malla', 'asignaturas', 'plan de estudios', 'que ramos'],
      a: 'La malla combina ciencias básicas (cálculo, álgebra, física), ciencias de la ingeniería y especialidad: redes de computadores, electrónica digital, sistemas operativos, bases de datos, comunicaciones, ingeniería de software, ciberseguridad, ciencia de datos e infraestructura.\nPuedes recorrer los 10 semestres en diftel.cl/malla/.'
    },
    {
      id: 'laboratorios',
      category: 'malla',
      q: '¿Hay laboratorios?',
      keywords: ['laboratorio', 'practico', 'laboratorios', 'hands on'],
      a: 'Sí. El plan incluye laboratorios, entre ellos Laboratorio de Redes de Computadores, Laboratorio de Electrónica Digital y Laboratorio de Comunicaciones.'
    },
    {
      id: 'ciberseguridad',
      category: 'malla',
      q: '¿La carrera incluye ciberseguridad?',
      keywords: ['ciberseguridad', 'seguridad', 'hacking', 'ciber'],
      a: 'Sí. La malla incluye Ingeniería en Ciberseguridad y el perfil de egreso considera procedimientos de ciberseguridad en todas las etapas de desarrollo. También hay electivos para profundizar.'
    },
    {
      id: 'ia-datos',
      category: 'malla',
      q: '¿Telemática sirve para datos e inteligencia artificial?',
      keywords: ['inteligencia artificial', 'ia', 'datos', 'data', 'machine learning', 'ciencia de datos', 'mineria de datos'],
      a: 'Sí. La malla incluye Estadística Computacional, Optimización, Ciencia de Datos y Minería de Datos, además de un electivo disciplinar de Inteligencia Artificial.'
    },
    {
      id: 'especializacion',
      category: 'malla',
      q: '¿Puedo especializarme en algo?',
      keywords: ['especializar', 'especializarme', 'especializacion', 'electivos', 'electivo', 'mencion', 'elegir', 'profundizar'],
      a: 'Sí. Hay electivos disciplinares para profundizar en inteligencia artificial, desarrollo de aplicaciones, ciberseguridad, redes inalámbricas, redes de sensores, redes ópticas y tecnologías cuánticas.'
    },
    {
      id: 'practicas',
      category: 'malla',
      q: '¿Cómo funcionan las prácticas?',
      keywords: ['practica', 'practicas', 'practica profesional', 'obligatoria'],
      a: 'El plan contempla Práctica I y Práctica II como actividades obligatorias, ubicadas a lo largo de la malla.'
    },
    {
      id: 'intercambio',
      category: 'malla',
      q: '¿Puedo hacer intercambio o doble titulación?',
      keywords: ['intercambio', 'doble titulacion', 'internacional', 'francia', 'italia', 'afuera', 'erasmus'],
      a: 'Sí. El Departamento tiene convenios de doble titulación con IMT Atlantique Bretagne Pays de la Loire (Francia) y el Politecnico di Milano (Italia), además de otros convenios de intercambio internacional.\nNormalmente se postula desde 4.° año.'
    },
    {
      id: 'postgrado',
      category: 'malla',
      q: '¿Hay postgrados en el área?',
      keywords: ['postgrado', 'magister', 'doctorado', 'continuidad', 'especializacion'],
      a: 'El Departamento de Electrónica ofrece el Magíster en Ciencias de la Ingeniería Electrónica, mención Telemática, y el Doctorado en Ingeniería Electrónica.'
    },

    // ---------- Después de la carrera ----------
    {
      id: 'campo',
      category: 'futuro',
      q: '¿En qué puede trabajar un/a telemático/a?',
      keywords: ['trabajo', 'trabajar', 'campo laboral', 'empleo', 'salida', 'profesion', 'pega'],
      a: 'Los campos de desempeño incluyen redes e infraestructura TIC, ciberseguridad, cloud, telecomunicaciones, desarrollo de software, ingeniería de datos e innovación y emprendimiento.'
    },
    {
      id: 'empleabilidad',
      category: 'futuro',
      q: '¿Los titulados encuentran trabajo?',
      keywords: ['empleabilidad', 'encuentran trabajo', 'empleo', 'trabajo', 'sueldo', 'cuanto gana', 'ingreso', 'renta'],
      a: 'La carrera reporta un 96% de empleabilidad.\nEn las cohortes 2019-2023, el ingreso bruto mensual promedio ronda los $2,6 millones.'
    },
    {
      id: 'titulados',
      category: 'futuro',
      q: '¿Cuántos titulados tiene la carrera?',
      keywords: ['titulados', 'egresados', 'cuantos titulados', 'graduados'],
      a: 'La carrera registra 219 titulados entre 2009 y 2023, de los cuales cerca del 20% son mujeres.'
    },

    // ---------- Contacto y DIFTEL ----------
    {
      id: 'contacto',
      category: 'contacto',
      q: '¿Cómo contacto a la carrera o les escribo?',
      keywords: ['contacto', 'correo', 'email', 'telefono', 'instagram', 'escribir', 'hablar', 'mensaje', 'directo', 'dm', 'redes', 'mandar', 'manda', 'consultar', 'duda', 'contactar', 'comunicarme'],
      a: 'La vía más directa es Instagram: escríbenos un mensaje directo a @diftelusm.\nAhí respondemos dudas sobre la carrera, el sitio, los talleres y la comunidad. La carrera también tiene cuenta oficial: @telematicausm.',
      action: 'instagram'
    },
    {
      id: 'colaborar',
      category: 'contacto',
      q: '¿Cómo puedo colaborar con DIFTEL?',
      keywords: ['colaborar', 'ayudar', 'aportar', 'sumarme', 'participar', 'voluntario', 'apoyar', 'fotos', 'apuntes'],
      a: 'Escríbenos por Instagram a @diftelusm y cuéntanos qué quieres aportar: fotos, apuntes, proyectos, talleres o difusión.\nTambién puedes sumarte a las actividades de la comunidad.',
      action: 'instagram'
    },
    {
      id: 'diftel',
      category: 'contacto',
      q: '¿DIFTEL es un sitio oficial de la USM?',
      keywords: ['diftel', 'quienes son', 'oficial', 'pagina', 'quien hace'],
      a: 'No. DIFTEL SJ es un proyecto estudiantil de difusión de la carrera: reúne malla, ramos, bibliotecas externas, proyectos, talleres y experiencias. No es un sitio oficial de la Universidad Técnica Federico Santa María.'
    }
  ]
};
