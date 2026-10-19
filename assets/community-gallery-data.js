// Datos de la galería de comunidad: carpetas y fotos.
//
// Este es el único archivo que hay que editar para agregar o mover fotos.
// Las rutas son relativas a la página /comunidad/ (por eso empiezan con ../).
//
// - folders: las carpetas que se muestran en la fila de arriba.
//   tone: color de acento -> cyan | yellow | coral | blue | green
// - photos: cada foto apunta a una carpeta por su id.
//   meta: texto corto bajo el título (categoría · lugar).
window.DIFTEL_GALLERY = {
  folders: [
    {
      id: 'ferias',
      name: 'Ferias y difusión',
      blurb: 'Stands, ferias y actividades para mostrar la carrera.',
      tone: 'coral'
    },
    {
      id: 'talleres',
      name: 'Talleres y clases',
      blurb: 'Talleres, laboratorios y clases de Telemática.',
      tone: 'yellow'
    },
    {
      id: 'comunidad',
      name: 'Comunidad',
      blurb: 'Convivencia, generaciones y vida de campus.',
      tone: 'cyan'
    },
    {
      id: 'equipo',
      name: 'Equipo',
      blurb: 'El equipo que empuja DIFTEL.',
      tone: 'green'
    }
  ],
  photos: [
    // --- Ferias y difusión ---
    { folder: 'ferias', src: '../assets/fotos/ferias/stand-2025.jpg', title: 'Stand DIFTEL 2025', meta: 'Feria · DIFTEL', alt: 'Stand de DIFTEL en la feria 2025' },
    { folder: 'ferias', src: '../assets/fotos/ferias/stand-2026.jpg', title: 'Stand DIFTEL 2026', meta: 'Feria · DIFTEL', alt: 'Stand de DIFTEL 2026' },
    { folder: 'ferias', src: '../assets/fotos/ferias/stand-mujeres-stem.jpg', title: 'Stand Mujeres en STEM', meta: 'Feria · Difusión', alt: 'Delegación de Telemática en el stand Mujeres en STEM' },
    { folder: 'ferias', src: '../assets/fotos/ferias/feria-robot-nao.jpg', title: 'Stand con robot NAO', meta: 'Feria · Difusión', alt: 'Stand de Telemática con el robot NAO' },
    { folder: 'ferias', src: '../assets/fotos/ferias/stand-nao.jpg', title: 'Mesa del stand', meta: 'Feria · Difusión', alt: 'Mesa del stand de Telemática con material de difusión' },
    { folder: 'ferias', src: '../assets/fotos/ferias/feria-carreras.jpg', title: 'Feria de carreras USM', meta: 'Feria · Difusión', alt: 'Feria de carreras de la USM con pendones de Telemática' },
    { folder: 'ferias', src: '../assets/fotos/ferias/feria-pdi-airhockey.jpg', title: 'Difusión con actividad interactiva', meta: 'Difusión · USM', alt: 'Actividad interactiva en una feria de difusión de la USM' },

    // --- Talleres y clases ---
    { folder: 'talleres', src: '../assets/fotos/talleres/taller-netquest.jpg', title: 'Taller NETQUEST', meta: 'Taller · Laboratorio', alt: 'Estudiante trabajando en el taller NETQUEST' },
    { folder: 'talleres', src: '../assets/fotos/talleres/farmeo-redes-1.jpg', title: 'Farmeo de Redes: inicio', meta: 'Taller · Laboratorio', alt: 'Primera sesión del taller Farmeo de Redes' },
    { folder: 'talleres', src: '../assets/fotos/talleres/farmeo-redes-2.jpg', title: 'Farmeo de Redes: práctica', meta: 'Taller · Laboratorio', alt: 'Sesión práctica del taller Farmeo de Redes' },
    { folder: 'talleres', src: '../assets/fotos/talleres/farmeo-redes-3.jpg', title: 'Charla de ciberseguridad', meta: 'Taller · Laboratorio', alt: 'Charla sobre la nueva ley de delitos informáticos' },
    { folder: 'talleres', src: '../assets/fotos/talleres/clase-laboratorio.jpg', title: 'Clase en laboratorio', meta: 'Clase · Laboratorio', alt: 'Clase de Telemática en el laboratorio de computación' },
    { folder: 'talleres', src: '../assets/fotos/talleres/presentacion-diftel.jpg', title: 'Presentación ¿Qué es DIFTEL?', meta: 'Difusión · USM', alt: 'Presentación sobre qué es DIFTEL' },

    // --- Comunidad ---
    { folder: 'comunidad', src: '../assets/fotos/comunidad/generacion-1.jpg', title: 'Generación Telemática', meta: 'Comunidad · Campus', alt: 'Foto grupal de una generación de Telemática' },
    { folder: 'comunidad', src: '../assets/fotos/comunidad/generacion-2.jpg', title: 'Comunidad en el campus', meta: 'Comunidad · Campus', alt: 'Foto grupal de la comunidad en el campus San Joaquín' },
    { folder: 'comunidad', src: '../assets/fotos/comunidad/convivencia-1.jpg', title: 'Convivencia en el campus', meta: 'Comunidad · Convivencia', alt: 'Estudiantes de Telemática en una convivencia en el campus' },
    { folder: 'comunidad', src: '../assets/fotos/comunidad/convivencia-2.jpg', title: 'Jornada de pizzas', meta: 'Comunidad · Convivencia', alt: 'Estudiante cargando cajas de pizza en una jornada de convivencia' },

    // --- Equipo ---
    { folder: 'equipo', src: '../assets/fotos/equipo/equipo-2021.jpg', title: 'Charla DIFTEL 2021', meta: 'Equipo · USM', alt: 'Integrantes del equipo DIFTEL presentando la carrera' },
    { folder: 'equipo', src: '../assets/fotos/equipo/equipo-2021-grupo.jpg', title: 'Equipo DIFTEL 2021', meta: 'Equipo · USM', alt: 'Grupo de estudiantes de Telemática con las poleras de la carrera' },
    { folder: 'equipo', src: '../assets/fotos/equipo/equipo-2025.jpg', title: 'Equipo 2025', meta: 'Equipo · Campus', alt: 'Delegación de Telemática 2025 reunida en el campus' },
    { folder: 'equipo', src: '../assets/fotos/equipo/equipo-2026-a.jpg', title: 'Equipo DIFTEL 2026 PPAA', meta: 'Equipo · Feria USM', alt: 'Equipo DIFTEL 2026 posando en el stand de Telemática' },
    { folder: 'equipo', src: '../assets/fotos/equipo/equipo-2026-b.jpg', title: 'Equipo DIFTEL 2026 PPAA-2', meta: 'Equipo · Feria USM', alt: 'Equipo DIFTEL 2026 junto al stand de la Universidad Técnica Federico Santa María' }
  ]
};
