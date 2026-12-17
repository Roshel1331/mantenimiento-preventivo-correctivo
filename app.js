// ==================== ENLACES DE IMÁGENES ====================
const FONDO_INICIO_URL = "https://i.postimg.cc/250Y9VGb/f0123d80-4fc3-4256-b253-e2dcd39a8e2e.webp";
const ESCUDO_URL = "https://i.postimg.cc/zDbLWrD0/ce90933d-fed4-4d3f-8966-3ae01fb96d30.webp";
const FONDO_SELECTOR_URL = "";

const IMAGENES_EJEMPLO = {
  prev_general: "https://i.postimg.cc/BnNMX4vT/Gemini-Generated-Image-y0cvz2y0cvz2y0cv.jpg",
  prev_herramientas: "https://i.postimg.cc/KvBWc6LQ/Gemini-Generated-Image-uv4cw3uv4cw3uv4c.jpg",
  prev_errores: "https://i.postimg.cc/BnZCWkCY/Gemini-Generated-Image-tjagk2tjagk2tjag.jpg",
  corr_general: "https://i.postimg.cc/Pq29s1ZN/Gemini-Generated-Image-pntpvfpntpvfpntp.jpg",
  corr_herramientas: "https://i.postimg.cc/qMHTGXGR/Gemini-Generated-Image-b1rybgb1rybgb1ry.jpg",
  corr_errores: "https://i.postimg.cc/XYNt22G2/Gemini-Generated-Image-o5709ao5709ao570.jpg"
};

function configurarEstilosVisuales() {
  const secInicio = document.getElementById("sec-inicio");
  if (secInicio && FONDO_INICIO_URL) {
    secInicio.style.backgroundImage = `url('${FONDO_INICIO_URL}')`;
  }

  const escudoGuia = document.getElementById("escudo-guia");
  if (escudoGuia && ESCUDO_URL) {
    escudoGuia.src = ESCUDO_URL;
  }

  const escudoActividades = document.getElementById("escudo-actividades");
  if (escudoActividades && ESCUDO_URL) {
    escudoActividades.src = ESCUDO_URL;
  }

  const selectorPantalla = document.getElementById("vista-selector-minijuego");
  if (selectorPantalla && FONDO_SELECTOR_URL && FONDO_SELECTOR_URL.trim() !== "") {
    selectorPantalla.style.backgroundImage = `url('${FONDO_SELECTOR_URL.trim()}')`;
  }
}

function cargarImagenesEjemplo() {
  document.querySelectorAll(".img-slot[data-img-slot]").forEach((slot) => {
    const key = slot.dataset.imgSlot;
    const url = IMAGENES_EJEMPLO[key];
    const img = slot.querySelector("img");

    if (url && url.trim() !== "") {
      img.src = url.trim();
      img.classList.remove("hidden");
    }
  });
}

// ==================== RESPUESTAS SUBRAYABLES EN LA GUÍA ====================
const RESPUESTAS_GUIA = [
  {
    subrayableId: "prev-concepto",
    guideTab: "preventivo",
    keywords: ["preventivo", "que es", "concepto", "definicion", "antes", "programado", "calendario", "vida util"],
    etiqueta: "Concepto de Mantenimiento Preventivo"
  },
  {
    subrayableId: "prev-herr-limpieza",
    guideTab: "preventivo",
    keywords: ["limpiar", "limpieza", "sopladora", "aire", "brocha", "alcohol", "isopropilico", "placas", "contactos", "preventivo"],
    etiqueta: "Limpieza en Mantenimiento Preventivo"
  },
  {
    subrayableId: "prev-herr-ajuste",
    guideTab: "preventivo",
    keywords: ["lubricar", "lubricacion", "grasa", "aceite", "llaves", "destornilladores", "ajustar", "preventivo"],
    etiqueta: "Ajuste y lubricación en Preventivo"
  },
  {
    subrayableId: "prev-herr-medicion",
    guideTab: "preventivo",
    keywords: ["herramientas", "multimetro", "termometro", "infrarrojo", "medir", "temperatura", "voltaje", "preventivo"],
    etiqueta: "Herramientas de medición y control en Preventivo"
  },
  {
    subrayableId: "prev-err-encendido",
    guideTab: "preventivo",
    keywords: ["encendido", "energizado", "corriente", "descarga", "atrapamiento", "error", "errores", "evitar", "preventivo"],
    etiqueta: "Riesgo de intervenir con el equipo encendido"
  },
  {
    subrayableId: "prev-err-grasa",
    guideTab: "preventivo",
    keywords: ["exceso", "grasa", "rodamientos", "pasta", "temperatura", "preventivo"],
    etiqueta: "Error por exceso de grasa en rodamientos"
  },
  {
    subrayableId: "prev-seguridad-respaldo",
    guideTab: "preventivo",
    keywords: ["seguridad", "respaldo", "respalda", "archivos", "estatica", "fuente de poder", "corriente", "preventivo"],
    etiqueta: "Seguridad y respaldo antes de intervenir (Preventivo)"
  },
  {
    subrayableId: "prev-herramientas-basicas",
    guideTab: "preventivo",
    keywords: ["herramientas basicas", "pasta termica", "aire comprimido", "microfibra", "hisopos", "destornilladores", "preventivo"],
    etiqueta: "Herramientas básicas recomendadas (Preventivo)"
  },
  {
    subrayableId: "prev-paso-1",
    guideTab: "preventivo",
    keywords: ["respaldar informacion", "estado inicial", "paso 1", "temperaturas", "ruidos", "preventivo"],
    etiqueta: "Paso 1 Preventivo: Respaldar información y registrar estado inicial"
  },
  {
    subrayableId: "prev-paso-2",
    guideTab: "preventivo",
    keywords: ["abrir el chasis", "polvo", "filtros", "aspas", "disipadores", "paso 2", "preventivo"],
    etiqueta: "Paso 2 Preventivo: Abrir el chasis y retirar polvo acumulado"
  },
  {
    subrayableId: "prev-paso-3",
    guideTab: "preventivo",
    keywords: ["conexiones", "renovar pasta termica", "procesador", "disipador", "paso 3", "preventivo"],
    etiqueta: "Paso 3 Preventivo: Revisar conexiones y renovar pasta térmica"
  },
  {
    subrayableId: "prev-paso-4",
    guideTab: "preventivo",
    keywords: ["carcasas", "puertos", "perifericos", "pantalla", "teclado", "paso 4", "preventivo"],
    etiqueta: "Paso 4 Preventivo: Limpiar carcasas, puertos y periféricos"
  },
  {
    subrayableId: "prev-paso-5",
    guideTab: "preventivo",
    keywords: ["optimizar el software", "archivos temporales", "controladores", "actualizaciones", "pruebas finales", "paso 5", "preventivo"],
    etiqueta: "Paso 5 Preventivo: Optimizar el software y ejecutar pruebas finales"
  },
  {
    subrayableId: "prev-ven-paradas",
    guideTab: "preventivo",
    keywords: ["ventaja", "ventajas", "beneficio", "paradas", "inesperadas", "imprevistas", "preventivo"],
    etiqueta: "Ventaja: Menos paradas inesperadas"
  },
  {
    subrayableId: "prev-des-pausas",
    guideTab: "preventivo",
    keywords: ["desventaja", "desventajas", "limitacion", "pausas", "programadas", "recursos", "preventivo"],
    etiqueta: "Desventaja: Pausas programadas y recursos"
  },
  {
    subrayableId: "corr-concepto",
    guideTab: "correctivo",
    keywords: ["correctivo", "que es", "concepto", "definicion", "despues", "falla", "averia", "detiene", "causa raiz"],
    etiqueta: "Concepto de Mantenimiento Correctivo"
  },
  {
    subrayableId: "corr-herr-diagnostico",
    guideTab: "correctivo",
    keywords: ["herramientas", "correctivo", "diagnostico", "pinza", "amperimetrica", "tension", "multimetro"],
    etiqueta: "Herramientas de diagnóstico en Correctivo"
  },
  {
    subrayableId: "corr-herr-desarme",
    guideTab: "correctivo",
    keywords: ["extractor", "poleas", "rodamientos", "desarmar", "desmontar", "alicates", "correctivo"],
    etiqueta: "Herramientas de desarme y extracción"
  },
  {
    subrayableId: "corr-herr-reparacion",
    guideTab: "correctivo",
    keywords: ["cautin", "estano", "soldar", "cinta", "aislante", "repuesto", "reparar", "correctivo"],
    etiqueta: "Herramientas de reparación y conexión"
  },
  {
    subrayableId: "corr-herr-piezas",
    guideTab: "correctivo",
    keywords: ["piezas", "tornillos", "bandejas", "recipientes", "correctivo"],
    etiqueta: "Control de piezas en Correctivo"
  },
  {
    subrayableId: "corr-err-puentear",
    guideTab: "correctivo",
    keywords: ["puentear", "fusible", "fusibles", "breaker", "alambre", "incendio", "error", "errores", "correctivo"],
    etiqueta: "Error crítico: No puentear fusibles ni protecciones"
  },
  {
    subrayableId: "corr-err-golpear",
    guideTab: "correctivo",
    keywords: ["golpear", "martillo", "fuerza", "extractor", "ejes", "correctivo"],
    etiqueta: "Error crítico: No golpear piezas sin extractor"
  },
  {
    subrayableId: "corr-err-azar",
    guideTab: "correctivo",
    keywords: ["azar", "adivinar", "diagnosticar", "causa", "correctivo"],
    etiqueta: "Error crítico: No cambiar piezas al azar sin diagnosticar"
  },
  {
    subrayableId: "corr-seguridad-respaldo",
    guideTab: "correctivo",
    keywords: ["seguridad y respaldo", "respalda", "estatica", "fuente de poder", "correctivo"],
    etiqueta: "Seguridad y respaldo antes de intervenir (Correctivo)"
  },
  {
    subrayableId: "corr-herramientas-recursos",
    guideTab: "correctivo",
    keywords: ["usb booteable", "sintomas", "pitidos", "luces", "pinzas aisladas", "recursos utiles", "correctivo"],
    etiqueta: "Herramientas y recursos útiles (Correctivo)"
  },
  {
    subrayableId: "corr-paso-1",
    guideTab: "correctivo",
    keywords: ["sintoma", "aislar hardware", "software", "modo seguro", "paso 1", "correctivo"],
    etiqueta: "Paso 1 Correctivo: Levantar síntoma y aislar hardware vs. software"
  },
  {
    subrayableId: "corr-paso-2",
    guideTab: "correctivo",
    keywords: ["menos invasiva", "controladores", "encajar", "memoria", "paso 2", "correctivo"],
    etiqueta: "Paso 2 Correctivo: Aplicar corrección menos invasiva"
  },
  {
    subrayableId: "corr-paso-3",
    guideTab: "correctivo",
    keywords: ["sustituir", "componente defectuoso", "repuesto", "almacenamiento", "paso 3", "correctivo"],
    etiqueta: "Paso 3 Correctivo: Diagnosticar y sustituir componente defectuoso"
  },
  {
    subrayableId: "corr-paso-4",
    guideTab: "correctivo",
    keywords: ["pruebas de estres", "estabilidad", "pantallazos", "visor de eventos", "paso 4", "correctivo"],
    etiqueta: "Paso 4 Correctivo: Ejecutar pruebas de estrés y validar estabilidad"
  },
  {
    subrayableId: "corr-paso-5",
    guideTab: "correctivo",
    keywords: ["documentar", "causa raiz", "solucion aplicada", "registro", "paso 5", "correctivo"],
    etiqueta: "Paso 5 Correctivo: Documentar causa raíz y solución aplicada"
  },
  {
    subrayableId: "corr-ven-revisiones",
    guideTab: "correctivo",
    keywords: ["ventaja", "ventajas", "beneficio", "revisiones", "vida util", "correctivo"],
    etiqueta: "Ventaja del Mantenimiento Correctivo"
  },
  {
    subrayableId: "corr-des-paradas",
    guideTab: "correctivo",
    keywords: ["desventaja", "desventajas", "limitacion", "imprevistas", "urgencia", "presion", "costosas", "correctivo"],
    etiqueta: "Desventaja del Mantenimiento Correctivo"
  }
];

const FRASES_MOTIVADORAS = [
  "¡Excelente recorrido! Demostraste seguridad y criterio técnico.",
  "¡Muy bien hecho! Tu lógica preventiva o correctiva va por buen camino.",
  "¡Gran decisión! Cada buena elección fortalece tu dominio técnico.",
  "¡Qué buen avance! Estás aplicando lo aprendido con mucha precisión.",
  "¡Excelente! Llegaste a la ruta correcta como un verdadero técnico."
];

// ==================== BANCO DE ACTIVIDADES ====================
const ACTIVIDADES_DATA = {
  preventivo: {
    ordenarDesc: "Acomoda estos 5 pasos de arriba hacia abajo según el orden lógico que leíste en la guía de mantenimiento preventivo:",
    ordenCorrecto: [
      "Guardar una copia de los archivos importantes y anotar cómo trabaja el equipo antes de abrirlo.",
      "Destapar el gabinete y expulsar la suciedad acumulada de ventiladores, rejillas y disipadores.",
      "Comprobar que el cableado interno esté firme y cambiar la pasta térmica si ya está reseca.",
      "Asear la parte externa del gabinete, el teclado, los conectores y la pantalla con microfibra.",
      "Encender el equipo, depurar programas o archivos innecesarios, actualizar y revisar temperaturas."
    ],
    casos: [
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Polvo acumulado y olor tibio antes del turno",
        escenario: "Antes de arrancar la jornada notas polvo en las rejillas de ventilación y un leve calor en la carcasa. ¿Cómo actúas?",
        opciones: [
          "Apago el equipo, corto energía con bloqueo LOTO y limpio rejillas y ventiladores con aire y brocha.",
          "Subo la velocidad del equipo para que se enfríe más rápido.",
          "Rocío agua directa sobre el tablero para bajar la temperatura."
        ],
        correcta: 0,
        explicacion: "Primero se detiene y bloquea con seguridad, luego se retira el polvo que impide disipar el calor."
      },
      {
        tipo: "¿Con qué herramientas harías...?",
        pregunta: "Limpieza de placas y contactos electrónicos",
        escenario: "Durante una revisión preventiva necesitas limpiar contactos y zonas sensibles sin dañar los componentes.",
        opciones: [
          "Cepillo de acero y agua de la llave.",
          "Brocha antiestática de cerdas suaves y alcohol isopropílico.",
          "Martillo y grasa espesa para rodamientos."
        ],
        correcta: 1,
        explicacion: "La brocha antiestática y el alcohol isopropílico limpian sin generar estática ni corrosión."
      },
      {
        tipo: "¿Qué cosas se deben tener en cuenta cuando...?",
        pregunta: "Aplicar grasa en rodamientos preventivos",
        escenario: "Vas a lubricar un rodamiento siguiendo el plan de mantenimiento preventivo. ¿Qué debes cuidar?",
        opciones: [
          "Aplicar exceso de grasa para que cubra todo el exterior.",
          "Respetar la cantidad y el punto indicado por el fabricante para no atrapar polvo ni elevar la temperatura.",
          "No limpiar el polvo previo para que la grasa lo absorba."
        ],
        correcta: 1,
        explicacion: "El exceso de grasa retiene polvo abrasivo y aumenta la temperatura de trabajo."
      },
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Vibración o chirrido leve en marcha",
        escenario: "Al inspeccionar el equipo funcionando escuchas una vibración o chirrido inusual que antes no estaba.",
        opciones: [
          "Ignorarlo mientras el equipo siga encendiendo.",
          "Registrar la anomalía, detener de forma segura y revisar ajuste, alineación o desgaste.",
          "Quitar las guardas de protección para observar mientras gira."
        ],
        correcta: 1,
        explicacion: "Detectar señales leves a tiempo evita averías mayores y paradas imprevistas."
      },
      {
        tipo: "¿Con qué herramientas harías...?",
        pregunta: "Detección rápida de puntos calientes",
        escenario: "Quieres comprobar si algún punto del equipo presenta calentamiento anormal sin tocar piezas calientes.",
        opciones: [
          "Termómetro infrarrojo.",
          "Cautín y estaño.",
          "Extractor de poleas."
        ],
        correcta: 0,
        explicacion: "El termómetro infrarrojo permite medir temperatura a distancia de forma segura."
      },
      {
        tipo: "¿Qué cosas se deben tener en cuenta cuando...?",
        pregunta: "Cierre de rutina antes de energizar",
        escenario: "Terminaste la limpieza y lubricación preventiva y estás por devolver el equipo a operación.",
        opciones: [
          "Dejar llaves o trapos dentro para recordar dónde estaban.",
          "Retirar herramientas, confirmar que el bloqueo esté liberado y verificar parámetros normales.",
          "Saltarse la prueba de arranque."
        ],
        correcta: 1,
        explicacion: "El área debe estar libre de herramientas y el bloqueo retirado antes de energizar."
      },
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Cable con aislamiento desgastado",
        escenario: "En una revisión preventiva descubres un cable con el aislamiento gastado cerca de una zona de paso.",
        opciones: [
          "Dejarlo así si todavía transmite energía.",
          "Mantener bloqueada la energía y gestionar su reemplazo o corrección segura.",
          "Cubrirlo solo con grasa lubricante."
        ],
        correcta: 1,
        explicacion: "Un cable dañado es un riesgo eléctrico y debe corregirse antes de operar con normalidad."
      },
      {
        tipo: "¿Con qué herramientas harías...?",
        pregunta: "Comprobación de voltaje y continuidad",
        escenario: "Necesitas verificar voltaje y continuidad en bornes o conexiones durante el mantenimiento preventivo.",
        opciones: [
          "Multímetro digital.",
          "Aceitera manual.",
          "Pinza de extracción."
        ],
        correcta: 0,
        explicacion: "El multímetro digital es el instrumento indicado para comprobar voltaje y continuidad."
      },
      {
        tipo: "¿Qué cosas se deben tener en cuenta cuando...?",
        pregunta: "Planificación del mantenimiento preventivo",
        escenario: "Estás organizando el cronograma de mantenimiento preventivo del área técnica.",
        opciones: [
          "Programarlo según calendario o horas de uso antes de que ocurra la falla.",
          "Esperar a que el equipo se detenga por completo.",
          "Usar cualquier solvente doméstico disponible."
        ],
        correcta: 0,
        explicacion: "El mantenimiento preventivo se programa antes de la falla para mantener la continuidad."
      },
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Intento de limpieza con equipo encendido",
        escenario: "Un compañero comienza a limpiar el interior de un equipo mientras sigue conectado y encendido.",
        opciones: [
          "Detener la maniobra, recordar el corte de energía y aplicar bloqueo LOTO.",
          "Ayudarle a pasar el trapo más rápido.",
          "Retirar las protecciones laterales."
        ],
        correcta: 0,
        explicacion: "Intervenir con energía activa expone a atrapamientos y descargas eléctricas."
      }
    ]
  },
  correctivo: {
    ordenarDesc: "Acomoda estos 5 pasos de arriba hacia abajo según el orden lógico que leíste en la guía de mantenimiento correctivo:",
    ordenCorrecto: [
      "Observar qué ocurre exactamente y probar desde modo seguro o un USB para saber si el daño es físico o de programas.",
      "Intentar primero una solución sencilla como deshacer cambios recientes, reinstalar drivers o reacomodar cables y memorias.",
      "Probar por separado la pieza sospechosa y cambiar únicamente el componente que se confirme dañado.",
      "Exigir al equipo con trabajo continuo para confirmar que no se reinicie, se congele ni se recaliente.",
      "Anotar qué falló, cuál fue el origen del problema, qué se reparó y dejar recomendaciones para evitar que vuelva a pasar."
    ],
    casos: [
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Fusible quemado sin repuesto inmediato",
        escenario: "Se quema un fusible de protección y no tienes el repuesto del valor exacto en ese momento. ¿Qué haces?",
        opciones: [
          "Hacer un puente con un alambre grueso para que arranque de inmediato.",
          "No puentear la protección; aislar y gestionar el fusible del valor correcto.",
          "Forzar el cierre del interruptor varias veces."
        ],
        correcta: 1,
        explicacion: "Puentear fusibles anula la protección del circuito y puede provocar incendios o daños graves."
      },
      {
        tipo: "¿Con qué herramientas harías...?",
        pregunta: "Diagnóstico eléctrico ante una avería",
        escenario: "El equipo se detuvo y necesitas medir tensión, continuidad o corriente para ubicar la falla.",
        opciones: [
          "Multímetro digital y pinza amperimétrica.",
          "Brocha antiestática y grasa.",
          "Cinta métrica y trapo seco."
        ],
        correcta: 0,
        explicacion: "El multímetro y la pinza amperimétrica permiten ubicar aperturas, cortos o consumos anómalos."
      },
      {
        tipo: "¿Qué cosas se deben tener en cuenta cuando...?",
        pregunta: "Cambio de un componente dañado",
        escenario: "Vas a sustituir una pieza quemada o rota durante un mantenimiento correctivo. ¿Qué es clave?",
        opciones: [
          "Identificar también la causa raíz para que la pieza nueva no vuelva a fallar.",
          "Cambiar piezas al azar sin revisar síntomas ni mediciones.",
          "Dejar el empalme sin aislar."
        ],
        correcta: 0,
        explicacion: "Si no se corrige la causa raíz, la falla tiende a repetirse sobre el repuesto nuevo."
      },
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Rodamiento o polea ajustada al eje",
        escenario: "Debes retirar un rodamiento o polea que está muy ajustada al eje durante la reparación.",
        opciones: [
          "Golpearlo directamente con un martillo pesado.",
          "Usar un extractor mecánico adecuado para desmontar sin dañar el eje ni la carcasa.",
          "Hacer palanca con un destornillador fino."
        ],
        correcta: 1,
        explicacion: "El extractor aplica fuerza controlada sin fracturar carcasas ni deformar ejes."
      },
      {
        tipo: "¿Con qué herramientas harías...?",
        pregunta: "Unión de conexión suelta en placa o cable",
        escenario: "Encontraste una soldadura o unión suelta y debes restablecer el contacto de forma segura.",
        opciones: [
          "Cautín, estaño y cinta aislante o termocontraíble adecuada.",
          "Extractor de poleas y aceite de motor.",
          "Termómetro infrarrojo y brocha."
        ],
        correcta: 0,
        explicacion: "El cautín y el estaño permiten restablecer la unión y aislarla correctamente."
      },
      {
        tipo: "¿Qué cosas se deben tener en cuenta cuando...?",
        pregunta: "Desmontaje de tapas y tornillería",
        escenario: "Estás desmontando varias piezas y tornillos para acceder a la zona averiada.",
        opciones: [
          "Guardar tornillos y piezas en un recipiente rotulado para no extraviarlos.",
          "Dejarlos sueltos cerca de zonas de paso o partes móviles.",
          "Desechar tornillos que parezcan buenos."
        ],
        correcta: 0,
        explicacion: "Organizar las piezas evita pérdidas y facilita un armado completo y seguro."
      },
      {
        tipo: "¿Qué harías si...?",
        pregunta: "Objeto o herramienta cerca del mecanismo al cerrar",
        escenario: "Antes de cerrar el equipo notas que quedó un tornillo o herramienta cerca del mecanismo.",
        opciones: [
          "Encender el equipo para ver si sale solo.",
          "Retirar cualquier objeto extraño y verificar el armado antes de energizar.",
          "Omitir la prueba final."
        ],
        correcta: 1,
        explicacion: "Un objeto suelto puede trabar mecanismos o provocar un cortocircuito al arrancar."
      },
      {
        tipo: "¿Con qué herramientas harías...?",
        pregunta: "Corte o sujeción precisa de cables",
        escenario: "Necesitas sujetar o cortar conductores con limpieza durante la intervención correctiva.",
        opciones: [
          "Alicates adecuados (de corte, punta o universales).",
          "Grasera manual.",
          "Sopladora de aire."
        ],
        correcta: 0,
        explicacion: "Los alicates ofrecen sujeción firme y corte limpio sin dañar conductores cercanos."
      },
      {
        tipo: "¿Qué cosas se deben tener en cuenta cuando...?",
        pregunta: "Soluciones provisionales tras una falla",
        escenario: "Se aplicó una solución temporal para salir del apuro durante una avería.",
        opciones: [
          "No dejar arreglos improvisados sin reportar ni planificar la solución definitiva.",
          "Tratar la cinta o amarre temporal como reparación permanente.",
          "Ocultar el reporte de la falla."
        ],
        correcta: 0,
        explicacion: "Los arreglos temporales sin seguimiento generan fallas repetidas y riesgos de seguridad."
      },
      {
        tipo: "¿Qué harías si...?",
        pregunta: "La falla reaparece tras cambiar una pieza",
        escenario: "El equipo arranca, pero al poco rato vuelve a presentar el mismo fallo que se intentó corregir.",
        opciones: [
          "Detener con seguridad, repetir el diagnóstico y revisar circuitos o piezas asociadas.",
          "Insistir encendiéndolo repetidas veces.",
          "Anular los dispositivos de seguridad."
        ],
        correcta: 0,
        explicacion: "Si la falla persiste, se requiere revisar el diagnóstico y otros elementos vinculados."
      }
    ]
  }
};

// ==================== NAVEGACIÓN ENTRE PORTADA Y SECCIONES SEPARADAS ====================
const portada = document.getElementById("sec-inicio");
const secGuia = document.getElementById("sec-guia");
const secActividades = document.getElementById("sec-actividades");

const btnIrGuiaPortada = document.getElementById("btn-ir-guia-portada");
const btnIrActividadesPortada = document.getElementById("btn-ir-actividades-portada");
const btnFlechaSalidaGuia = document.getElementById("btn-flecha-salida-guia");
const btnFlechaSalidaActividades = document.getElementById("btn-flecha-salida-actividades");

function mostrarPortada() {
  portada.classList.add("active");
  secGuia.classList.remove("active");
  secActividades.classList.remove("active");
  cerrarRecuadroAsistente();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirSeccionGuia() {
  portada.classList.remove("active");
  secActividades.classList.remove("active");
  secGuia.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirSeccionActividades() {
  portada.classList.remove("active");
  secGuia.classList.remove("active");
  secActividades.classList.add("active");
  cerrarRecuadroAsistente();
  abrirPantallaSelectorMinijuego();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

btnIrGuiaPortada.addEventListener("click", abrirSeccionGuia);
btnIrActividadesPortada.addEventListener("click", abrirSeccionActividades);
btnFlechaSalidaGuia.addEventListener("click", mostrarPortada);
btnFlechaSalidaActividades.addEventListener("click", mostrarPortada);

// ==================== SUBPESTAÑAS DE LA GUÍA ====================
const subtabButtons = document.querySelectorAll(".subtab-btn");
const guidePanels = document.querySelectorAll(".guide-panel");

function irAGuia(tipo) {
  subtabButtons.forEach((b) => b.classList.toggle("active", b.dataset.guide === tipo));
  guidePanels.forEach((p) => p.classList.toggle("active", p.id === `guide-${tipo}`));
}

subtabButtons.forEach((btn) => {
  btn.addEventListener("click", () => irAGuia(btn.dataset.guide));
});

// ==================== ASISTENTE FLOTANTE + SUBRAYADO EN LA GUÍA ====================
const btnAsistenteFlotante = document.getElementById("btn-asistente-flotante");
const asistenteRecuadro = document.getElementById("asistente-recuadro");
const cerrarAsistenteRecuadro = document.getElementById("cerrar-asistente-recuadro");
const asistenteFlotanteForm = document.getElementById("asistente-flotante-form");
const asistenteFlotanteInput = document.getElementById("asistente-flotante-input");
const avisoBusqueda = document.getElementById("aviso-busqueda");
const avisoBusquedaTexto = document.getElementById("aviso-busqueda-texto");
const btnLimpiarSubrayado = document.getElementById("btn-limpiar-subrayado");

function abrirRecuadroAsistente() {
  asistenteRecuadro.classList.remove("hidden");
  asistenteFlotanteInput.focus();
}

function cerrarRecuadroAsistente() {
  asistenteRecuadro.classList.add("hidden");
}

function limpiarSubrayados() {
  document.querySelectorAll(".respuesta-subrayada").forEach((el) => {
    el.classList.remove("respuesta-subrayada");
  });
  avisoBusqueda.classList.add("hidden");
  avisoBusquedaTexto.textContent = "";
}

btnAsistenteFlotante.addEventListener("click", () => {
  if (asistenteRecuadro.classList.contains("hidden")) {
    abrirRecuadroAsistente();
  } else {
    cerrarRecuadroAsistente();
  }
});

cerrarAsistenteRecuadro.addEventListener("click", cerrarRecuadroAsistente);
btnLimpiarSubrayado.addEventListener("click", limpiarSubrayados);

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");
}

asistenteFlotanteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const preguntaTexto = asistenteFlotanteInput.value.trim();
  if (!preguntaTexto) return;

  const consultaNorm = normalizar(preguntaTexto);
  const palabras = consultaNorm.split(/\s+/).filter(Boolean);

  let mejorCoincidencia = null;
  let mayorPuntaje = 0;

  for (const item of RESPUESTAS_GUIA) {
    let puntaje = 0;
    for (const kw of item.keywords) {
      if (consultaNorm.includes(kw)) puntaje += 3;
    }
    for (const pal of palabras) {
      if (item.keywords.includes(pal)) puntaje += 1;
    }
    if (puntaje > mayorPuntaje) {
      mayorPuntaje = puntaje;
      mejorCoincidencia = item;
    }
  }

  cerrarRecuadroAsistente();
  asistenteFlotanteInput.value = "";
  limpiarSubrayados();

  const destino = mejorCoincidencia
    ? document.querySelector(`[data-subrayable="${mejorCoincidencia.subrayableId}"]`)
    : null;

  avisoBusqueda.classList.remove("hidden");

  if (mejorCoincidencia && destino) {
    irAGuia(mejorCoincidencia.guideTab);
    destino.classList.add("respuesta-subrayada");
    avisoBusquedaTexto.textContent = `Pregunta: "${preguntaTexto}" → Respuesta subrayada en la guía (${mejorCoincidencia.etiqueta}).`;
    destino.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    avisoBusquedaTexto.textContent = `Pregunta: "${preguntaTexto}" → No se encontró un subrayado exacto. Prueba con palabras como preventivo, correctivo, herramientas, fusible o grasa.`;
  }
});

// ==================== LÓGICA DE ACTIVIDADES Y PANTALLAS SEPARADAS ====================
let actTemaActual = "preventivo";
let modoJuegoActual = "casos";
let pasosOrdenarActuales = [];
let rondaCasos = [];
let indiceCasoActual = 0;
let aciertosRondaCasos = 0;
let carrilSeleccionado = 1;
let casoRespondido = false;
let temporizadorAvance = null;

const vistaSelectorMinijuego = document.getElementById("vista-selector-minijuego");
const vistaMinijuegoActivo = document.getElementById("vista-minijuego-activo");
const actTabButtons = document.querySelectorAll(".act-tab-btn");
const selectorOpcionBtns = document.querySelectorAll(".selector-opcion-btn");

const btnVolverSelector = document.getElementById("btn-volver-selector");
const btnReiniciarJuego = document.getElementById("btn-reiniciar-juego");
const etiquetaMantenimientoJuego = document.getElementById("etiqueta-mantenimiento-juego");

const panelJuegoOrdenar = document.getElementById("panel-juego-ordenar");
const panelJuegoCasos = document.getElementById("panel-juego-casos");

const tituloOrdenar = document.getElementById("titulo-ordenar");
const descOrdenar = document.getElementById("desc-ordenar");
const listaOrdenar = document.getElementById("lista-ordenar");
const btnVerificarOrden = document.getElementById("btn-verificar-orden");
const btnMezclarOrden = document.getElementById("btn-mezclar-orden");
const feedbackOrden = document.getElementById("feedback-orden");

const casoProgreso = document.getElementById("caso-progreso");
const casoPuntaje = document.getElementById("caso-puntaje");
const casoTipo = document.getElementById("caso-tipo");
const casoPregunta = document.getElementById("caso-pregunta");
const casoEscenario = document.getElementById("caso-escenario");
const carrilesGrid = document.getElementById("carriles-grid");

const pistaCarritoEscena = document.getElementById("pista-carrito-escena");
const carreterasTripleGrid = document.getElementById("carreteras-triple-grid");
const carritoCentralBox = document.getElementById("carrito-central-box");
const carritoUnidad = document.getElementById("carrito-unidad");
const carritoEtiqueta = document.getElementById("carrito-etiqueta");
const btnCarrilIzq = document.getElementById("btn-carril-izq");
const btnCarrilDer = document.getElementById("btn-carril-der");
const btnConfirmarCarrito = document.getElementById("btn-confirmar-carrito");

const arenaVisual = document.getElementById("arena-visual");
const btnDispararLaser = document.getElementById("btn-disparar-laser");
const rayoLaser = document.getElementById("rayo-laser");

const feedbackCaso = document.getElementById("feedback-caso");
const btnSiguienteCaso = document.getElementById("btn-siguiente-caso");
const resumenCasos = document.getElementById("resumen-casos");

function limpiarTemporizadorAvance() {
  if (temporizadorAvance) {
    clearTimeout(temporizadorAvance);
    temporizadorAvance = null;
  }
}

function barajarArray(arr) {
  const copia = [...arr];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function crearPasosMezclados(ordenCorrecto) {
  let mezclados = barajarArray(ordenCorrecto);
  if (JSON.stringify(mezclados) === JSON.stringify(ordenCorrecto)) {
    mezclados = [...ordenCorrecto.slice(1), ordenCorrecto[0]];
  }
  return mezclados;
}

function abrirPantallaSelectorMinijuego() {
  limpiarTemporizadorAvance();
  vistaSelectorMinijuego.classList.remove("hidden");
  vistaMinijuegoActivo.classList.add("hidden");
}

function renderizarOrdenar() {
  const data = ACTIVIDADES_DATA[actTemaActual];
  const nombreTema = actTemaActual === "preventivo" ? "Preventivo" : "Correctivo";
  tituloOrdenar.textContent = `Ordena paso a paso: Mantenimiento ${nombreTema}`;
  descOrdenar.textContent = data.ordenarDesc;
  feedbackOrden.classList.add("hidden");
  feedbackOrden.innerHTML = "";

  listaOrdenar.innerHTML = pasosOrdenarActuales
    .map(
      (texto, idx) => `
      <div class="puzzle-item">
        <span class="puzzle-texto">${texto}</span>
        <div class="puzzle-controles">
          <button type="button" class="btn-mini" data-move="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="btn-mini" data-move="down" data-idx="${idx}" ${
        idx === pasosOrdenarActuales.length - 1 ? "disabled" : ""
      }>↓</button>
        </div>
      </div>
    `
    )
    .join("");
}

listaOrdenar.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-move]");
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  const dir = btn.dataset.move;

  if (dir === "up" && idx > 0) {
    [pasosOrdenarActuales[idx - 1], pasosOrdenarActuales[idx]] = [
      pasosOrdenarActuales[idx],
      pasosOrdenarActuales[idx - 1]
    ];
  } else if (dir === "down" && idx < pasosOrdenarActuales.length - 1) {
    [pasosOrdenarActuales[idx + 1], pasosOrdenarActuales[idx]] = [
      pasosOrdenarActuales[idx],
      pasosOrdenarActuales[idx + 1]
    ];
  }
  renderizarOrdenar();
});

btnMezclarOrden.addEventListener("click", () => {
  pasosOrdenarActuales = crearPasosMezclados(ACTIVIDADES_DATA[actTemaActual].ordenCorrecto);
  renderizarOrdenar();
});

btnVerificarOrden.addEventListener("click", () => {
  const correcto = ACTIVIDADES_DATA[actTemaActual].ordenCorrecto;
  const aciertosEnPosicion = pasosOrdenarActuales.filter((paso, i) => paso === correcto[i]).length;
  const esIgual = aciertosEnPosicion === correcto.length;

  feedbackOrden.classList.remove("hidden");
  if (esIgual) {
    feedbackOrden.innerHTML = "<p><strong>¡Excelente!</strong> Ordenaste correctamente los 5 pasos del procedimiento según lo aprendido en la guía.</p>";
  } else {
    feedbackOrden.innerHTML = `<p><strong>Tienes ${aciertosEnPosicion} de ${correcto.length} pasos en su posición correcta.</strong> Revisa con calma el orden lógico desde la preparación inicial hasta la verificación final e inténtalo de nuevo.</p>`;
  }
});

function actualizarSeleccionCarrito() {
  const tarjetas = carreterasTripleGrid.querySelectorAll(".carretera-carril-card");
  tarjetas.forEach((card, i) => {
    card.classList.toggle("seleccionado", i === carrilSeleccionado);
  });
  carritoEtiqueta.textContent = `Carretera ${carrilSeleccionado + 1}`;
}

function configurarControlesModoCaso() {
  const esCarrito = modoJuegoActual === "carrito";
  const esLaser = modoJuegoActual === "laser";
  const esSoloCasos = modoJuegoActual === "casos";

  pistaCarritoEscena.classList.toggle("hidden", !esCarrito);
  arenaVisual.classList.toggle("hidden", !esLaser);
  carrilesGrid.classList.toggle("hidden", esCarrito);
  casoEscenario.classList.toggle("hidden", !esSoloCasos);
}

function prepararRondaCasos() {
  limpiarTemporizadorAvance();
  const banco = ACTIVIDADES_DATA[actTemaActual].casos;
  const elegidos = barajarArray(banco).slice(0, 5);
  rondaCasos = elegidos.map((caso) => {
    const pares = caso.opciones.map((txt, originalIdx) => ({
      texto: txt,
      esCorrecta: originalIdx === caso.correcta
    }));
    const mezcladas = barajarArray(pares);
    return {
      tipo: caso.tipo,
      pregunta: caso.pregunta,
      escenario: caso.escenario,
      explicacion: caso.explicacion,
      opcionesMezcladas: mezcladas,
      indiceCorrecto: mezcladas.findIndex((o) => o.esCorrecta)
    };
  });

  indiceCasoActual = 0;
  aciertosRondaCasos = 0;
  resumenCasos.classList.add("hidden");
  resumenCasos.innerHTML = "";
  configurarControlesModoCaso();
  renderizarCasoActual();
}

function renderizarCasoActual() {
  limpiarTemporizadorAvance();
  casoPuntaje.textContent = `Aciertos: ${aciertosRondaCasos}`;

  if (indiceCasoActual >= rondaCasos.length) {
    casoProgreso.textContent = "Ronda completada";
    casoTipo.textContent = "Evaluación finalizada";
    casoPregunta.textContent = "¡Completaste los 5 retos de esta ronda!";
    casoEscenario.textContent = "Revisa tu puntaje o genera nuevos casos para seguir practicando.";
    carrilesGrid.innerHTML = "";
    carreterasTripleGrid.innerHTML = "";
    pistaCarritoEscena.classList.add("hidden");
    arenaVisual.classList.add("hidden");
    feedbackCaso.classList.add("hidden");
    btnSiguienteCaso.classList.add("hidden");
    resumenCasos.classList.remove("hidden");
    resumenCasos.innerHTML = `
      <h4>Resultado final: ${aciertosRondaCasos} de ${rondaCasos.length} aciertos</h4>
      <p>Haz clic en <strong>"Reiniciar / Mezclar"</strong> para jugar con otra ronda sorteada.</p>
    `;
    return;
  }

  const actual = rondaCasos[indiceCasoActual];
  casoRespondido = false;
  carrilSeleccionado = 1;
  rayoLaser.classList.add("hidden");
  feedbackCaso.classList.add("hidden");
  feedbackCaso.innerHTML = "";
  btnSiguienteCaso.classList.add("hidden");
  carritoCentralBox.classList.remove("llegada-ok", "llegada-error");

  casoProgreso.textContent = `Reto ${indiceCasoActual + 1} / ${rondaCasos.length}`;
  casoTipo.textContent = actual.tipo;
  casoPregunta.textContent = actual.pregunta;
  casoEscenario.textContent = actual.escenario;

  const letras = ["A", "B", "C"];

  if (modoJuegoActual === "carrito") {
    carreterasTripleGrid.innerHTML = actual.opcionesMezcladas
      .map(
        (op, idx) => `
        <div class="carretera-carril-card ${idx === carrilSeleccionado ? "seleccionado" : ""}" data-carril="${idx}" role="button" tabindex="0">
          <div class="cuadrito-respuesta-flotante">
            <strong>${letras[idx]}.</strong> ${op.texto}
          </div>
          <span class="carretera-etiqueta-inferior">Carretera ${idx + 1}</span>
        </div>
      `
      )
      .join("");

    carreterasTripleGrid.querySelectorAll(".carretera-carril-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (casoRespondido) return;
        carrilSeleccionado = Number(card.dataset.carril);
        actualizarSeleccionCarrito();
        evaluarSeleccion("Carrito");
      });
    });

    actualizarSeleccionCarrito();
  } else {
    carrilesGrid.innerHTML = actual.opcionesMezcladas
      .map(
        (op, idx) => `
        <button type="button" class="opcion-reto-fila" data-carril="${idx}">
          <span class="opcion-reto-letra">${letras[idx]}</span>
          <span>${op.texto}</span>
        </button>
      `
      )
      .join("");

    carrilesGrid.querySelectorAll(".opcion-reto-fila").forEach((fila) => {
      fila.addEventListener("click", () => {
        if (casoRespondido) return;
        carrilSeleccionado = Number(fila.dataset.carril);
        if (modoJuegoActual === "casos") {
          evaluarSeleccion("Caso");
        } else {
          carrilesGrid.querySelectorAll(".opcion-reto-fila").forEach((f, i) => {
            f.classList.toggle("seleccionado", i === carrilSeleccionado);
          });
        }
      });
    });
  }
}

function evaluarSeleccion(metodoUsado) {
  if (casoRespondido || indiceCasoActual >= rondaCasos.length) return;
  casoRespondido = true;

  const actual = rondaCasos[indiceCasoActual];
  const acerto = carrilSeleccionado === actual.indiceCorrecto;
  if (acerto) {
    aciertosRondaCasos++;
    casoPuntaje.textContent = `Aciertos: ${aciertosRondaCasos}`;
  }

  if (modoJuegoActual === "carrito") {
    const tarjetas = carreterasTripleGrid.querySelectorAll(".carretera-carril-card");
    tarjetas.forEach((card, idx) => {
      if (idx === actual.indiceCorrecto) {
        card.classList.add("correcta");
      } else if (idx === carrilSeleccionado && !acerto) {
        card.classList.add("incorrecta");
      }
    });

    carritoCentralBox.classList.toggle("llegada-ok", acerto);
    carritoCentralBox.classList.toggle("llegada-error", !acerto);

    const fraseMotivadora = FRASES_MOTIVADORAS[indiceCasoActual % FRASES_MOTIVADORAS.length];
    feedbackCaso.classList.remove("hidden");

    if (acerto) {
      feedbackCaso.innerHTML = `
        <div class="mensaje-estado-carrito">
          <span class="icono-resultado-grande icono-resultado-ok">✓</span>
          <div>
            <p><strong>${fraseMotivadora}</strong></p>
            <p>${actual.explicacion}</p>
          </div>
        </div>
      `;
    } else {
      feedbackCaso.innerHTML = `
        <div class="mensaje-estado-carrito">
          <span class="icono-resultado-grande icono-resultado-x">✗</span>
          <div>
            <p><strong>Se le recomienda volver a leer la guía.</strong></p>
            <p>${actual.explicacion}</p>
          </div>
        </div>
      `;
    }

    temporizadorAvance = setTimeout(() => {
      indiceCasoActual++;
      renderizarCasoActual();
    }, 2400);
    return;
  }

  const filas = carrilesGrid.querySelectorAll(".opcion-reto-fila");
  filas.forEach((fila, idx) => {
    fila.disabled = true;
    if (idx === actual.indiceCorrecto) {
      fila.classList.add("correcta");
    } else if (idx === carrilSeleccionado && !acerto) {
      fila.classList.add("incorrecta");
    }
  });

  const letras = ["A", "B", "C"];
  feedbackCaso.classList.remove("hidden");
  feedbackCaso.innerHTML = acerto
    ? `<p><strong>¡Respuesta acertada (${metodoUsado})!</strong> Elegiste la <strong>Opción ${letras[carrilSeleccionado]}</strong>. ${actual.explicacion}</p>`
    : `<p><strong>No es la opción más segura (${metodoUsado}).</strong> La respuesta correcta es la <strong>Opción ${letras[actual.indiceCorrecto]}</strong>. ${actual.explicacion}</p>`;

  btnSiguienteCaso.classList.remove("hidden");
}

function moverCarrilConTeclado(delta) {
  if (casoRespondido || modoJuegoActual !== "carrito" || panelJuegoCasos.classList.contains("hidden")) return;
  carrilSeleccionado = (carrilSeleccionado + delta + 3) % 3;
  actualizarSeleccionCarrito();
}

btnCarrilIzq.addEventListener("click", () => moverCarrilConTeclado(-1));
btnCarrilDer.addEventListener("click", () => moverCarrilConTeclado(1));
btnConfirmarCarrito.addEventListener("click", () => evaluarSeleccion("Carrito"));

document.addEventListener("keydown", (e) => {
  if (!secActividades.classList.contains("active")) return;
  if (modoJuegoActual !== "carrito" || panelJuegoCasos.classList.contains("hidden")) return;

  if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    e.preventDefault();
    moverCarrilConTeclado(-1);
  } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    e.preventDefault();
    moverCarrilConTeclado(1);
  } else if (e.key === "Enter" && !casoRespondido) {
    e.preventDefault();
    evaluarSeleccion("Carrito");
  }
});

btnDispararLaser.addEventListener("click", () => {
  if (casoRespondido || indiceCasoActual >= rondaCasos.length) return;
  const pctLeft = carrilSeleccionado === 0 ? "16.6%" : carrilSeleccionado === 1 ? "50%" : "83.3%";
  rayoLaser.style.left = pctLeft;
  rayoLaser.classList.remove("hidden");
  setTimeout(() => {
    rayoLaser.classList.add("hidden");
  }, 450);
  evaluarSeleccion("Rayo láser");
});

btnSiguienteCaso.addEventListener("click", () => {
  indiceCasoActual++;
  renderizarCasoActual();
});

function abrirMinijuego(modo) {
  limpiarTemporizadorAvance();
  modoJuegoActual = modo;
  vistaSelectorMinijuego.classList.add("hidden");
  vistaMinijuegoActivo.classList.remove("hidden");

  const labelTema = actTemaActual === "preventivo" ? "Mantenimiento Preventivo" : "Mantenimiento Correctivo";
  etiquetaMantenimientoJuego.textContent = labelTema;

  if (modo === "ordenar") {
    panelJuegoOrdenar.classList.remove("hidden");
    panelJuegoCasos.classList.add("hidden");
    pasosOrdenarActuales = crearPasosMezclados(ACTIVIDADES_DATA[actTemaActual].ordenCorrecto);
    renderizarOrdenar();
  } else {
    panelJuegoOrdenar.classList.add("hidden");
    panelJuegoCasos.classList.remove("hidden");
    prepararRondaCasos();
  }
}

actTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    actTemaActual = btn.dataset.actTema;
    actTabButtons.forEach((b) => b.classList.toggle("active", b.dataset.actTema === actTemaActual));
  });
});

selectorOpcionBtns.forEach((btn) => {
  btn.addEventListener("click", () => abrirMinijuego(btn.dataset.modoJuego));
});

btnVolverSelector.addEventListener("click", abrirPantallaSelectorMinijuego);

btnReiniciarJuego.addEventListener("click", () => {
  abrirMinijuego(modoJuegoActual);
});

// ==================== VISOR INTERACTIVO DE IMÁGENES ====================
const visorModal = document.getElementById("visor-imagen");
const visorImg = document.getElementById("visor-img");
const visorCaption = document.getElementById("visor-caption");
const cerrarVisorBtn = document.getElementById("cerrar-visor");

function abrirVisor(src, alt, captionTexto) {
  if (!src) return;
  visorImg.src = src;
  visorImg.alt = alt || "Imagen ampliada";
  visorCaption.textContent = captionTexto || alt || "";
  visorModal.classList.remove("hidden");
}

function cerrarVisor() {
  visorModal.classList.add("hidden");
  visorImg.src = "";
}

document.querySelectorAll(".ejemplo-img").forEach((figura) => {
  const slot = figura.querySelector(".img-slot");
  const img = figura.querySelector("img");
  const caption = figura.querySelector("figcaption");

  if (slot && img) {
    slot.addEventListener("click", () => {
      abrirVisor(img.src, img.alt, caption ? caption.textContent : "");
    });
  }
});

cerrarVisorBtn.addEventListener("click", cerrarVisor);

visorModal.addEventListener("click", (e) => {
  if (e.target === visorModal) cerrarVisor();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !visorModal.classList.contains("hidden")) {
    cerrarVisor();
  }
});

configurarEstilosVisuales();
cargarImagenesEjemplo();
abrirPantallaSelectorMinijuego();
