/*
  Contenido del portafolio.
  Para actualizar textos, proyectos o enlaces, edita solo este archivo.
  - repo: enlace al repositorio del proyecto (déjalo vacío "" si no es público).
  - demo: enlace a una demo en línea (opcional).
*/
window.PORTFOLIO = {
  name: "Elvin Saúl Sánchez Bórquez",
  shortName: "Elvin Sánchez",
  age: 21,
  role: "Estudiante de Ingeniería en Ciberseguridad y Redes Inteligentes",
  location: "Chihuahua, México",
  availability: "Disponible para trabajar en todo el estado de Chihuahua",
  email: "sanchezelvin693@gmail.com",
  githubUser: "ElvinSanchezB",
  github: "https://github.com/ElvinSanchezB",

  // Foto de perfil y CV en PDF: coloca los archivos en la carpeta assets/ y escribe aquí su nombre.
  // Ejemplo: photo: "assets/foto.jpg", cvPdf: "assets/CV_Elvin_Sanchez.pdf". Déjalos vacíos para ocultarlos.
  photo: "",
  cvPdf: "assets/CV_Elvin_Sanchez.pdf",

  summary:
    "Estudiante destacado de Ingeniería en Ciberseguridad y Redes Inteligentes en la Universidad Tecnológica de Parral, " +
    "titulado como TSU en Tecnologías de la Información (Infraestructura de Redes Digitales) y como Técnico en Ofimática. " +
    "Destaco por mi capacidad para dominar nuevas tecnologías con rapidez y por un desempeño laboral sobresaliente. " +
    "Con perfil emprendedor, he impulsado proyectos personales y en equipo de inteligencia artificial, IoT y desarrollo web y móvil.",

  roles: [
    "Desarrollo web",
    "Aplicaciones móviles",
    "Inteligencia artificial",
    "Internet de las cosas",
    "Ciberseguridad",
  ],

  // Categorías del catálogo de tecnologías (el orden define los filtros).
  techCategories: [
    { id: "web", name: "Desarrollo web" },
    { id: "lang", name: "Lenguajes y backend" },
    { id: "mobile", name: "Móvil" },
    { id: "data", name: "Bases de datos" },
    { id: "ia", name: "IA e IoT" },
    { id: "net", name: "Redes" },
  ],

  // abbr: texto del ícono · color: color del ícono · ink: color del texto del ícono
  // projects: ids de proyectos donde se aplicó (opcional)
  technologies: [
    { name: "HTML", abbr: "HTML", color: "#e34f26", ink: "#fff", cat: "web", desc: "Estructura semántica y accesible de sitios y aplicaciones web.", projects: ["pizarra"] },
    { name: "CSS", abbr: "CSS", color: "#1572b6", ink: "#fff", cat: "web", desc: "Estilos, diseño responsivo y animaciones para cualquier pantalla.", projects: ["pizarra"] },
    { name: "JavaScript", abbr: "JS", color: "#f7df1e", ink: "#1a1a1a", cat: "web", desc: "Interactividad, lógica en el navegador y consumo de APIs.", projects: ["pizarra"] },
    { name: "React", abbr: "Re", color: "#61dafb", ink: "#0b1016", cat: "web", desc: "Interfaces construidas con componentes reutilizables." },
    { name: "Angular", abbr: "Ng", color: "#dd0031", ink: "#fff", cat: "web", desc: "Aplicaciones web de una sola página basadas en componentes." },
    { name: "Python", abbr: "Py", color: "#3776ab", ink: "#ffd43b", cat: "lang", desc: "Inteligencia artificial, scripts y automatización." },
    { name: "PHP", abbr: "PHP", color: "#777bb4", ink: "#fff", cat: "lang", desc: "Desarrollo del lado del servidor y sitios dinámicos." },
    { name: "APIs", abbr: "API", color: "#0ea5a4", ink: "#fff", cat: "lang", desc: "Consumo e integración de servicios y APIs de terceros." },
    { name: "Kotlin", abbr: "Kt", color: "#7f52ff", ink: "#fff", cat: "mobile", desc: "Desarrollo de aplicaciones móviles para Android." },
    { name: "MySQL", abbr: "My", color: "#00758f", ink: "#fff", cat: "data", desc: "Bases de datos relacionales y consultas SQL." },
    { name: "PostgreSQL", abbr: "Pg", color: "#336791", ink: "#fff", cat: "data", desc: "Bases de datos relacionales robustas y escalables." },
    { name: "Firebase", abbr: "Fb", color: "#ffca28", ink: "#1a1a1a", cat: "data", desc: "Bases de datos en tiempo real y servicios en la nube." },
    { name: "Inteligencia artificial", abbr: "IA", color: "#10b981", ink: "#fff", cat: "ia", desc: "Modelos para interpretar imágenes satelitales y apoyar decisiones automáticas.", projects: ["geolatido", "vinomonitor"] },
    { name: "Internet de las cosas", abbr: "IoT", color: "#f97316", ink: "#fff", cat: "ia", desc: "Sistemas con sensores, automatización y control de dispositivos.", projects: ["vinomonitor", "casaiot"] },
    { name: "Wireshark", abbr: "Ws", color: "#1679a7", ink: "#fff", cat: "net", desc: "Captura y análisis de tráfico para monitorear redes." },
    { name: "Configuración de redes", abbr: "Net", color: "#475569", ink: "#fff", cat: "net", desc: "Diseño, configuración y monitoreo de redes de datos." },
  ],

  softSkills: ["Liderazgo", "Trabajo en equipo", "Comunicación clara y efectiva", "Aprendizaje autodidacta"],
  languages: ["Español (nativo)", "Inglés (intermedio)"],

  projects: [
    {
      id: "geolatido",
      featured: true,
      name: "GeoLatido",
      tags: ["ia"],
      badge: "NASA Space Apps Challenge 2026",
      tagline: "IA para interpretar imágenes satelitales de radar (SAR).",
      description:
        "Proyecto creado en equipo durante el hackatón de 48 horas NASA Space Apps Challenge 2026. " +
        "Desarrollé un modelo de inteligencia artificial capaz de interpretar imágenes satelitales de radar de apertura sintética (SAR). " +
        "GeoLatido fue reconocido entre los proyectos más destacados del evento.",
      role: "Desarrollador de Inteligencia Artificial",
      highlights: ["Hackatón de 48 horas", "Imágenes de radar SAR", "Entre los proyectos más destacados"],
      repo: "",
      demo: "",
    },
    {
      id: "vinomonitor",
      name: "Vino Monitor",
      tags: ["iot", "ia", "web"],
      badge: "Agricultura inteligente",
      tagline: "Monitoreo inteligente de viñedos con sensores.",
      description:
        "Plataforma que monitorea la salud y el estado de los viñedos mediante sensores y automatiza procesos como el riego " +
        "en función del clima y otros factores. Participé en el desarrollo del Front-End y del componente de inteligencia artificial.",
      role: "Front-End e Inteligencia Artificial",
      highlights: ["Sensores IoT", "Riego automatizado", "Decisiones basadas en el clima"],
      repo: "",
      demo: "",
    },
    {
      id: "casaiot",
      name: "CasaIoT",
      tags: ["iot", "seguridad"],
      badge: "Domótica",
      tagline: "Casa inteligente controlada por voz autenticada.",
      description:
        "Sistema de casa inteligente que integra sensores y se controla mediante comandos de voz autenticados, " +
        "de modo que solo usuarios autorizados pueden operar los dispositivos.",
      role: "Colaborador en el desarrollo",
      highlights: ["Sensores integrados", "Comandos de voz", "Autenticación de usuarios"],
      repo: "",
      demo: "",
    },
    {
      id: "mealplanner",
      name: "Meal Planner",
      tags: ["movil"],
      badge: "Aplicación móvil",
      tagline: "Menús personalizados según tu presupuesto.",
      description:
        "Aplicación móvil que genera menús a partir del presupuesto que define el usuario, considerando los supermercados de su zona, " +
        "sus alergias y los ingredientes que prefiere evitar.",
      role: "Desarrollador",
      highlights: ["Presupuesto del usuario", "Supermercados cercanos", "Alergias y preferencias"],
      repo: "",
      demo: "",
    },
    {
      id: "pizarra",
      name: "Gráficos para transmisión en vivo",
      tags: ["web"],
      badge: "Liga Estatal de Béisbol",
      tagline: "Pizarra de marcador y gráficos en pantalla.",
      description:
        "Pizarra de marcador y gráficos en pantalla para las transmisiones en vivo de la Liga Estatal de Béisbol " +
        "producidas por la radiodifusora La Poderosa, desarrollados con HTML, CSS y JavaScript.",
      role: "Desarrollador y productor",
      highlights: ["Transmisiones en vivo", "HTML, CSS y JavaScript", "Temporadas 2025 y 2026"],
      repo: "",
      demo: "",
    },
  ],

  experience: [
    {
      title: "Desarrollador de Inteligencia Artificial",
      org: "NASA Space Apps Challenge 2026 · Proyecto GeoLatido",
      date: "Noviembre 2026",
      points: [
        "Desarrollé un modelo de IA capaz de interpretar imágenes satelitales de radar de apertura sintética (SAR).",
        "Contribuí, junto a mi equipo, a la creación de GeoLatido, reconocido entre los proyectos más destacados del evento.",
      ],
    },
    {
      title: "Productor y Camarógrafo",
      org: "Radiodifusora La Poderosa · Liga Estatal de Béisbol",
      date: "2025 – 2026",
      points: [
        "Participé en la producción de las transmisiones en vivo de los partidos de la liga.",
        "Desarrollé la pizarra de marcador y los gráficos en pantalla con HTML, CSS y JavaScript.",
        "Operé la cámara principal y la cámara a nivel de terreno durante los encuentros.",
      ],
    },
  ],

  education: [
    {
      title: "Ingeniería en Ciberseguridad y Redes Inteligentes",
      org: "Universidad Tecnológica de Parral",
      date: "2025 – Presente",
      points: ["En curso."],
    },
    {
      title: "TSU en Tecnologías de la Información, Área Infraestructura de Redes Digitales",
      org: "Universidad Tecnológica de Parral",
      date: "2023 – 2025",
      points: ["Titulado."],
    },
    {
      title: "Técnico en Ofimática",
      org: "CBETis No. 228",
      date: "2020 – 2023",
      points: ["Titulado."],
    },
  ],
};
