/**
 * Fuente única de verdad del portafolio.
 * Todo el texto vive aquí en EN y ES. Editar aquí lo cambia en todo el sitio.
 *
 * Reglas:
 *  - Inglés es el idioma por defecto; cada entrada lleva `en` y `es` juntos.
 *  - Lo que aún no está confirmado va en `null` con un comentario  ⚠ PENDIENTE.
 *    El sitio lo muestra como un hueco de diseño ("coming soon"), nunca como texto falso.
 *  - Nada de métricas, herramientas ni instrumentos que no estén confirmados.
 *  - Instituciones: en los textos se escriben como {id} (ej. "{merani}") y se pintan como
 *    enlace a su sitio oficial, tomado de INSTITUTIONS.
 */

/**
 * Instituciones con su sitio oficial (URLs verificadas el 24 sep 2026). ÚNICO lugar de estas URLs.
 * `url: null` = sin sitio oficial confirmado: se muestra el nombre sin enlace.
 */
export const INSTITUTIONS = {
  puj: { name: 'Pontificia Universidad Javeriana', url: 'https://www.javeriana.edu.co' },
  merani: { name: 'Instituto Alberto Merani', url: 'https://www.institutomerani.edu.co' },
  // Programa de acompañamiento escolar del Instituto Merani (su página lo escribe "Programa TU").
  programaTu: { name: 'Programa Tú', url: 'https://programatu.institutomerani.edu.co' },
  berlitz: { name: 'Berlitz', url: 'https://www.berlitz.com/es-co' },
}

export const PROFILE = {
  name: 'Nicolás Andrés Gómez Ramírez',
  shortName: 'Nicolás Gómez',
  initials: 'NG',
  // ⚠ PENDIENTE — se reemplaza por el correo del dominio propio. Este es el ÚNICO lugar.
  email: 'nandres-gomez@javeriana.edu.co',
  // Se muestra en el sitio: WhatsApp es la forma más rápida de contactarlo (decisión del 24 sep 2026).
  phone: '+57 317 269 5193',
  whatsapp: '573172695193', // wa.me: solo dígitos, con indicativo
  location: { en: 'Bogotá, Colombia', es: 'Bogotá, Colombia' },
  github: 'https://github.com/NicoGomez4262',
  githubUser: 'NicoGomez4262',
  // ÚNICO lugar. URL personalizada que Nicolás puso en sus 4 hojas de vida (25 sep 2026); antes era la automática
  // linkedin.com/in/nicolás-gómez-2b5709428. ⚠ VERIFICAR que sea la vigente (LinkedIn no deja comprobarlo sin sesión).
  linkedin: 'https://www.linkedin.com/in/nicolas-gomez-elec',
  // public/assets/foto.webp (+ foto.jpg de respaldo), cuadrada, 480×480, < 80 KB. Sin archivo: iniciales.
  photo: '/assets/foto',
  gpa: '4.3',
  gpaScale: '5.0',
  graduation: '2027',
  pcbs: 5, // "5+ PCB diseñadas" (dato de Nicolás, 23 oct 2026; antes 4+)
  university: 'puj', // clave en INSTITUTIONS
}

/**
 * Hojas de vida: idioma × formato. El diálogo de descarga lee de aquí.
 * Si el archivo no está en public/ (según el manifiesto de medios), la opción sale como "Coming soon".
 */
export const CV_FILES = {
  en: { ats: '/assets/cv/Nicolas_Gomez_CV_EN_ATS.pdf', modern: '/assets/cv/Nicolas_Gomez_CV_EN_Modern.pdf' },
  es: { ats: '/assets/cv/Nicolas_Gomez_CV_ES_ATS.pdf', modern: '/assets/cv/Nicolas_Gomez_CV_ES_Moderno.pdf' },
}

export const CV_FORMATS = ['ats', 'modern']

/** Qué busca. `dates` en null = no se muestran fechas. */
export const SEEKING = {
  en: 'Seeking a Hardware / Electrical Engineering Internship',
  es: 'Busco práctica en Ingeniería de Hardware / Eléctrica',
  dates: null, // ⚠ PENDIENTE — ej. { en: 'Summer 2027', es: 'Verano 2027' }
}

/**
 * Vista previa al compartir el enlace: badge de la imagen public/og.png (se regenera con `node scripts/og.mjs`).
 * El título y la descripción están en vite.config.js. Sin «intern» a propósito (pedido de Nicolás, 26 sep 2026):
 * el enlace también se comparte fuera de las postulaciones.
 */
export const SHARE = { badge: 'Hardware · Firmware · Software' }

/** Interruptores de secciones. */
export const SECTIONS = {
  // 'auto' = la galería aparece sola cuando hay al menos 3 fotos en public/media/lab/, mostrando solo esas.
  // true = siempre visible con los 9 huecos · false = oculta.
  lab: 'auto',
}

/**
 * Etiquetas de la navegación. El orden no sale de aquí: lo da ORDER en src/components/ui/sections.js,
 * que es también el orden de la página y de los números de cada sección.
 * `menuOnly: true` = solo en el menú móvil, que lista todas las secciones con su número.
 */
export const NAV = [
  { id: 'experience', en: 'Experience', es: 'Experiencia' },
  { id: 'hardware', en: 'Hardware', es: 'Hardware' },
  { id: 'skills', en: 'Skills', es: 'Habilidades' },
  { id: 'lab', en: 'Lab', es: 'Laboratorio' },
  { id: 'software', en: 'Software', es: 'Software' },
  { id: 'about', en: 'Profile', es: 'Perfil', menuOnly: true },
  { id: 'education', en: 'Education', es: 'Formación', menuOnly: true },
  { id: 'contact', en: 'Contact', es: 'Contacto' },
]

/** Pines del bloque técnico del hero: señales, buses y áreas de los proyectos. Cada rótulo es texto o { en, es }. */
export const HERO_CHIP = {
  part: 'NG-01',
  left: ['SPI', 'UART', 'I²C', 'GPIO', 'PWM'],
  right: ['ADC', 'DAC', 'VGA', 'MQTT', { en: 'AI', es: 'IA' }],
}

export const UI = {
  en: {
    role: 'Electronic Engineering Student',
    roleFocus: 'Embedded Systems & PCB Design',
    tagline: 'I design the circuit, write the firmware, and bring the board to life.',
    ctaProjects: 'View hardware projects',
    ctaCv: 'Download résumé (PDF)',
    ctaCvShort: 'Résumé',
    ctaContact: 'Email me',
    avatarAlt: 'Nicolás Gómez',
    chipCaption: 'The signals behind the projects below',

    credGpa: 'GPA',
    credPcbs: 'Custom PCBs designed',
    credTa: 'Teaching-assistant roles',
    credProjects: 'Hardware projects',
    credClass: 'Class of',

    aboutKicker: 'Profile',
    aboutTitle: 'From the circuit to the connected device.',
    focusLabel: 'Focus areas',

    hwKicker: 'Featured hardware',
    hwTitle: 'Boards, firmware and signals',
    hwIntro: 'Embedded, instrumentation, FPGA and signal-processing projects, designed, wired, programmed and debugged. Each card plays its photos and videos. Open one to see the parts, the interfaces and the full build log.',
    problemLabel: 'Problem',
    didLabel: 'What I did',
    didTeamLabel: 'What we built',
    specsLabel: 'Specs',
    galleryLabel: 'Build log',
    mediaLabel: 'photos and videos',
    mediaCarousel: 'carousel',
    mediaSlide: 'slide',
    mediaOf: 'of',
    mediaGoTo: 'Show item',
    mediaPrev: 'Previous',
    mediaNext: 'Next',
    mediaPlay: 'Play',
    mediaPause: 'Pause',
    mediaReplay: 'Play again from the start',
    mediaEnlarge: 'Enlarge',
    mediaViewer: 'media viewer',
    mediaWatchYouTube: 'Watch on YouTube',
    teamLabel: 'Team',
    courseLabel: 'Course',
    openProject: 'See more',
    viewCode: 'Source',
    viewDemo: 'Live demo',
    watchVideo: 'Watch the video',
    readBook: 'Read the thesis',
    viewSlides: 'See the presentation',
    toSoftware: 'Web dashboard',
    toHardware: 'Hardware node',
    close: 'Close',
    starLabel: 'Flagship build',

    expKicker: 'Experience',
    expTitle: 'Teaching, tutoring and building for clients',
    expAcademic: 'Academic experience',
    expProfessional: 'Professional experience',
    expSoftwareLink: 'See the software projects',
    current: 'Current',

    skillsKicker: 'Skills',
    skillsTitle: 'Technical datasheet',
    skillsIntro: 'Hardware first, then the tools around it. Pick an area to see the detail.',
    skillsAll: 'All',
    skillsAreas: 'Areas',
    skillsSee: 'See all',
    skillsBack: 'All areas',
    paramLabel: 'Parameter',
    valueLabel: 'Value',

    labKicker: 'Hardware lab',
    labTitle: 'On the bench',
    labIntro: 'The physical side of the work, with prototypes, soldering, boards and instruments.',
    labPhoto: 'Lab photo',

    swKicker: 'Software',
    swTitle: 'Software, too',
    swIntro: 'Apps and tools with real users and clients. Some talk straight to the hardware, like the dashboard that commands the PROTEO locker, and others go further, with EV-charging metering and computer vision.',
    privateNote: 'Private code (client agreement)',
    wip: 'In progress',

    statsKicker: 'Live',
    statsTitle: 'GitHub activity',
    statsRepos: 'Public repos',
    statsLangs: 'Languages',
    statsStars: 'Stars',
    statsFollowers: 'Followers',
    statsSince: 'Active since',
    statsStack: 'Most used languages',
    statsLive: 'Live data from the GitHub API',
    statsLastPush: 'last push',
    statsError: 'GitHub data is unavailable right now.',
    statsLoading: 'Querying GitHub…',

    eduKicker: 'Education',
    eduTitle: 'Education & languages',
    courseworkLabel: 'Relevant coursework',
    langTitle: 'Languages',

    contactKicker: 'Contact',
    contactTitle: "Let's build something.",
    contactBody: "I'm looking for a hardware / electrical engineering internship. WhatsApp is the fastest way to reach me, and I answer email too.",
    waLabel: 'WhatsApp · fastest reply',
    waCta: 'Message me on WhatsApp',
    waText: 'Hi Nicolás, I saw your portfolio and would like to talk about an internship.',
    copyNumber: 'Copy number',
    emailLabel: 'Email',
    copy: 'Copy',
    copied: 'Copied',

    cvTitle: 'Download résumé',
    cvIntro: 'Pick the format that fits where it is going.',
    cvLang: 'Language',
    cvFormats: {
      ats: { title: 'Harvard / International (ATS)', body: 'Single column, plain structure. Best for job portals and applicant-tracking systems.' },
      modern: { title: 'Modern sidebar', body: 'Two columns with a sidebar. Best to send straight to a person.' },
    },
    cvSoon: 'Coming soon',
    // Clave = idioma de la versión que sí está disponible.
    cvFallback: { en: 'Meanwhile, the English version is available.', es: 'Meanwhile, the Spanish version is available.' },
    cvSwitch: { en: 'Show the English version', es: 'Show the Spanish version' },

    officialSite: 'official site',
    newTab: 'opens in a new tab',
    soon: 'Coming soon',
    pending: 'To be confirmed',
    footerNote: 'Designed and built by Nicolás Gómez',
    backToTop: 'Back to top',
    themeLabel: 'Toggle color theme',
    langLabel: 'Cambiar a español',
    menuLabel: 'Open menu',
    skip: 'Skip to content',
  },

  es: {
    role: 'Estudiante de Ingeniería Electrónica',
    roleFocus: 'Sistemas embebidos y diseño de PCB',
    tagline: 'Diseño el circuito, escribo el firmware y hago que la placa cobre vida.',
    ctaProjects: 'Ver proyectos de hardware',
    ctaCv: 'Descargar hoja de vida (PDF)',
    ctaCvShort: 'Hoja de vida',
    ctaContact: 'Escríbeme',
    avatarAlt: 'Nicolás Gómez',
    chipCaption: 'Las señales detrás de los proyectos de abajo',

    credGpa: 'Promedio',
    credPcbs: 'PCB a la medida diseñadas',
    credTa: 'Monitorías',
    credProjects: 'Proyectos de hardware',
    credClass: 'Promoción',

    aboutKicker: 'Perfil',
    aboutTitle: 'Del circuito al dispositivo conectado.',
    focusLabel: 'Áreas de enfoque',

    hwKicker: 'Hardware destacado',
    hwTitle: 'Placas, firmware y señales',
    hwIntro: 'Proyectos embebidos, de instrumentación, en FPGA y de procesamiento de señales, diseñados, cableados, programados y depurados. Cada tarjeta reproduce sus fotos y videos. Abre una para ver los componentes, las interfaces y la bitácora completa.',
    problemLabel: 'Problema',
    didLabel: 'Qué hice',
    didTeamLabel: 'Qué construimos',
    specsLabel: 'Especificaciones',
    galleryLabel: 'Bitácora',
    mediaLabel: 'fotos y videos',
    mediaCarousel: 'carrusel',
    mediaSlide: 'diapositiva',
    mediaOf: 'de',
    mediaGoTo: 'Ver elemento',
    mediaPrev: 'Anterior',
    mediaNext: 'Siguiente',
    mediaPlay: 'Reproducir',
    mediaPause: 'Pausar',
    mediaReplay: 'Volver a reproducir desde el inicio',
    mediaEnlarge: 'Ampliar',
    mediaViewer: 'visor de medios',
    mediaWatchYouTube: 'Ver en YouTube',
    teamLabel: 'Equipo',
    courseLabel: 'Materia',
    openProject: 'Ver más',
    viewCode: 'Código',
    viewDemo: 'Ver en vivo',
    watchVideo: 'Ver el video',
    readBook: 'Leer la tesis',
    viewSlides: 'Ver la presentación',
    toSoftware: 'Tablero web',
    toHardware: 'Nodo de hardware',
    close: 'Cerrar',
    starLabel: 'Proyecto insignia',

    expKicker: 'Experiencia',
    expTitle: 'Enseñar, acompañar y construir para clientes',
    expAcademic: 'Experiencia académica',
    expProfessional: 'Experiencia profesional',
    expSoftwareLink: 'Ver los proyectos de software',
    current: 'Actual',

    skillsKicker: 'Habilidades',
    skillsTitle: 'Hoja de datos técnica',
    skillsIntro: 'Primero el hardware y después las herramientas que lo rodean. Elige un área para ver el detalle.',
    skillsAll: 'Todo',
    skillsAreas: 'Áreas',
    skillsSee: 'Ver todo',
    skillsBack: 'Todas las áreas',
    paramLabel: 'Parámetro',
    valueLabel: 'Valor',

    labKicker: 'Laboratorio',
    labTitle: 'En la mesa de trabajo',
    labIntro: 'El lado físico del trabajo, con prototipos, soldadura, placas e instrumentos.',
    labPhoto: 'Foto de laboratorio',

    swKicker: 'Software',
    swTitle: 'También software',
    swIntro: 'Aplicaciones y herramientas con usuarios y clientes reales. Algunas hablan directo con el hardware, como el tablero que comanda el casillero PROTEO, y otras van más allá, con medición de carga de vehículos eléctricos y visión por computador.',
    privateNote: 'Código privado (acuerdo con el cliente)',
    wip: 'En proceso',

    statsKicker: 'En vivo',
    statsTitle: 'Actividad en GitHub',
    statsRepos: 'Repos públicos',
    statsLangs: 'Lenguajes',
    statsStars: 'Estrellas',
    statsFollowers: 'Seguidores',
    statsSince: 'Activo desde',
    statsStack: 'Lenguajes más usados',
    statsLive: 'Datos en vivo desde la API de GitHub',
    statsLastPush: 'último push',
    statsError: 'Los datos de GitHub no están disponibles en este momento.',
    statsLoading: 'Consultando GitHub…',

    eduKicker: 'Formación',
    eduTitle: 'Formación e idiomas',
    courseworkLabel: 'Materias relevantes',
    langTitle: 'Idiomas',

    contactKicker: 'Contacto',
    contactTitle: 'Construyamos algo.',
    contactBody: 'Busco una práctica en ingeniería de hardware / eléctrica. WhatsApp es la forma más rápida de contactarme, y también respondo por correo.',
    waLabel: 'WhatsApp · respuesta más rápida',
    waCta: 'Escríbeme por WhatsApp',
    waText: 'Hola Nicolás, vi tu portafolio y me gustaría hablar contigo sobre una práctica.',
    copyNumber: 'Copiar número',
    emailLabel: 'Correo',
    copy: 'Copiar',
    copied: 'Copiado',

    cvTitle: 'Descargar hoja de vida',
    cvIntro: 'Elige el formato según a dónde va.',
    cvLang: 'Idioma',
    cvFormats: {
      ats: { title: 'Harvard / Internacional (ATS)', body: 'Una columna, estructura simple. Ideal para portales de empleo y sistemas ATS.' },
      modern: { title: 'Sidebar moderno', body: 'Dos columnas con barra lateral. Ideal para enviarla directo a una persona.' },
    },
    cvSoon: 'Próximamente',
    cvFallback: { en: 'Mientras tanto, la versión en inglés ya está disponible.', es: 'Mientras tanto, la versión en español ya está disponible.' },
    cvSwitch: { en: 'Ver la versión en inglés', es: 'Ver la versión en español' },

    officialSite: 'sitio oficial',
    newTab: 'se abre en una pestaña nueva',
    soon: 'Próximamente',
    pending: 'Por confirmar',
    footerNote: 'Diseñado y construido por Nicolás Gómez',
    backToTop: 'Volver arriba',
    themeLabel: 'Cambiar tema de color',
    langLabel: 'Switch to English',
    menuLabel: 'Abrir menú',
    skip: 'Saltar al contenido',
  },
}

/** Nombre de cada idioma escrito en su propio idioma (selector de la hoja de vida). */
export const LANG_NAMES = { en: 'English', es: 'Español' }

/** Enlace de WhatsApp con un mensaje corto prellenado en el idioma activo. */
export const whatsappUrl = (lang) => `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(UI[lang]?.waText ?? UI.en.waText)}`

export const ABOUT = {
  en: {
    body: [
      "I'm an Electronic Engineering student with a background in hardware design, embedded systems and digital electronics. I have experience programming in several languages, developing PCBs, designing digital systems and rapid prototyping.",
      "I'm interested in building and training artificial-intelligence models, in signal processing, and in IoT applications for smart, connected devices. I bring creativity, innovation, responsibility and commitment to each project's goals, along with the analytical skills to work through information, spot opportunities and propose solutions.",
      'I communicate clearly, negotiate well and work with self-confidence, which helps me adapt to different environments and make decisions under pressure. I also enjoy working in a team, where I contribute ideas, listen to other points of view and help every project reach its goals.',
    ],
    focus: ['IoT', 'Embedded programming', 'PCB design', 'Rapid prototyping', 'Signal processing', 'Digital design', 'Artificial Intelligence'],
  },
  es: {
    body: [
      'Estudiante de Ingeniería Electrónica con conocimientos en diseño de hardware, sistemas embebidos y electrónica digital. Cuento con experiencia en programación en diversos lenguajes, desarrollo de PCB, diseño de sistemas digitales y prototipado rápido.',
      'Me interesan el desarrollo y entrenamiento de modelos de inteligencia artificial, el procesamiento de señales y las aplicaciones IoT para dispositivos inteligentes y conectados. Me caracterizo por mi creatividad, innovación, responsabilidad y compromiso con los objetivos de cada proyecto, así como por mi capacidad de análisis y manejo de información para identificar oportunidades y plantear soluciones.',
      'Cuento con habilidades de comunicación efectiva, negociación y autoconfianza, que me permiten desenvolverme de manera adecuada en diferentes entornos y tomar decisiones bajo presión. Además, tengo facilidad para trabajar en equipo de forma cooperativa, aportando ideas, escuchando diferentes perspectivas y contribuyendo al cumplimiento de objetivos en cada proyecto.',
    ],
    focus: ['IoT', 'Programación embebida', 'Diseño de PCB', 'Prototipado rápido', 'Procesamiento de señales', 'Diseño digital', 'Inteligencia Artificial'],
  },
}

/**
 * Experiencia en dos bloques: `kind: 'academic'` (monitorías) y `kind: 'professional'`.
 * `org` es una clave de INSTITUTIONS; si no hay institución, `orgLabel` da el texto.
 */
export const EXPERIENCE = [
  {
    id: 'ta-processors',
    kind: 'academic',
    org: 'puj',
    place: 'Bogotá, Colombia',
    current: true,
    dates: { en: 'Feb 2026 — Present', es: 'Feb 2026 — Actual' },
    tags: ['PCB design', 'Altium', 'Embedded C', 'FSMs', 'Interrupts', 'Timing'],
    students: null, // ⚠ PENDIENTE — número de estudiantes por semestre (solo si es exacto)
    en: {
      role: 'Teaching Assistant — Processor-Based Systems Design',
      bullets: [
        'Designed and developed custom PCBs for the course so students can experiment hands-on with its concepts.',
        'Support course projects in embedded systems and microprocessors.',
        'Resolve office-hours questions on embedded C, finite-state machines, interrupts and timing analysis.',
        'Help students understand digital-system architectures and their implementation strategies.',
      ],
    },
    es: {
      role: 'Monitor — Diseño de Sistemas Basados en Procesadores',
      bullets: [
        'Diseñé y desarrollé PCB a la medida para el curso, que permiten experimentar en físico con sus conceptos.',
        'Apoyo los proyectos del curso en sistemas embebidos y microprocesadores.',
        'Resuelvo dudas en horas de consulta sobre C embebido, máquinas de estados, interrupciones y análisis de temporización.',
        'Acompaño a los estudiantes en la comprensión de arquitecturas de sistemas digitales y sus estrategias de implementación.',
      ],
    },
  },
  {
    id: 'ta-arduino',
    kind: 'academic',
    org: 'puj',
    place: 'Bogotá, Colombia',
    current: false,
    dates: { en: 'Jan 2025 — Jun 2025', es: 'Ene 2025 — Jun 2025' },
    tags: ['Arduino', 'C', 'Sensors', 'Actuators', 'Debugging'],
    students: null, // ⚠ PENDIENTE — número de estudiantes por semestre (solo si es exacto)
    en: {
      role: 'Teaching Assistant — Arduino 101',
      bullets: [
        'Guided undergraduate students through sensors, actuators and peripheral devices on the Arduino platform.',
        'Mentored student projects from system design through implementation.',
        'Helped students with C and embedded systems, including debugging, memory management and code optimization.',
      ],
    },
    es: {
      role: 'Monitor — Arduino 101',
      bullets: [
        'Guié a estudiantes de pregrado en el uso de sensores, actuadores y periféricos sobre la plataforma Arduino.',
        'Acompañé proyectos de estudiantes desde el diseño del sistema hasta su implementación.',
        'Apoyé a los estudiantes en C y sistemas embebidos con la depuración, el manejo de memoria y la optimización de código.',
      ],
    },
  },
  {
    id: 'tutor',
    kind: 'professional',
    org: 'programaTu',
    place: 'Bogotá, Colombia',
    current: true,
    compact: true,
    dates: { en: 'Sep 2024 — Present', es: 'Sep 2024 — Actual' },
    tags: [],
    en: {
      role: 'Academic Tutor',
      bullets: [
        'I provide personalized tutoring in physics, mathematics, critical thinking and language to students at {merani}.',
        '22+ contracted hours.',
      ],
    },
    es: {
      role: 'Tutor académico',
      bullets: [
        'Brindo tutorías personalizadas en física, matemáticas, pensamiento crítico y lenguaje a estudiantes del {merani}.',
        'Más de 22 horas bajo contrato.',
      ],
    },
  },
  {
    id: 'freelance',
    kind: 'professional',
    org: null,
    orgLabel: { en: 'Independent businesses', es: 'Negocios independientes' },
    place: null,
    current: true,
    compact: true,
    dates: { en: 'Jul 2026 — Present', es: 'Jul 2026 — Actual' },
    tags: [],
    link: '#software',
    en: {
      role: 'Freelance Web Developer',
      bullets: [
        'I develop web applications for independent businesses, from defining requirements through implementation and delivery of solutions tailored to their needs.',
      ],
    },
    es: {
      role: 'Desarrollador web freelance',
      bullets: [
        'Desarrollo aplicaciones web para negocios independientes, desde la definición de requerimientos hasta la implementación y entrega de soluciones adaptadas a sus necesidades.',
      ],
    },
  },
]

export const EDUCATION = [
  {
    id: 'puj',
    org: 'puj',
    place: 'Bogotá, Colombia',
    dates: { en: 'Jan 2023 — Expected 2027', es: 'Ene 2023 — Grado previsto 2027' },
    en: { degree: 'BSc in Electronic Engineering', detail: `GPA ${PROFILE.gpa} / ${PROFILE.gpaScale}` },
    es: { degree: 'Ingeniería Electrónica', detail: `Promedio ${PROFILE.gpa} / ${PROFILE.gpaScale}` },
    coursework: null, // ⚠ PENDIENTE — ej. ['Digital Electronics', 'Signals & Systems', 'Processor-Based Systems Design', ...] con nombres exactos
  },
  {
    id: 'merani',
    org: 'merani',
    place: 'Bogotá, Colombia',
    dates: { en: '2012 — 2022', es: '2012 — 2022' },
    en: { degree: 'High School Diploma', detail: null },
    es: { degree: 'Bachillerato', detail: null },
    coursework: undefined,
  },
]

export const LANGUAGES = [
  { id: 'es', level: 5, en: { name: 'Spanish', level: 'Native', note: null }, es: { name: 'Español', level: 'Nativo', note: null } },
  {
    id: 'en',
    level: 4,
    en: { name: 'English', level: 'Upper-Intermediate · B2', note: '{berlitz} English Program, 2026' },
    es: { name: 'Inglés', level: 'Upper-Intermediate · B2', note: 'Programa de inglés de {berlitz}, 2026' },
  },
]

/**
 * Proyectos de hardware y embebidos, en el orden en que se muestran (define los códigos HW-0X).
 * Orden (25 sep 2026): primero lo más fuerte para una práctica de hardware y con mejor material visual, y al
 * final la tesis a ancho completo (fue «Próximamente» hasta el 30 nov 2026; el FIR sobre un PIC se quitó el 26 sep
 * 2026). El control de carga EVSE entró tercero el 19 oct 2026 (en proceso hasta el 27 nov, cuando la Rev 1.0 ya
 * funcionaba).
 *
 * `media` = carrusel de la tarjeta y bitácora del modal, en orden: videos primero, luego fotos de la más
 *   llamativa a la menos. Archivos en public/media/projects/<id>/ (ver README y scripts/media.py):
 *     { type: 'video', src: 'demo' }        → demo.mp4 + póster demo.webp
 *     { type: 'image', src: 'board' }       → board.webp (o .jpg / .png)
 *     { type: 'youtube', id, poster }       → video de YouTube; poster = imagen local sin extensión
 *   `fit: 'contain'` = se ve completo sobre un fondo desenfocado (verticales, capturas); `bg: 'light'` =
 *   fondo blanco (diagramas). `caption` = pie de foto { en, es }. Un archivo que no existe se omite solo.
 * `chain` = cadena de señal dibujada en lugar de medios, para proyectos sin fotos ni video.
 * `soon: true` = tarjeta «Próximamente»: `name`, `tagline` y, si tiene `media`, su carrusel (sin medios, la
 *   fachada dibujada). Sin specs ni modal, y no cuenta en HARDWARE_COUNT.
 * `wip: true` = proyecto en proceso: la tarjeta y el modal llevan la etiqueta «En proceso».
 * `video` = id de un video de YouTube: la tarjeta y el modal muestran «Ver el video» con el logo de YouTube.
 * `book` = URL del documento del proyecto (PDF): la tarjeta y el modal muestran «Leer la tesis».
 * `slides` = URL de la presentación (Canva, solo lectura): la tarjeta y el modal muestran «Ver la presentación».
 * `wide: true` = tarjeta a ancho completo como la insignia, pero sin su etiqueta (la tesis, que cierra la sección).
 * `specs[].v` en null = pendiente (se ve como hueco). `v` puede ser texto o { en, es }.
 * `software` = id del proyecto de SOFTWARE enlazado.
 */
export const HARDWARE = [
  {
    id: 'proteo',
    star: true,
    name: { en: 'PROTEO — Raspberry Pi IoT node', es: 'PROTEO — nodo IoT en Raspberry Pi' },
    year: '2025',
    repo: 'https://github.com/NicoGomez4262/PROTEO_Fase2',
    demo: 'https://mi-app-vsc.web.app',
    software: 'proteo-web',
    team: null, // ⚠ PENDIENTE — materia, equipo y rol de Nicolás en PROTEO (el pitch muestra un equipo de 3)
    // El pitch (4:37) vive en YouTube; el póster es un fotograma del casillero sacado del mismo video.
    media: [
      {
        type: 'youtube',
        id: '6g7JhK-fa98',
        poster: 'locker',
        caption: { en: 'Pitch video covering the problem, the locker prototype and the business model', es: 'Video pitch con el problema, el prototipo del casillero y el modelo de negocio' },
      },
    ],
    specs: [
      { k: 'SBC', v: 'Raspberry Pi' },
      { k: { en: 'Sensors', es: 'Sensores' }, v: { en: 'IR on GPIO · door state', es: 'IR en GPIO · estado de puerta' } },
      { k: { en: 'Actuators', es: 'Actuadores' }, v: { en: 'Servo latch (pigpio µs) · FIT0620 solenoid', es: 'Pestillo con servo (pigpio µs) · solenoide FIT0620' } },
      { k: { en: 'Protocol', es: 'Protocolo' }, v: 'MQTT · QoS 1 · LWT' },
      { k: 'Cloud', v: 'Firebase · Firestore · Storage' },
      { k: { en: 'Camera', es: 'Cámara' }, v: { en: 'Photo on request or on tamper', es: 'Foto a pedido o ante manipulación' } },
      { k: { en: 'Software', es: 'Software' }, v: 'Python · JavaScript' },
    ],
    en: {
      tagline: 'A smart luggage locker for hotels. Its Raspberry Pi node senses tampering, drives the lock and stays in sync with a live web dashboard.',
      problem: 'Guests often arrive before check-in or leave hours after check-out with nowhere safe for their bags. A connected locker has to open from a phone, report every opening and flag tampering, reliably and across the network.',
      did: [
        'Wrote the Raspberry Pi node in Python. An IR sensor on GPIO publishes to MQTT (QoS 1) on per-device topics, and only when its state changes.',
        'Drove the servo latch from MQTT commands with microsecond pulse widths through pigpio, with per-position trim and an optional hold mode to stop servo buzz.',
        'Added a retained Last-Will status topic (online / offline) so the dashboard knows the moment the node drops.',
        'In the final prototype, the node and the dashboard share a Firestore command document. Unlock (FIT0620 solenoid) and photo requests go down to the node, and the door state, IR readings and camera photos come back in real time.',
      ],
    },
    es: {
      tagline: 'Guardaequipajes inteligente para hoteles. Su nodo en Raspberry Pi detecta manipulación, acciona el seguro y se mantiene sincronizado con un tablero web en vivo.',
      problem: 'Muchos huéspedes llegan antes del check-in o se van horas después del check-out sin un lugar seguro para sus maletas. Un casillero conectado tiene que abrirse desde el celular, reportar cada apertura y alertar ante manipulación, de forma confiable y a través de la red.',
      did: [
        'Escribí el nodo en Python sobre Raspberry Pi. Un sensor IR en GPIO publica en MQTT (QoS 1), en topics por dispositivo, y solo cuando cambia su estado.',
        'Controlé el pestillo con servo desde comandos MQTT, con anchos de pulso en microsegundos vía pigpio, ajuste fino por posición y un modo de retención opcional para eliminar el zumbido.',
        'Agregué un topic de estado con Last Will retenido (online / offline) para que el tablero sepa en el momento en que se cae el nodo.',
        'En el prototipo final, el nodo y el tablero comparten un documento de comandos en Firestore. Al nodo bajan la apertura (solenoide FIT0620) y las solicitudes de foto, y de vuelta suben en tiempo real el estado de la puerta, las lecturas IR y las fotos de la cámara.',
      ],
    },
  },
  {
    id: 'custom-pcbs',
    name: { en: 'Custom PCBs for Processor-Based Systems Design', es: 'PCB a la medida para Diseño de Sistemas Basados en Procesadores' },
    year: '2026',
    repo: null,
    demo: null,
    team: null,
    media: [
      { type: 'video', src: 'tetris', fit: 'contain', caption: { en: 'Tetris running on the LED-matrix board', es: 'Tetris corriendo en la placa de matrices LED' } },
      { type: 'image', src: 'board', fit: 'contain', caption: { en: 'Assembled board with its two 8×8 LED matrices', es: 'Placa ensamblada con sus dos matrices LED de 8×8' } },
      {
        type: 'image',
        src: 'render',
        fit: 'contain',
        bg: 'light',
        caption: { en: '3D view of the PCB with its shift registers, headers and ROTATE / LEFT / RIGHT / DOWN buttons', es: 'Vista 3D de la PCB con sus registros de desplazamiento, conectores y botones ROTATE / LEFT / RIGHT / DOWN' },
      },
      { type: 'image', src: 'schematic', fit: 'contain', bg: 'light', caption: { en: 'Schematic with the Arduino Uno, four 74HC595 and two 8×8 matrices', es: 'Esquemático con el Arduino Uno, cuatro 74HC595 y dos matrices de 8×8' } },
      { type: 'image', src: 'bare', fit: 'contain', caption: { en: 'Fabricated PCB, before assembly', es: 'PCB fabricada, antes del ensamble' } },
      { type: 'image', src: 'prototype', fit: 'contain', caption: { en: 'Prototype wired to an Arduino Uno and a speaker', es: 'Prototipo conectado a un Arduino Uno y un parlante' } },
    ],
    specs: [
      { k: 'EDA', v: 'Altium Designer' },
      { k: { en: 'Context', es: 'Contexto' }, v: { en: 'Teaching assistant · 2026', es: 'Monitoría · 2026' } },
      // ⚠ VERIFICAR — las cuatro filas siguientes salen del render, el esquemático y el video del 25 sep 2026.
      { k: { en: 'Board shown', es: 'Placa del video' }, v: { en: 'LED-matrix game board · Tetris', es: 'Placa de juego con matrices LED · Tetris' } },
      { k: { en: 'Drivers', es: 'Drivers' }, v: { en: '4× 74HC595 → 2× 8×8 LED matrices', es: '4 × 74HC595 → 2 matrices LED de 8×8' } },
      { k: { en: 'Controller', es: 'Controlador' }, v: 'Arduino Uno' },
      { k: { en: 'Inputs', es: 'Entradas' }, v: { en: 'ROTATE · LEFT · RIGHT · DOWN buttons', es: 'Botones ROTATE · LEFT · RIGHT · DOWN' } },
      { k: { en: 'Layers', es: 'Capas' }, v: null }, // ⚠ PENDIENTE
      { k: { en: 'Units built', es: 'Unidades' }, v: null }, // ⚠ PENDIENTE — cuántas se fabricaron (y fabricante)
    ],
    en: {
      tagline: 'Boards I designed in Altium as a teaching assistant so students could practice the course concepts on real hardware, like this LED-matrix game board running Tetris.',
      problem: 'Students in the course needed real hardware to practice embedded C, finite-state machines, interrupts and timing, the core concepts of the class.',
      did: [
        'Designed and developed custom PCBs in Altium Designer for the course.',
        'One of them is the game board in the photos and the video. Four 74HC595 shift registers drive its two 8×8 LED matrices from an Arduino Uno, it has ROTATE, LEFT, RIGHT and DOWN buttons, and it runs Tetris.',
        'Supported students working on embedded C, FSMs, interrupts and timing analysis during office hours.',
      ],
    },
    es: {
      tagline: 'Placas que diseñé en Altium como monitor para que los estudiantes practicaran los conceptos del curso sobre hardware real, como esta placa de juego con matrices LED que corre Tetris.',
      problem: 'Los estudiantes del curso necesitaban hardware real para practicar C embebido, máquinas de estados, interrupciones y temporización, los conceptos centrales de la materia.',
      did: [
        'Diseñé y desarrollé PCB a la medida en Altium Designer para el curso.',
        'Una de ellas es la placa de juego de las fotos y el video. Cuatro registros de desplazamiento 74HC595 manejan sus dos matrices LED de 8×8 desde un Arduino Uno, tiene botones ROTATE, LEFT, RIGHT y DOWN, y corre Tetris.',
        'Acompañé a los estudiantes en C embebido, máquinas de estados, interrupciones y análisis de temporización durante las horas de consulta.',
      ],
    },
  },
  // Actualizado el 27 nov 2026 con lo último del repo control-carga-evse (F10). La Rev 1.0 llegó de JLCPCB, pasó las
  // pruebas por etapas, está en la red a través de un transformador de aislamiento y habla con la app en Firebase.
  // Falta calibrar el medidor (S7), así que la app todavía lee la tensión alta. Por eso ya no lleva `wip`, pero el
  // estado lo dice. Carrusel (pedido de Nicolás): primero sus 4 fotos, luego el render 3D y el layout 2D, y al final
  // el video rápido del esquemático. La cara de abajo nunca se muestra (tiene el QR). En el layout 2D el QR va
  // desenfocado. Proyecto individual de la materia «Hardware en IoT» (su nombre es el único en la serigrafía y en
  // el informe). El detalle técnico vive en el repo; aquí va lo justo.
  {
    id: 'evse',
    name: { en: 'IoT charge controller for an electric car', es: 'Control de carga IoT para carro eléctrico' },
    year: '2026',
    repo: 'https://github.com/NicoGomez4262/control-carga-evse',
    demo: null,
    video: '911OGRqqaCk',
    team: null,
    course: { en: 'IoT Hardware · course project', es: 'Hardware en IoT · proyecto del curso' },
    media: [
      {
        type: 'image',
        src: 'board',
        caption: {
          en: 'Rev 1.0 as it came from JLCPCB. The mains zone is on the left and the ESP32-S3 with the low-voltage side on the right',
          es: 'La Rev 1.0 tal como llegó de JLCPCB. A la izquierda la zona de red y a la derecha la ESP32-S3 con el lado de baja tensión',
        },
      },
      {
        type: 'image',
        src: 'bench',
        caption: {
          en: 'On the mains through an isolation transformer, metering a light bulb',
          es: 'En la red a través de un transformador de aislamiento, midiendo un bombillo',
        },
      },
      {
        type: 'image',
        src: 'app',
        fit: 'contain',
        caption: {
          en: 'The app on a phone, with the charge circuit, temperatures and the power gauge. Voltage still reads high because the meter is not calibrated yet',
          es: 'La app en el celular, con el circuito de carga, las temperaturas y el medidor de potencia. La tensión aún se lee alta porque falta calibrar el medidor',
        },
      },
      {
        type: 'image',
        src: 'system',
        fit: 'contain',
        caption: {
          en: 'The whole system with the temperature probe, the stop button and the dashboard on the laptop',
          es: 'El sistema completo, con la sonda de temperatura, el botón de parada y el tablero en el computador',
        },
      },
      {
        type: 'image',
        src: 'render',
        fit: 'contain',
        caption: {
          en: '3D render in Altium before fabrication. The mains zone on the left is kept apart from the ESP32-S3 and the low-voltage side',
          es: 'Render 3D en Altium antes de fabricarla. La zona de red a la izquierda queda separada de la ESP32-S3 y del lado de baja tensión',
        },
      },
      {
        type: 'image',
        src: 'layout',
        fit: 'contain',
        caption: {
          en: '2D layout in Altium, 130 × 100 mm on two layers. The hatched strip is the copper-free barrier between the mains and the rest',
          es: 'Layout 2D en Altium, 130 × 100 mm en dos capas. La franja rayada es la barrera sin cobre entre la red y el resto',
        },
      },
      {
        type: 'video',
        src: 'schematic',
        fit: 'contain',
        bg: 'light',
        caption: { en: 'The six sheets of the schematic in Altium, one after another', es: 'Las seis hojas del esquemático en Altium, una tras otra' },
      },
    ],
    specs: [
      { k: 'MCU', v: 'ESP32-S3-WROOM-1 · WiFi' },
      { k: { en: 'Metering', es: 'Medición' }, v: { en: 'ATM90E26 · AMC3330 isolated amp · clamp-on CT', es: 'ATM90E26 · amplificador aislado AMC3330 · pinza CT' } },
      { k: { en: 'Mains', es: 'Red' }, v: { en: '120 V L–N or 240 V L1–L2', es: '120 V L–N o 240 V L1–L2' } },
      { k: { en: 'Isolation', es: 'Aislamiento' }, v: { en: 'Reinforced · 6.7 mm barrier', es: 'Reforzado · barrera de 6,7 mm' } },
      { k: { en: 'Actuation', es: 'Actuación' }, v: 'PhotoMOS AQY214EHAX · 5000 Vrms' },
      { k: { en: 'Sensors', es: 'Sensores' }, v: 'DS18B20 · AHT20 · DS3231' },
      { k: 'PCB', v: { en: '130 × 100 mm · 2 layers · JLCPCB', es: '130 × 100 mm · 2 capas · JLCPCB' } },
      { k: 'EDA', v: { en: 'Altium Designer · 6 hierarchical sheets', es: 'Altium Designer · 6 hojas jerárquicas' } },
      { k: 'Firmware', v: 'C++ · PlatformIO · OTA' },
      { k: 'App', v: 'Firebase · JavaScript' },
      { k: { en: 'Status', es: 'Estado' }, v: { en: 'Rev 1.0 working · calibration next', es: 'Rev 1.0 funcionando · sigue la calibración' } },
    ],
    en: {
      tagline: 'A board I designed from scratch that sits next to an electric car’s charger. It meters every charge, pauses or resumes it from an app and keeps the 120–240 V mains away from everything you can touch. The first revision worked without cutting a single trace.',
      problem: 'A home EV charger does its job but says almost nothing. It won’t tell you how much energy went in or what the charge cost, and it can’t be paused from afar. Adding that means measuring right on the mains, at 120 or 240 V, without any of it reaching the USB port, the sensors or the person who plugs in the car.',
      did: [
        'Designed the board in Altium, from a six-sheet hierarchical schematic to a two-layer 130 × 100 mm PCB that JLCPCB fabricated and assembled.',
        'Measured voltage through a TI AMC3330 isolated amplifier and current with a clamp-on CT, both into an ATM90E26 metering IC that reports to the ESP32-S3 over SPI. A 6.7 mm copper-free barrier keeps the mains apart.',
        'Left the contactor out. A PhotoMOS with 5000 Vrms isolation opens the charger’s enable terminals, so the charger itself stops the charge.',
        'Wrote the firmware in C++. Temperature, emergency-stop and fault cut-offs run on the board with no internet, readings are buffered when WiFi drops and updates arrive over the air in about 70 s.',
        'Built the web app on Firebase, with live power, energy and cost, history, alarms and a pause button that waits for the board to confirm. Then tested it all on the mains through an isolation transformer.',
      ],
    },
    es: {
      tagline: 'Una placa que diseñé desde cero y que se instala junto al cargador de un carro eléctrico. Mide cada carga, la pausa o la reanuda desde una app y mantiene la red de 120–240 V lejos de todo lo que se puede tocar. La primera versión funcionó sin cortar una sola pista.',
      problem: 'El cargador de pared de un carro eléctrico hace su trabajo pero casi no cuenta nada. No dice cuánta energía entregó ni cuánto costó la carga, y no deja pausarla de lejos. Agregarlo exige medir directo sobre la red, a 120 o 240 V, sin que nada de eso llegue al puerto USB, a los sensores ni a quien conecta el carro.',
      did: [
        'Diseñé la placa en Altium, desde un esquemático jerárquico de seis hojas hasta una PCB de dos capas de 130 × 100 mm que JLCPCB fabricó y ensambló.',
        'Medí la tensión con un amplificador aislado TI AMC3330 y la corriente con una pinza CT. Las dos llegan a un ATM90E26 que le reporta a la ESP32-S3 por SPI, y una barrera de 6,7 mm sin cobre separa la red del resto.',
        'Dejé por fuera el contactor. Un PhotoMOS con aislamiento de 5000 Vrms abre los bornes de habilitación del cargador, y es el cargador el que detiene la carga.',
        'Escribí el firmware en C++. Los cortes por temperatura, parada de emergencia y fallas corren en la placa sin internet, las lecturas se guardan si se cae el WiFi y las actualizaciones llegan por OTA en unos 70 s.',
        'Hice la app web sobre Firebase, con potencia, energía y costo en vivo, historial, alarmas y un botón de pausa que espera la confirmación de la placa. Después probé todo en la red a través de un transformador de aislamiento.',
      ],
    },
  },
  // ⚠ VERIFICAR — proyecto nuevo (25 sep 2026), armado solo con lo que se ve en los videos y fotos de Nicolás
  // (carpeta «PIC / Medición EEG y EMG»). Faltan equipo, materia, rol y cifras.
  {
    id: 'eeg-emg',
    name: { en: 'EEG & EMG biosignal acquisition', es: 'Adquisición de señales EEG y EMG' },
    year: '2025',
    repo: null,
    demo: null,
    team: null, // ⚠ PENDIENTE — ¿individual o en equipo? ¿de qué materia?
    media: [
      {
        type: 'video',
        src: 'emg',
        fit: 'contain',
        caption: { en: 'Opening and closing the hand shows up live in LabVIEW as forearm EMG', es: 'Abrir y cerrar la mano se ve en vivo en LabVIEW como EMG del antebrazo' },
      },
      { type: 'video', src: 'eeg-scope', caption: { en: 'The signal from the forehead electrodes on the oscilloscope', es: 'La señal de los electrodos de la frente en el osciloscopio' } },
      {
        type: 'video',
        src: 'test-bench',
        fit: 'contain',
        caption: {
          en: 'Test bench with the battery-powered board in its enclosure, a function generator and SINAD / THD in LabVIEW',
          es: 'Banco de pruebas con la placa alimentada por batería en su caja, un generador de funciones y SINAD / THD en LabVIEW',
        },
      },
      {
        type: 'image',
        src: 'board',
        fit: 'contain',
        caption: { en: 'Front-end board on the bench, with the NI DAQ and the function generator behind', es: 'Placa de adquisición en la mesa, con la DAQ de NI y el generador de funciones detrás' },
      },
      { type: 'image', src: 'scope-decode', caption: { en: 'I²C reads decoded on the oscilloscope', es: 'Lecturas I²C decodificadas en el osciloscopio' } },
    ],
    specs: [
      { k: { en: 'Electrodes', es: 'Electrodos' }, v: { en: 'Surface · forearm (EMG) and forehead (EEG)', es: 'De superficie · antebrazo (EMG) y frente (EEG)' } },
      { k: 'Front-end', v: { en: 'Instrumentation amplifier + filter stage', es: 'Amplificador de instrumentación + etapa de filtrado' } },
      { k: { en: 'Power', es: 'Alimentación' }, v: { en: 'LiPo battery · aluminum enclosure', es: 'Batería LiPo · caja de aluminio' } },
      { k: { en: 'Acquisition', es: 'Adquisición' }, v: 'NI DAQ · LabVIEW' },
      { k: { en: 'Validation', es: 'Validación' }, v: { en: 'SINAD and THD per stage', es: 'SINAD y THD por etapa' } },
      { k: { en: 'Instruments', es: 'Instrumentos' }, v: 'Keysight 33500B · InfiniiVision DSOX2024A' },
      { k: { en: 'Gain / band', es: 'Ganancia / banda' }, v: null }, // ⚠ PENDIENTE — ganancia y banda de paso de cada canal
    ],
    en: {
      tagline: 'An acquisition chain for muscle (EMG) and brain (EEG) signals, with surface electrodes on the forearm and the forehead, a battery-powered analog front-end and live analysis in LabVIEW.',
      problem: 'Biopotentials are tiny (microvolts for EEG, millivolts for EMG), buried in noise and mains hum, and picked up through the skin. The chain has to amplify and filter them without distorting what it is trying to measure.',
      did: [
        'Surface electrodes on the forearm (EMG) and on the forehead (EEG) feed a battery-powered analog front-end, housed in an aluminum enclosure.',
        'Digitized the signals with an NI DAQ and plotted them live in LabVIEW, in time and in frequency, while the hand opened and closed.',
        'Characterized the chain with a function generator, measuring SINAD and THD after the instrumentation amplifier, after the filter and at the output.',
        'Checked the signals, and a decoded I²C bus, on the oscilloscope.',
      ],
    },
    es: {
      tagline: 'Cadena de adquisición de señales musculares (EMG) y cerebrales (EEG), con electrodos de superficie en el antebrazo y la frente, un front-end analógico alimentado por batería y análisis en vivo en LabVIEW.',
      problem: 'Los biopotenciales son muy pequeños (microvoltios en EEG, milivoltios en EMG), vienen enterrados en ruido y en la interferencia de la red eléctrica, y se captan a través de la piel. La cadena tiene que amplificarlos y filtrarlos sin deformar lo que quiere medir.',
      did: [
        'Electrodos de superficie en el antebrazo (EMG) y en la frente (EEG) alimentan un front-end analógico con batería, montado en una caja de aluminio.',
        'Digitalicé las señales con una DAQ de NI y las graficué en vivo en LabVIEW, en tiempo y en frecuencia, mientras la mano se abría y se cerraba.',
        'Caractericé la cadena con un generador de funciones y medí SINAD y THD después del amplificador de instrumentación, después del filtro y a la salida.',
        'Revisé las señales, y un bus I²C decodificado, en el osciloscopio.',
      ],
    },
  },
  // ⚠ VERIFICAR — proyecto nuevo (25 sep 2026), armado con las fotos de Nicolás (carpeta «PIC / Medición con LVDT»).
  // Las placas dicen «Proyecto IELEC 2 · Grupo 4»; la base, «46K42 V1». Faltan integrantes, materia, rol y cifras.
  {
    id: 'lvdt',
    name: { en: 'LVDT micro-fracture measurement', es: 'Medición de microfracturas con LVDT' },
    year: '2025',
    repo: null,
    demo: null,
    team: { en: 'Group project', es: 'Proyecto en grupo' }, // ⚠ PENDIENTE — nombres del equipo
    media: [
      {
        type: 'image',
        src: 'system',
        caption: {
          en: 'The complete setup, with the LVDT on its 3D-printed jig, the conditioning board on top of the PIC board and the dial indicator as the reference',
          es: 'El montaje completo, con el LVDT en su soporte impreso en 3D, la placa de acondicionamiento sobre la del PIC y el comparador como referencia',
        },
      },
      { type: 'image', src: 'jig', caption: { en: '3D-printed jig that lines up the micrometer head, the LVDT and the digital dial indicator', es: 'Soporte impreso en 3D que alinea el tornillo micrométrico, el LVDT y el comparador digital' } },
      { type: 'image', src: 'pcb', fit: 'contain', caption: { en: 'Custom LVDT signal-conditioning PCB, stacked on the PIC18F46K42 board', es: 'PCB de acondicionamiento del LVDT, montada sobre la placa del PIC18F46K42' } },
      {
        type: 'image',
        src: 'bench',
        caption: {
          en: 'Anti-aliasing filter board on the PIC board, with an MPLAB Snap debugger and a USB-serial adapter',
          es: 'Placa del filtro antialiasing sobre la del PIC, con un depurador MPLAB Snap y un adaptador USB-serial',
        },
      },
      { type: 'image', src: 'cad', fit: 'contain', bg: 'light', caption: { en: 'CAD model of the jig', es: 'Modelo CAD del soporte' } },
    ],
    specs: [
      { k: 'Sensor', v: 'LVDT' },
      { k: { en: 'Conditioning', es: 'Acondicionamiento' }, v: { en: 'Custom PCB (group design)', es: 'PCB a la medida (diseño del grupo)' } },
      { k: { en: 'Filtering', es: 'Filtrado' }, v: { en: 'Anti-aliasing board · 2 channels', es: 'Placa antialiasing · 2 canales' } },
      { k: 'MCU', v: 'PIC18F46K42' }, // ⚠ VERIFICAR — la placa base dice «46K42 V1»
      { k: { en: 'Reference', es: 'Referencia' }, v: { en: 'Micrometer head · digital dial indicator', es: 'Tornillo micrométrico · comparador digital' } },
      { k: { en: 'Mechanics', es: 'Mecánica' }, v: { en: '3D-printed jig, modeled in CAD', es: 'Soporte impreso en 3D, modelado en CAD' } },
      { k: { en: 'Resolution', es: 'Resolución' }, v: null }, // ⚠ PENDIENTE — resolución y rango medidos
    ],
    en: {
      tagline: 'A displacement-measurement system built to detect micro-fractures. It pairs an LVDT on a 3D-printed jig with a custom signal-conditioning board and a PIC microcontroller, and checks the readings against a micrometer and a dial indicator.',
      problem: 'A micro-fracture shows up as a displacement far too small for a ruler or a caliper. The LVDT output has to be conditioned, filtered and digitized without losing that resolution, and every reading needs a trusted reference to be compared against.',
      did: [
        'A custom signal-conditioning PCB for the LVDT, designed by the group and stacked on a PIC18F46K42 board.',
        'A separate two-channel anti-aliasing filter board in front of the microcontroller.',
        'A 3D-printed jig, modeled in CAD, that holds the LVDT in line with a micrometer head and a digital dial indicator to compare readings.',
        'The PIC programmed and debugged with an MPLAB Snap, with a USB-serial link to the computer.',
      ],
    },
    es: {
      tagline: 'Sistema de medición de desplazamiento para detectar microfracturas. Combina un LVDT sobre un soporte impreso en 3D con una placa de acondicionamiento a la medida y un microcontrolador PIC, y contrasta las lecturas con un tornillo micrométrico y un comparador.',
      problem: 'Una microfractura se manifiesta como un desplazamiento demasiado pequeño para una regla o un calibrador. La salida del LVDT hay que acondicionarla, filtrarla y digitalizarla sin perder esa resolución, y cada lectura necesita una referencia confiable con la cual compararse.',
      did: [
        'Una PCB de acondicionamiento a la medida para el LVDT, diseñada por el grupo y montada sobre una placa con PIC18F46K42.',
        'Una placa aparte con un filtro antialiasing de dos canales antes del microcontrolador.',
        'Un soporte impreso en 3D, modelado en CAD, que alinea el LVDT con un tornillo micrométrico y un comparador digital para contrastar las lecturas.',
        'El PIC programado y depurado con un MPLAB Snap, con enlace USB-serial al computador.',
      ],
    },
  },
  {
    id: 'conveyor',
    name: { en: 'DC motor control for a conveyor belt', es: 'Control de motor DC para banda transportadora' },
    year: '2025',
    repo: 'https://github.com/NicoGomez4262/Control_BandaTransportadora',
    demo: null,
    team: null,
    // ⚠ VERIFICAR — el video del 25 nov 2025 grafica RPM medidas contra una referencia (sp) con detección del tiempo
    // de establecimiento: ¿esa versión es en lazo cerrado? ¿qué sensor mide las RPM? Si sí, actualizar «Control».
    media: [
      { type: 'video', src: 'belt', caption: { en: 'Turning the potentiometer that sets the belt’s speed and direction', es: 'Girando el potenciómetro que fija la velocidad y el sentido de la banda' } },
      {
        type: 'video',
        src: 'rpm-plot',
        caption: { en: 'Measured RPM against the setpoint, plotted live in Python with settling-time detection', es: 'RPM medidas contra la referencia, graficadas en vivo en Python con detección del tiempo de establecimiento' },
      },
      { type: 'image', src: 'setup', caption: { en: 'The conveyor model with its DC motor and the control electronics', es: 'El modelo de la banda con su motor DC y la electrónica de control' } },
    ],
    specs: [
      { k: 'MCU', v: 'Arduino Uno' },
      { k: { en: 'Driver', es: 'Driver' }, v: { en: 'L298N H-bridge', es: 'Puente H L298N' } },
      { k: { en: 'Control', es: 'Control' }, v: { en: 'Open-loop PWM', es: 'PWM en lazo abierto' } },
      { k: { en: 'Input', es: 'Entrada' }, v: { en: 'Potentiometer · ADC', es: 'Potenciómetro · ADC' } },
      { k: { en: 'Telemetry', es: 'Telemetría' }, v: 'Serial (UART)' },
      { k: { en: 'Language', es: 'Lenguaje' }, v: 'C' },
    ],
    en: {
      tagline: 'Direction and speed of a DC motor from a single potentiometer, with an H-bridge, a dead zone and a friction-aware minimum PWM.',
      problem: 'One potentiometer has to control two things at once, direction and speed, without the motor jittering at the centre or stalling from static friction.',
      did: [
        'Mapped one potentiometer to both direction and speed. The lower half runs the motor in reverse, the upper half runs it forward, and a dead zone in the middle stops it.',
        'Drove the motor through an L298N H-bridge, with two pins for direction and one PWM pin for speed.',
        'Set a minimum PWM duty so the motor overcomes static friction at start-up instead of stalling.',
        'Streamed telemetry over serial for live monitoring.',
      ],
    },
    es: {
      tagline: 'Dirección y velocidad de un motor DC con un solo potenciómetro, puente H, zona muerta y un PWM mínimo que tiene en cuenta la fricción.',
      problem: 'Un potenciómetro tiene que controlar dos cosas a la vez, sentido y velocidad, sin que el motor tiemble en el centro ni se trabe por fricción estática.',
      did: [
        'Mapeé un potenciómetro a sentido y velocidad. La mitad inferior mueve el motor en reversa, la superior hacia adelante y una zona muerta en el centro lo detiene.',
        'Manejé el motor a través de un puente H L298N, con dos pines para el sentido y uno de PWM para la velocidad.',
        'Fijé un ciclo útil mínimo de PWM para que el motor venza la fricción estática al arrancar en lugar de trabarse.',
        'Envié telemetría por serial para monitoreo en vivo.',
      ],
    },
  },
  {
    id: 'volley-pong',
    name: { en: 'VOLLEY-PONG — two-player volleyball game on an FPGA', es: 'VOLLEY-PONG — voleibol para dos jugadores en FPGA' },
    year: '2024',
    repo: 'https://github.com/RuDomiv/VOLLEY-PONG-VHDL',
    demo: null,
    // Equipo confirmado por Nicolás (24 sep 2026).
    team: { en: 'With Ruslán Domínguez Ivanova and Luis Alberto Muñoz Rodríguez', es: 'Con Ruslán Domínguez Ivanova y Luis Alberto Muñoz Rodríguez' },
    // ⚠ VERIFICAR — nombre exacto de la materia. El repo dice "final exam of the digital systems course".
    course: { en: 'Digital Systems · final exam', es: 'Sistemas Digitales · examen final' },
    media: [
      { type: 'video', src: 'gameplay', fit: 'contain', caption: { en: 'A rally on the VGA monitor, played with the two joysticks', es: 'Una jugada en el monitor VGA, con los dos joysticks' } },
      { type: 'image', src: 'board', caption: { en: 'DE2-115 with the LM393 joystick interface on the breadboard', es: 'La DE2-115 con la interfaz de joysticks (LM393) en la protoboard' } },
      { type: 'image', src: 'scope', fit: 'contain', caption: { en: 'Joystick comparator outputs on the scope', es: 'Salidas del comparador del joystick en el osciloscopio' } },
      { type: 'image', src: 'rtl', fit: 'contain', bg: 'light', caption: { en: 'Quartus RTL view of the top level', es: 'Vista RTL del nivel superior en Quartus' } },
      { type: 'image', src: 'schematic', fit: 'contain', bg: 'light', caption: { en: 'Joystick interface · LM393 comparators', es: 'Interfaz del joystick · comparadores LM393' } },
    ],
    specs: [
      { k: 'FPGA', v: 'Intel Cyclone IV E · EP4CE115F29C7' },
      { k: { en: 'Board', es: 'Tarjeta' }, v: 'Terasic DE2-115' },
      { k: 'HDL', v: 'VHDL' },
      { k: { en: 'Tools', es: 'Herramientas' }, v: 'Quartus II 13.1 · ModelSim' },
      { k: { en: 'Clock', es: 'Reloj' }, v: '50 MHz' },
      { k: { en: 'Video', es: 'Video' }, v: { en: 'VGA 800×600 · 24-bit RGB', es: 'VGA 800×600 · RGB de 24 bits' } },
      { k: { en: 'Inputs', es: 'Entradas' }, v: { en: '2 joysticks (LM393) · push-buttons', es: '2 joysticks (LM393) · pulsadores' } },
      { k: { en: 'Techniques', es: 'Técnicas' }, v: { en: 'Counters · clock-enable dividers · edge detection · fixed-point math', es: 'Contadores · divisores por habilitación · detección de flancos · aritmética en punto fijo' } },
    ],
    en: {
      tagline: 'Volleyball-style Pong in pure VHDL on a DE2-115, played with two joysticks. It has SVGA video, ball physics with gravity, a boost meter and first-to-7 scoring.',
      problem: 'Everything a video game needs (video timing, physics, collisions, scoring and graphics) has to be built as parallel digital hardware, with no processor and no frame buffer, in step with a 50 MHz pixel clock.',
      did: [
        'Built the video pipeline in VHDL around an 800×600 sync generator (H/V counters, porches and retrace) that drives 24-bit RGB to the board’s VGA port, and checked the line timing in a ModelSim testbench (21.1 µs per line).',
        'Implemented the ball physics in hardware with fixed-point integer math. It handles gravity, bounces off the walls, ceiling, net and paddles, and a return angle that depends on where the ball hits the paddle.',
        'Added a per-player boost (15 % faster return, 8 s recharge) and first-to-7 scoring with edge-detected single pulses. The serve side comes from the parity of a free-running counter.',
        'Drew every object from sprite ROMs (8 bits per channel) through a per-pixel priority multiplexer, and read the joysticks through LM393 comparators, checked on the oscilloscope.',
      ],
    },
    es: {
      tagline: 'Pong estilo voleibol en VHDL puro sobre una DE2-115, para jugar con dos joysticks. Tiene video SVGA, física de la pelota con gravedad, medidor de boost y marcador a 7 puntos.',
      problem: 'Todo lo que necesita un videojuego (temporización de video, física, colisiones, marcador y gráficos) tiene que construirse como hardware digital en paralelo, sin procesador ni frame buffer, al ritmo de un reloj de píxel de 50 MHz.',
      did: [
        'Construimos el pipeline de video en VHDL alrededor de un generador de sincronía de 800×600 (contadores H/V, porches y retrazo) que entrega RGB de 24 bits al puerto VGA de la tarjeta, y verificamos la temporización de línea en un testbench de ModelSim (21,1 µs por línea).',
        'Implementamos la física de la pelota en hardware con aritmética entera en punto fijo. Maneja la gravedad, los rebotes contra paredes, techo, red y paletas, y un ángulo de salida que depende de dónde golpea la pelota en la paleta.',
        'Agregamos un boost por jugador (15 % más de velocidad, recarga de 8 s) y un marcador a 7 puntos con pulsos únicos por detección de flanco. El lado del saque sale de la paridad de un contador libre.',
        'Dibujamos cada objeto desde ROM de sprites (8 bits por canal) con un multiplexor de prioridad por píxel, y leímos los joysticks con comparadores LM393, verificados en el osciloscopio.',
      ],
    },
  },
  {
    id: 'correlacium',
    name: { en: 'CORRELACIUM-LEVIOSA — gesture recognition by correlation', es: 'CORRELACIUM-LEVIOSA — reconocimiento de gestos por correlación' },
    year: '2024',
    repo: 'https://github.com/RuDomiv/CORRELACIUM-LEVIOSA',
    demo: null,
    team: { en: 'With Ruslán Domínguez Ivanova', es: 'Con Ruslán Domínguez Ivanova' },
    // ⚠ VERIFICAR — nombre exacto de la materia. El repo dice "final project of the Signal Processing course".
    course: { en: 'Signal Processing · final project', es: 'Procesamiento de Señales · proyecto final' },
    media: [
      { type: 'video', src: 'cad', fit: 'contain', bg: 'light', caption: { en: 'CAD model of the wand, exploded', es: 'Modelo CAD de la varita, en vista explosionada' } },
      { type: 'video', src: 'print', caption: { en: '3D-printing the wand', es: 'Imprimiendo la varita en 3D' } },
      { type: 'image', src: 'wand', fit: 'contain', caption: { en: 'The finished wand showing “Leviosa” on its OLED', es: 'La varita terminada mostrando «Leviosa» en su OLED' } },
      { type: 'image', src: 'electronics', fit: 'contain', caption: { en: 'Raspberry Pi Pico, OLED and battery during assembly', es: 'Raspberry Pi Pico, OLED y batería durante el ensamble' } },
      { type: 'image', src: 'sensor', fit: 'contain', caption: { en: 'Perfboard with the accelerometer module and the capture button', es: 'Placa perforada con el módulo del acelerómetro y el botón de captura' } },
      { type: 'image', src: 'plot', fit: 'contain', caption: { en: 'Recorded X/Y/Z templates · data from the repo', es: 'Plantillas X/Y/Z grabadas · datos del repo' } },
    ],
    specs: [
      { k: 'MCU', v: 'Raspberry Pi Pico · MicroPython' }, // confirmado por Nicolás (24 sep 2026)
      { k: 'Sensor', v: { en: 'ADXL345 3-axis accelerometer · ±2 g', es: 'Acelerómetro ADXL345 de 3 ejes · ±2 g' } },
      { k: 'Bus', v: 'I²C · 400 kHz' },
      { k: { en: 'Sampling', es: 'Muestreo' }, v: { en: '100 Hz timer · 100-sample window', es: 'Timer de 100 Hz · ventana de 100 muestras' } },
      { k: { en: 'Display', es: 'Pantalla' }, v: 'OLED SSD1306 · 128×64' },
      { k: { en: 'Technique', es: 'Técnica' }, v: { en: 'Correlation vs. recorded templates', es: 'Correlación con plantillas grabadas' } },
    ],
    en: {
      tagline: 'A wand that recognizes four Harry Potter spells from its motion. It samples 3-axis acceleration at 100 Hz, matches it by correlation against recorded templates and shows the result on an OLED.',
      problem: 'The wand has to recognize a gesture from raw acceleration on a microcontroller, in real time and without a trained model. The signal is noisy and no two casts are identical, but the system still has to decide which spell it saw.',
      did: [
        'Set up an ADXL345 accelerometer over I²C (400 kHz, ±2 g, full resolution) and sampled all three axes at 100 Hz from a periodic timer into 100-sample sliding windows.',
        'Wrote a capture script. A push-button on a GPIO with pull-up starts a one-second recording and saves the X/Y/Z template to a file.',
        'Recorded templates for four spells (Leviosa, Expelliarmus, Lumos and Expecto Patronus) and scored every window by correlation on each axis, with a tuned threshold per spell.',
        'Showed the last detected spell on a 128×64 SSD1306 OLED that shares the same I²C bus.',
      ],
    },
    es: {
      tagline: 'Una varita que reconoce cuatro hechizos de Harry Potter por su movimiento. Toma la aceleración en 3 ejes a 100 Hz, la compara por correlación con plantillas grabadas y muestra el resultado en una OLED.',
      problem: 'La varita tiene que reconocer un gesto a partir de la aceleración cruda en un microcontrolador, en tiempo real y sin un modelo entrenado. La señal es ruidosa y ningún lanzamiento es idéntico, pero aun así el sistema tiene que decidir qué hechizo vio.',
      did: [
        'Configuramos un acelerómetro ADXL345 por I²C (400 kHz, ±2 g, resolución completa) y muestreamos los tres ejes a 100 Hz con un timer periódico, en ventanas deslizantes de 100 muestras.',
        'Escribimos un script de captura. Un pulsador en un GPIO con pull-up inicia una grabación de un segundo y guarda la plantilla X/Y/Z en un archivo.',
        'Grabamos plantillas de cuatro hechizos (Leviosa, Expelliarmus, Lumos y Expecto Patronus) y puntuamos cada ventana por correlación en cada eje, con un umbral ajustado por hechizo.',
        'Mostramos el último hechizo detectado en una OLED SSD1306 de 128×64 que comparte el mismo bus I²C.',
      ],
    },
  },
  {
    id: 'dreamsnake',
    name: { en: 'DreamSnake — two-player Snake on an Arduino Mega', es: 'DreamSnake — Snake para dos jugadores en Arduino Mega' },
    year: '2023',
    repo: 'https://github.com/NicoGomez4262/DreamSnake',
    demo: null,
    team: { en: 'With Juan Conrado and Felipe Useche', es: 'Con Juan Conrado y Felipe Useche' },
    media: [
      // Sale del video de YouTube hUZ8Faycb1c (23 oct 2026). Allá se subió vertical con un clip horizontal adentro:
      // los primeros 85 s se recortaron al clip y el tramo vertical del final va sobre su propio fondo desenfocado.
      // Conserva el audio (la melodía), que se oye en el visor ampliado.
      { type: 'video', src: 'video', caption: { en: 'Final-build test run', es: 'Prueba de funcionamiento del proyecto final' } },
      {
        type: 'image',
        src: 'prototype',
        caption: { en: 'The breadboard build with the LED matrix, the 20×4 LCD showing the game menu, the buttons and the speaker', es: 'El montaje en protoboard con la matriz LED, la LCD 20×4 con el menú del juego, los pulsadores y el parlante' },
      },
    ],
    specs: [
      { k: 'MCU', v: 'Arduino Mega 2560' },
      { k: { en: 'Display', es: 'Pantalla' }, v: { en: '2× MAX7219 8×8 LED · 20×4 I²C LCD', es: '2× MAX7219 LED 8×8 · LCD I²C 20×4' } },
      { k: { en: 'Input', es: 'Entrada' }, v: { en: 'Push-buttons · pull-up', es: 'Pulsadores · pull-up' } },
      { k: { en: 'Language', es: 'Lenguaje' }, v: 'C++ (Arduino)' },
      { k: { en: 'Team', es: 'Equipo' }, v: { en: '3 students', es: '3 estudiantes' } },
    ],
    en: {
      tagline: 'A real-time, two-player game on an 8-bit microcontroller, with LED matrices, an I²C LCD and a tune sequenced by a state machine.',
      problem: 'A real-time game on a microcontroller has to juggle display refresh, input and game state inside very limited memory.',
      did: [
        'Drove two MAX7219 8×8 LED matrices as the game field and a 20×4 I²C LCD.',
        'Read push-button input (pull-up) for two players.',
        'Sequenced a Pac-Man-inspired tune with a finite-state machine.',
        'Published the code openly as study material for other students.',
      ],
    },
    es: {
      tagline: 'Juego en tiempo real para dos jugadores sobre un microcontrolador de 8 bits, con matrices LED, una LCD I²C y una melodía secuenciada por una máquina de estados.',
      problem: 'Un juego en tiempo real sobre un microcontrolador tiene que manejar refresco de pantalla, entrada y estado del juego dentro de una memoria muy limitada.',
      did: [
        'Manejamos dos matrices LED MAX7219 de 8×8 como campo de juego y una LCD I²C de 20×4.',
        'Leímos la entrada de pulsadores (pull-up) para dos jugadores.',
        'Secuenciamos una melodía inspirada en Pac-Man con una máquina de estados.',
        'Publicamos el código abierto como material de estudio para otros estudiantes.',
      ],
    },
  },
  // La tesis de grado (30 nov 2026, pedido de Nicolás): deja de ser «Próximamente» y muestra el prototipo final.
  // Datos del libro final. Desde el 1 dic 2026 el PDF es el que mandó Nicolás (128 páginas, generado el 30 nov a las 21:19).
  // Tesis en pareja con Juan Esteban Montagut Velásquez. El libro se sirve desde public/assets/thesis/ (copia con
  // las imágenes recomprimidas a 180 ppp, 6,1 MB en vez de 10,4 MB) porque el repo es privado y su enlace da 404.
  // Los medios: video del Tetris jugado desde el celular, el panel con la vista de Navidad (Figura 36 del libro),
  // el panel apagado, la vista del Tetris en el quiosco (captura del repo, 3 nov 2026) y al final los dos renders del
  // concepto. La foto de los gabinetes por detrás se quitó el 30 nov por pedido de Nicolás. `slides` = la expo en Canva.
  // En el video sale «Juan» como jugador (es el coautor) y ninguna cara.
  {
    id: 'thesis',
    wide: true,
    name: { en: 'Interactive IoT LED façade', es: 'Fachada LED interactiva IoT' },
    year: '2026',
    repo: null, // el repo de la tesis es privado: se agrega cuando sea público
    demo: 'https://fachada-led.vercel.app',
    book: '/assets/thesis/fachada-led-interactiva.pdf',
    slides: 'https://canva.link/8uj9hnlndxta6ix', // la presentación de la sustentación en Canva, solo lectura
    team: { en: 'With Juan Esteban Montagut Velásquez', es: 'Con Juan Esteban Montagut Velásquez' },
    course: { en: 'Electronic Engineering · graduation thesis', es: 'Ingeniería Electrónica · proyecto de grado' },
    media: [
      {
        type: 'video',
        src: 'tetris',
        fit: 'contain',
        caption: { en: 'Playing Tetris on the panel with a phone as the gamepad', es: 'Tetris en el panel, con el celular como control' },
      },
      {
        type: 'image',
        src: 'christmas',
        fit: 'contain',
        caption: {
          en: 'The final prototype. Four cabinets make a 1 × 2 m panel of 168 × 336 LEDs, here with the Christmas animation',
          es: 'El prototipo final. Cuatro gabinetes forman un panel de 1 × 2 m y 168 × 336 LED, aquí con la animación de Navidad',
        },
      },
      { type: 'image', src: 'panel', fit: 'contain', caption: { en: 'The panel switched off, on its stand with wheels', es: 'El panel apagado, en su soporte con ruedas' } },
      {
        type: 'image',
        src: 'kiosk',
        fit: 'contain',
        caption: { en: 'The Tetris view the kiosk sends to the panel, one pixel per LED', es: 'La vista del Tetris que el quiosco le manda al panel, un píxel por LED' },
      },
      { type: 'image', src: 'facade', fit: 'contain', caption: { en: 'Concept render · Tetris on the façade', es: 'Render del concepto · Tetris en la fachada' } },
      {
        type: 'image',
        src: 'modes',
        fit: 'contain',
        bg: 'light',
        caption: { en: 'Concept render of the three modes, later named Tetris, Píxel Colectivo and Momento Especial', es: 'Render del concepto con los tres módulos, que al final se llamaron Tetris, Píxel Colectivo y Momento Especial' },
      },
    ],
    specs: [
      { k: 'Panel', v: { en: '4 Lightlink P5.95 cabinets · 1 × 2 m · 168 × 336 LEDs', es: '4 gabinetes Lightlink P5,95 · 1 × 2 m · 168 × 336 LED' } },
      { k: { en: 'Controller', es: 'Controladora' }, v: { en: 'NovaStar V960 · HDMI in · 1,920 Hz refresh', es: 'NovaStar V960 · entrada HDMI · refresco de 1.920 Hz' } },
      { k: { en: 'Server', es: 'Servidor' }, v: 'Node.js · Express · Socket.IO' },
      { k: 'App', v: 'PWA · React · Vite · PixiJS v8 (WebGL)' },
      { k: { en: 'Data', es: 'Datos' }, v: 'Firebase Auth (JWT) · Firestore · PostgreSQL' },
      { k: { en: 'Latency', es: 'Latencia' }, v: { en: '83 ± 8 ms command to panel · p95 132.5 ms from a phone on 5G', es: '83 ± 8 ms del comando al panel · p95 de 132,5 ms desde un celular en 5G' } },
      { k: { en: 'Tests', es: 'Pruebas' }, v: { en: '50 cases · 38 pass · 11 partly · 1 fails', es: '50 casos · 38 cumplen · 11 en parte · 1 no' } },
    ],
    en: {
      tagline: 'Tetris at building scale. Anyone scans a QR code and plays on a 1 × 2 m LED panel from their phone, in real time. It is the working prototype for the 500 m² façade of the Engineering building.',
      problem: 'The Engineering building at the Javeriana has a façade of about 500 m² that says nothing today. Turning it into something the community uses takes a system that many people can drive from their phones at once, with a delay short enough that a game still feels live.',
      did: [
        'Built the whole chain from the phone to the LEDs. A PWA in React, a Node.js server with Socket.IO, a kiosk browser that draws each view with PixiJS on WebGL and sends it over HDMI to a NovaStar V960 controller, and four Lightlink P5.95 cabinets.',
        'Three modules run on the panel. A Tetris where the phone becomes the gamepad, Píxel Colectivo, a shared canvas for up to 24 people painting at once, and Momento Especial, animations that follow the university calendar.',
        'Added Google sign-in through Firebase (JWT), admin and player roles, and a FIFO queue that hands out 5-minute turns and estimates the wait. Firestore keeps users and scores and PostgreSQL logs every command.',
        'Set up the controller and the receiving cards in NovaLCT so each pixel of the kiosk lights exactly one LED, with text sized to be read from 3 to 8 m away.',
        'Measured it on the final setup by reading the image on the cable between the controller and the cabinets. Without a network in between the chain takes 83 ± 8 ms from command to image, and from a phone on 5G with the server next to the kiosk the p95 was 132.5 ms, under the 150 ms target.',
        'Wrote a 50-case test protocol with every criterion fixed before measuring. 38 cases pass, 11 pass in part and 1 fails, the end-to-end latency with the server in the cloud, because every move crosses from Bogotá to Virginia and back.',
      ],
    },
    es: {
      tagline: 'Tetris a escala de edificio. Cualquiera escanea un QR y juega desde su celular en un panel LED de 1 × 2 m, en tiempo real. Es el prototipo funcional para la fachada de 500 m² del edificio de Ingeniería.',
      problem: 'El edificio de Ingeniería de la Javeriana tiene una fachada de unos 500 m² que hoy no comunica nada. Volverla un espacio de la comunidad exige un sistema que muchas personas manejen a la vez desde el celular, con un retraso tan corto que un juego se sienta en vivo.',
      did: [
        'Armamos toda la cadena, del celular a los LED. Una PWA en React, un servidor en Node.js con Socket.IO, un navegador en modo quiosco que dibuja cada vista con PixiJS sobre WebGL y la manda por HDMI a una controladora NovaStar V960, y cuatro gabinetes Lightlink P5,95.',
        'En el panel corren tres módulos. Un Tetris en el que el celular se vuelve el control, el Píxel Colectivo, un lienzo que pintan hasta 24 personas a la vez, y Momento Especial, con animaciones que siguen el calendario de la universidad.',
        'Sumamos el ingreso con Google por Firebase (JWT), los roles de administrador y jugador, y una cola FIFO que reparte turnos de 5 minutos y estima la espera. Firestore guarda usuarios y puntajes, y PostgreSQL registra cada comando.',
        'Configuramos la controladora y las tarjetas receptoras en NovaLCT para que cada píxel del quiosco encienda un solo LED, con letras pensadas para leerse de 3 a 8 m.',
        'Lo medimos sobre el montaje final, leyendo la imagen en el cable que va de la controladora a los gabinetes. Sin red de por medio el sistema tarda 83 ± 8 ms del comando a la imagen, y desde un celular en 5G con el servidor junto al quiosco el p95 fue de 132,5 ms, bajo los 150 ms exigidos.',
        'Escribimos un protocolo de 50 casos, cada uno con su criterio fijado antes de medir. 38 cumplen, 11 cumplen en parte y 1 no cumple, la latencia de punta a punta con el servidor en la nube, porque cada jugada va de Bogotá a Virginia y vuelve.',
      ],
    },
  },
]

/**
 * Software secundario: compacto, enmarcado desde su relación con el hardware.
 * `name` es texto o { en, es }. `hardware` = id del proyecto de HARDWARE enlazado.
 */
export const SOFTWARE = [
  {
    id: 'proteo-web',
    name: 'PROTEO — Web dashboard',
    year: '2025',
    repo: 'https://github.com/NicoGomez4262/PROTEO_DEF',
    demo: 'https://mi-app-vsc.web.app',
    hardware: 'proteo',
    stack: ['JavaScript', 'Firebase', 'Firestore', 'Chart.js'],
    en: {
      tagline: 'The web side of the PROTEO locker. It sends unlock and photo commands to the Raspberry Pi through a Firestore document, mirrors the door state and IR sensor live, and on a suspicious opening fires an email alert with an automatic photo. Separate dashboards for guests, hosts and admins.',
      facts: 'Firebase Auth · 3 roles · live Firestore sync',
    },
    es: {
      tagline: 'La cara web del casillero PROTEO. Envía comandos de apertura y de foto a la Raspberry Pi mediante un documento de Firestore, refleja en vivo el estado de la puerta y del sensor IR y, ante una apertura sospechosa, dispara una alerta por correo con foto automática. Tableros separados para huéspedes, anfitriones y administradores.',
      facts: 'Firebase Auth · 3 roles · sincronización en vivo con Firestore',
    },
  },
  {
    id: 'voltio-residencial',
    name: 'Voltio Residencial',
    year: '2026',
    repo: 'https://github.com/NicoGomez4262/voltio-residencial',
    demo: 'https://voltio-red.web.app',
    stack: ['JavaScript', 'Firebase', 'PWA'],
    en: {
      tagline: 'Shared EV-charging infrastructure for a residential complex, with kWh metering from a photo of the meter, host-confirmed bookings and monthly consumption reports per tower.',
      facts: 'Pilot · 3 towers · 96 apartments',
    },
    es: {
      tagline: 'Infraestructura de carga compartida para vehículos eléctricos en un conjunto residencial, con medición de kWh a partir de una foto del contador, reservas confirmadas por el anfitrión y reportes mensuales de consumo por torre.',
      facts: 'Piloto · 3 torres · 96 apartamentos',
    },
  },
  // Repo nuevo del 19 oct 2026. Todo sale de su README.
  {
    id: 'face-anonymizer',
    name: { en: 'Video face anonymizer', es: 'Anonimizador de caras en video' },
    year: '2026',
    repo: 'https://github.com/NicoGomez4262/face-anonymizer-video',
    demo: null,
    stack: ['Python', 'ONNX Runtime', 'OpenVINO', 'FFmpeg'],
    en: {
      tagline: 'Finds the faces and heads in a video and blurs them beyond recovery, on the local machine and with no cloud. Three detectors check each other so fisheye, overhead and low-light cameras are covered too, and every output is verified against the original before it is saved.',
      facts: '3 detectors · PSNR ≥ 30 dB outside the blur · SHA-256 log per video',
    },
    es: {
      tagline: 'Encuentra las caras y cabezas de un video y las desenfoca sin vuelta atrás, en el propio equipo y sin nube. Tres detectores se revisan entre sí para cubrir también cámaras ojo de pez, cenitales y con poca luz, y cada salida se verifica contra el original antes de guardarse.',
      facts: '3 detectores · PSNR ≥ 30 dB fuera del desenfoque · registro SHA-256 por video',
    },
  },
  {
    id: 'video-dj',
    name: 'Video_DJ',
    year: '2026',
    wip: true,
    repo: 'https://github.com/NicoGomez4262/Video_DJ',
    demo: null,
    stack: ['TypeScript', 'Computer vision', 'Web Audio'],
    en: {
      tagline: 'A loop station driven by hand and body tracking, where camera-based perception turns into actions. It started from an 11-document engineering plan with a latency analysis and ADRs.',
      facts: null,
    },
    es: {
      tagline: 'Una loop station controlada por seguimiento de manos y cuerpo, en la que la percepción por cámara se convierte en acciones. Arrancó con un plan de ingeniería de 11 documentos, con análisis de latencia y ADRs.',
      facts: null,
    },
  },
  {
    id: 'psicosentir',
    name: 'Psicosentir y Actuar',
    year: '2026',
    private: true,
    repo: null,
    demo: 'https://psicosentir-y-actuar.vercel.app',
    stack: ['Next.js', 'TypeScript', 'Firebase'],
    en: { tagline: 'Production platform and design system for a clinical psychologist. Real client.', facts: null },
    es: { tagline: 'Plataforma en producción y sistema de diseño para una psicóloga clínica. Cliente real.', facts: null },
  },
]

/**
 * Galería del laboratorio: public/media/lab/01.webp … 09.webp (o .jpg / .mp4).
 * `caption` en null = aún sin foto; el placeholder muestra `hint`.
 */
export const LAB = [
  { id: '01', hint: { en: 'Breadboard prototype', es: 'Prototipo en protoboard' }, caption: null }, // ⚠ PENDIENTE
  { id: '02', hint: { en: 'Soldering & assembly', es: 'Soldadura y ensamble' }, caption: null }, // ⚠ PENDIENTE
  { id: '03', hint: { en: 'Custom PCB', es: 'PCB a la medida' }, caption: null }, // ⚠ PENDIENTE
  { id: '04', hint: { en: 'Bench instruments', es: 'Instrumentos de banco' }, caption: null }, // ⚠ PENDIENTE
  { id: '05', hint: { en: 'Signal measurement', es: 'Medición de señales' }, caption: null }, // ⚠ PENDIENTE
  { id: '06', hint: { en: 'Firmware debugging', es: 'Depuración de firmware' }, caption: null }, // ⚠ PENDIENTE
  { id: '07', hint: { en: 'Assembled project', es: 'Proyecto ensamblado' }, caption: null }, // ⚠ PENDIENTE
  { id: '08', hint: { en: 'Board detail', es: 'Detalle de placa' }, caption: null }, // ⚠ PENDIENTE
  { id: '09', hint: { en: 'Lab bench', es: 'Mesa de laboratorio' }, caption: null }, // ⚠ PENDIENTE
]

/**
 * Habilidades como hoja de datos: grupo → filas parámetro / valor.
 * `pending: true` = grupo sin confirmar; se ve como hueco, sin listar nada como hecho.
 */
/**
 * Hoja de datos de habilidades. Cada valor se parte en chips por « · » (EN y ES en el mismo orden).
 * `short` es el nombre de la pestaña, `icon` sale de Icon.jsx y `top` lista, por su texto en inglés,
 * los chips que se ven en la vista general y que van resaltados en el detalle.
 */
export const SKILLS = [
  {
    id: 'pcb',
    icon: 'pcb',
    short: { en: 'PCB', es: 'PCB' },
    top: ['Altium Designer', 'LTspice', '5+ custom PCBs', '3D design & printing'],
    en: 'PCB & Hardware Design',
    es: 'Diseño de PCB y hardware',
    rows: [
      { k: 'EDA', v: 'Altium Designer' },
      { k: { en: 'Simulation', es: 'Simulación' }, v: 'LTspice' },
      { k: { en: 'Boards designed', es: 'Placas diseñadas' }, v: { en: '5+ custom PCBs', es: '5+ PCB a la medida' } },
      { k: { en: 'Mechanical', es: 'Mecánica' }, v: { en: '3D design & printing', es: 'Diseño e impresión 3D' } },
    ],
  },
  {
    id: 'embedded',
    icon: 'chip',
    short: { en: 'Embedded', es: 'Embebidos' },
    top: ['PIC (MPLAB)', 'Arduino Uno / Mega 2560', 'Raspberry Pi (ARM)', 'C', 'I²C', 'MQTT (QoS, LWT)'],
    en: 'Embedded Systems',
    es: 'Sistemas embebidos',
    rows: [
      { k: 'MCUs', v: 'PIC (MPLAB) · Arduino Uno / Mega 2560' },
      { k: { en: 'Embedded Linux', es: 'Linux embebido' }, v: 'Raspberry Pi (ARM) · Python · GPIO' },
      { k: { en: 'Buses', es: 'Buses' }, v: 'SPI · UART · I²C · 1-Wire' },
      { k: 'Firmware', v: { en: 'C · C++ · MicroPython · interrupts · timing', es: 'C · C++ · MicroPython · interrupciones · temporización' } },
      { k: 'FSM', v: { en: 'UART command parser · tune sequencer', es: 'Parser de comandos UART · secuenciador de melodía' } },
      { k: { en: 'Sensors', es: 'Sensores' }, v: { en: 'IR · ADXL345 accelerometer · analog via ADC · external 12-bit ADC', es: 'IR · acelerómetro ADXL345 · analógicos por ADC · ADC externo de 12 bits' } },
      { k: { en: 'Displays', es: 'Pantallas' }, v: { en: 'SSD1306 OLED · 20×4 I²C LCD · MAX7219 LED matrices', es: 'OLED SSD1306 · LCD I²C 20×4 · matrices LED MAX7219' } },
      { k: { en: 'Motor control', es: 'Control de motores' }, v: { en: 'DC · PWM + H-bridge · servo pulses', es: 'DC · PWM + puente H · pulsos de servo' } },
      { k: 'IoT', v: 'MQTT (QoS, LWT) · Firebase' },
    ],
  },
  {
    id: 'digital',
    icon: 'gate',
    short: { en: 'Digital', es: 'Digital' },
    top: ['VHDL', 'Verilog', 'Intel Cyclone IV E (DE2-115)', 'Intel Quartus'],
    en: 'Digital Design',
    es: 'Diseño digital',
    rows: [
      { k: 'HDL', v: 'VHDL · Verilog' },
      { k: 'FPGA', v: 'Intel Cyclone IV E (DE2-115)' },
      { k: { en: 'Synthesis', es: 'Síntesis' }, v: 'Intel Quartus' },
      { k: { en: 'Simulation', es: 'Simulación' }, v: 'ModelSim · testbenches' },
      { k: { en: 'Techniques', es: 'Técnicas' }, v: { en: 'Counters · clock-enable dividers · VGA timing', es: 'Contadores · divisores por habilitación · temporización VGA' } },
    ],
  },
  {
    id: 'signals',
    icon: 'wave',
    short: { en: 'Signals', es: 'Señales' },
    top: ['MATLAB', 'FIR / IIR design', 'Analog filter design', '12-bit ADC / DAC over SPI'],
    en: 'Signals & Analysis',
    es: 'Señales y análisis',
    rows: [
      { k: { en: 'Tools', es: 'Herramientas' }, v: 'MATLAB' },
      { k: { en: 'Digital filters', es: 'Filtros digitales' }, v: { en: 'FIR / IIR design · FIR on MCU', es: 'Diseño FIR / IIR · FIR en MCU' } }, // ⚠ VERIFICAR — ¿diseñó IIR?
      { k: { en: 'Analog filters', es: 'Filtros analógicos' }, v: { en: 'Analog filter design · anti-aliasing filters', es: 'Diseño de filtros analógicos · filtros anti-aliasing' } },
      { k: { en: 'Detection', es: 'Detección' }, v: { en: 'Correlation against recorded templates', es: 'Correlación con plantillas grabadas' } },
      { k: { en: 'Conversion', es: 'Conversión' }, v: { en: '12-bit ADC / DAC over SPI', es: 'ADC / DAC de 12 bits por SPI' } },
    ],
  },
  {
    id: 'lab',
    icon: 'scope',
    short: { en: 'Lab', es: 'Laboratorio' },
    top: ['Oscilloscope', 'Function generator', 'Soldering'],
    en: 'Lab & Instrumentation',
    es: 'Laboratorio e instrumentación',
    rows: [
      { k: { en: 'Measurement', es: 'Medición' }, v: { en: 'Oscilloscope · digital multimeter', es: 'Osciloscopio · multímetro digital' } },
      { k: { en: 'Sources', es: 'Fuentes' }, v: { en: 'Bench power supply · function generator', es: 'Fuente de banco · generador de funciones' } },
      { k: { en: 'Assembly', es: 'Ensamble' }, v: { en: 'Soldering', es: 'Soldadura' } }, // ⚠ PENDIENTE — ¿THT, SMD o ambas?
    ],
  },
  {
    id: 'software',
    icon: 'code',
    short: { en: 'Software', es: 'Software' },
    top: ['Python', 'C++', 'React', 'Next.js', 'Firebase'],
    en: 'Software',
    es: 'Software',
    rows: [
      { k: { en: 'Languages', es: 'Lenguajes' }, v: 'Python · C · C++ · JavaScript · TypeScript' },
      { k: 'Web', v: 'React · Next.js · PWA' },
      { k: { en: 'Backend', es: 'Backend' }, v: 'Firebase · Supabase · PostgreSQL' },
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    short: { en: 'Tools', es: 'Herramientas' },
    top: ['Linux', 'Git', 'MPLAB X', 'Vercel'],
    en: 'Tools',
    es: 'Herramientas',
    rows: [
      { k: 'OS', v: 'Linux · Windows' },
      { k: { en: 'Version control', es: 'Control de versiones' }, v: 'Git · GitHub' },
      { k: 'IDE', v: 'MPLAB X · Arduino IDE' },
      { k: 'Deploy', v: 'Vercel · Firebase Hosting' },
    ],
  },
  {
    id: 'ai',
    icon: 'sparkle',
    short: { en: 'AI', es: 'IA' },
    top: ['Claude Code', 'Codex', 'Higgsfield'],
    en: 'AI',
    es: 'IA',
    rows: [
      { k: { en: 'Coding agents', es: 'Agentes de código' }, v: 'Claude Code · Codex' },
      { k: { en: 'Generative media', es: 'Medios generativos' }, v: 'Higgsfield' },
    ],
  },
]

/** Devuelve el texto en el idioma activo, sea string plano o { en, es }. */
export const tx = (value, lang) =>
  value && typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.en : value

/** Cantidad real de proyectos de hardware (sin contar la ranura vacía). */
export const HARDWARE_COUNT = HARDWARE.filter((p) => !p.soon).length
