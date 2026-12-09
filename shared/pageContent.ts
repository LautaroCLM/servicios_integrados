/**
 * Preguntas frecuentes y enlaces relacionados de cada página.
 *
 * Las preguntas se muestran en la página (componente PageFaq) y el prerender genera con
 * ellas el bloque FAQPage de Schema.org: lo que dice el JSON-LD siempre está a la vista.
 */
import type { FaqEntry } from "./seo";

export const PAGE_FAQS: Record<string, FaqEntry[]> = {
  "/mantenimiento-industrial/": [
    {
      question: "¿Qué tipos de mantenimiento industrial realizan?",
      answer:
        "Realizamos mantenimiento preventivo (intervenciones planificadas antes de la falla), predictivo (seguimiento de condición para anticipar averías), correctivo (reparación de fallas), overhaul de maquinaria, paradas programadas de planta, puestas en marcha, alineaciones y calibraciones.",
    },
    {
      question: "¿Con qué equipos y líneas trabajan?",
      answer:
        "Nos especializamos en líneas de la industria alimenticia: hornos y planchas de obleas, líneas de elaboración de chocolate (templadoras, bañadoras, concas y moldeo), cañerías y silos sanitarios, equipos de frío y servicios auxiliares, además de transportadores, bombas y reductores.",
    },
    {
      question: "¿Qué conviene más: mantenimiento preventivo o correctivo?",
      answer:
        "Depende de la criticidad del equipo. En los equipos que detienen toda la línea conviene un plan preventivo o predictivo; en equipos no críticos y redundantes puede ser aceptable el correctivo. Un análisis de criticidad permite definir la estrategia para cada activo.",
    },
    {
      question: "¿Cómo se solicita un servicio de mantenimiento?",
      answer:
        "Por el formulario de contacto, por WhatsApp al 11 4070-5211 o por teléfono al +54 9 11 5070-5211. Con una descripción del equipo y del problema coordinamos una visita técnica de diagnóstico y enviamos el presupuesto.",
    },
  ],
  "/mantenimiento-maquinas-chocolate/": [
    {
      question: "¿Qué máquinas de chocolate mantienen?",
      answer:
        "Trabajamos sobre las líneas de elaboración de chocolate y conitos: templadoras, bañadoras, túneles de frío, concas, tanques de almacenamiento, bombas, dosificadoras y líneas de moldeo y envasado.",
    },
    {
      question: "¿Qué incluye el mantenimiento preventivo de una templadora?",
      answer:
        "Revisión del control de temperatura y del intercambio térmico, estado de bombas y sinfines, rodamientos, sellos y transmisiones, limpieza técnica de las zonas de contacto y verificación de los parámetros de cristalización. La frecuencia se define según las horas de uso y el historial de fallas del equipo.",
    },
    {
      question: "¿Pueden fabricar repuestos para máquinas de chocolate?",
      answer:
        "Sí. Con nuestro taller de tornería y mecanizado fabricamos o recuperamos piezas según muestra o plano, también en acero inoxidable, para reducir la espera de repuestos importados.",
    },
    {
      question: "¿Hacen overhaul de líneas de chocolate?",
      answer:
        "Sí. El overhaul incluye desarme, inspección dimensional, reemplazo o recuperación de componentes desgastados, rearmado, ajuste y prueba en marcha, con un informe técnico de lo realizado.",
    },
  ],
  "/mantenimiento-hornos-industriales/": [
    {
      question: "¿Cómo se limpian las placas de un horno de obleas sin dañarlas?",
      answer:
        "Con una limpieza técnica de desincrustación que no usa métodos abrasivos sobre la superficie de cocción, para retirar residuos carbonizados sin alterar el grabado ni la planitud de las planchas.",
    },
    {
      question: "¿Por qué es importante el paralelismo de las planchas?",
      answer:
        "Si las planchas pierden paralelismo, la oblea sale con espesor desparejo, se quema o se rompe, y aumenta el descarte. Ajustar y calibrar el paralelismo devuelve un espesor uniforme y estabiliza la producción.",
    },
    {
      question: "¿Qué incluye un overhaul de horno de obleas?",
      answer:
        "Desarme del conjunto de planchas, revisión de rodamientos, cadenas y sistemas de cierre, lubricación apta para alta temperatura, reemplazo de piezas desgastadas, rearmado, calibración y prueba de funcionamiento.",
    },
    {
      question: "¿Trabajan también en el resto de la línea de obleas?",
      answer:
        "Sí: turbos mixer y batidoras, enfriadores espirales y transporte de la línea, además de la fabricación de repuestos en nuestro taller.",
    },
  ],
  "/torneria-mecanizado/": [
    {
      question: "¿Atienden urgencias de tornería las 24 horas?",
      answer:
        "Sí, contamos con servicio de guardia 24 hs para urgencias de planta. Para coordinar una urgencia, escribinos por WhatsApp al 11 4070-5211 o llamanos al +54 9 11 5070-5211.",
    },
    {
      question: "¿Fabrican repuestos a partir de una muestra?",
      answer:
        "Sí. Fabricamos repuestos según plano o a partir de la pieza original (muestra), y también recuperamos piezas desgastadas cuando es técnicamente viable.",
    },
    {
      question: "¿Mecanizan acero inoxidable?",
      answer:
        "Sí, mecanizamos piezas en acero inoxidable para equipos de la industria alimenticia.",
    },
  ],
  "/fabricacion-acero-inoxidable/": [
    {
      question: "¿Qué acero inoxidable conviene para la industria alimenticia: 304 o 316L?",
      answer:
        "El AISI 304 es el estándar para la mayoría de los equipos en contacto con alimentos. El AISI 316L, con molibdeno y bajo carbono, resiste mejor la corrosión por cloruros, ácidos y productos de limpieza agresivos, y se recomienda en zonas de mayor exigencia.",
    },
    {
      question: "¿Qué fabrican en acero inoxidable?",
      answer:
        "Cañerías sanitarias (piping), termos y silos, tolvas, sinfines y transportadores, filtros magnéticos y trampas, estructuras y plataformas sanitarias, y repuestos inoxidables.",
    },
    {
      question: "¿Hacen el montaje en planta?",
      answer:
        "Sí. Fabricamos en nuestro taller y realizamos el montaje e instalación en la planta del cliente.",
    },
    {
      question: "¿Hay una referencia técnica para equipos inoxidables en alimentos?",
      answer:
        "El INTI publica una Guía de buenas prácticas de fabricación e instalación de equipos de acero inoxidable para la industria alimentaria, con criterios de diseño higiénico, soldadura y terminación superficial.",
    },
  ],
  "/refrigeracion-industrial/": [
    {
      question: "¿Qué mantenimiento necesita un chiller industrial?",
      answer:
        "Limpieza de intercambiadores y condensadores, control de presiones y carga de refrigerante, revisión de compresores, bombas y controles eléctricos, y verificación del tratamiento de agua en torres de enfriamiento.",
    },
    {
      question: "¿Con qué equipos de frío trabajan?",
      answer:
        "Chillers, torres de enfriamiento, compresores y bombas de proceso, cámaras frigoríficas y el frío integrado a líneas de producción de alimentos, como túneles de enfriamiento.",
    },
    {
      question: "¿Atienden emergencias de refrigeración?",
      answer:
        "Sí, atendemos emergencias en equipos de frío de proceso. Para una urgencia, escribinos por WhatsApp al 11 4070-5211.",
    },
  ],
  "/ingenieria-de-mantenimiento/": [
    {
      question: "¿Qué es la ingeniería de mantenimiento?",
      answer:
        "Es el área que analiza las fallas, define la criticidad de los equipos y diseña mejoras técnicas para que el mantenimiento sea más eficaz y la planta más confiable, en lugar de solo reparar.",
    },
    {
      question: "¿Qué servicios de ingeniería ofrecen?",
      answer:
        "Análisis de falla y causa raíz, análisis de criticidad, rediseño y mejoras técnicas de equipos, control de fuentes de contaminación, casos Kaizen y soporte técnico en presupuestos.",
    },
  ],
  "/confiabilidad-industrial/": [
    {
      question: "¿Qué es la confiabilidad industrial?",
      answer:
        "Es la probabilidad de que un equipo o una línea cumpla su función sin fallar durante un período determinado. Se trabaja reduciendo fallas repetitivas, estandarizando la operación y el cuidado de los equipos y midiendo indicadores como disponibilidad y OEE.",
    },
    {
      question: "¿Qué es el método Líder FARO®?",
      answer:
        "Es nuestro programa de formación de mandos medios, supervisores y técnicos, basado en disciplina, responsabilidad y resultados en campo, desarrollado a partir de más de 30 años de experiencia en planta.",
    },
  ],
};

/** Artículos del blog relacionados con cada servicio, y servicios relacionados con cada artículo. */
export const RELATED_LINKS: Record<string, string[]> = {
  "/mantenimiento-industrial/": [
    "/blog/mantenimiento-preventivo-industrial/",
    "/blog/mantenimiento-predictivo-industrial/",
    "/blog/mantenimiento-correctivo-vs-preventivo/",
  ],
  "/mantenimiento-maquinas-chocolate/": [
    "/blog/mantenimiento-preventivo-industrial/",
    "/blog/overhaul-industrial/",
    "/mantenimiento-hornos-industriales/",
  ],
  "/mantenimiento-hornos-industriales/": [
    "/blog/overhaul-industrial/",
    "/mantenimiento-maquinas-chocolate/",
    "/torneria-mecanizado/",
  ],
  "/ingenieria-de-mantenimiento/": [
    "/blog/analisis-causa-raiz-mantenimiento/",
    "/blog/mantenimiento-correctivo-vs-preventivo/",
    "/confiabilidad-industrial/",
  ],
  "/confiabilidad-industrial/": [
    "/blog/confiabilidad-industrial-mantenimiento-autonomo/",
    "/blog/analisis-causa-raiz-mantenimiento/",
    "/ingenieria-de-mantenimiento/",
  ],
  "/torneria-mecanizado/": [
    "/blog/paradas-de-planta-industriales/",
    "/blog/overhaul-industrial/",
    "/fabricacion-acero-inoxidable/",
  ],
  "/fabricacion-acero-inoxidable/": [
    "/blog/paradas-de-planta-industriales/",
    "/torneria-mecanizado/",
    "/mantenimiento-maquinas-chocolate/",
  ],
  "/refrigeracion-industrial/": [
    "/blog/mantenimiento-predictivo-industrial/",
    "/blog/mantenimiento-preventivo-industrial/",
    "/mantenimiento-industrial/",
  ],
  "/blog/mantenimiento-preventivo-industrial/": [
    "/mantenimiento-industrial/",
    "/mantenimiento-maquinas-chocolate/",
    "/blog/mantenimiento-correctivo-vs-preventivo/",
  ],
  "/blog/mantenimiento-predictivo-industrial/": [
    "/mantenimiento-industrial/",
    "/refrigeracion-industrial/",
    "/blog/mantenimiento-preventivo-industrial/",
  ],
  "/blog/mantenimiento-correctivo-vs-preventivo/": [
    "/mantenimiento-industrial/",
    "/torneria-mecanizado/",
    "/blog/mantenimiento-preventivo-industrial/",
  ],
  "/blog/paradas-de-planta-industriales/": [
    "/mantenimiento-industrial/",
    "/fabricacion-acero-inoxidable/",
    "/blog/overhaul-industrial/",
  ],
  "/blog/overhaul-industrial/": [
    "/mantenimiento-hornos-industriales/",
    "/mantenimiento-maquinas-chocolate/",
    "/blog/paradas-de-planta-industriales/",
  ],
  "/blog/analisis-causa-raiz-mantenimiento/": [
    "/ingenieria-de-mantenimiento/",
    "/confiabilidad-industrial/",
    "/blog/confiabilidad-industrial-mantenimiento-autonomo/",
  ],
  "/blog/confiabilidad-industrial-mantenimiento-autonomo/": [
    "/confiabilidad-industrial/",
    "/mantenimiento-industrial/",
    "/blog/analisis-causa-raiz-mantenimiento/",
  ],
};

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

/** Sección adicional de cada artículo, enfocada en plantas de la industria alimenticia. */
export const ARTICLE_SECTIONS: Record<string, ArticleSection> = {
  "/blog/mantenimiento-preventivo-industrial/": {
    heading: "Cómo armar un plan preventivo en una planta de alimentos",
    paragraphs: [
      "Un plan preventivo útil no empieza por el calendario sino por el inventario de equipos. Primero se listan los activos de cada línea (hornos, templadoras, bombas de masa, transportadores, reductores, equipos de frío) y se define cuáles son críticos: los que detienen la línea, afectan la inocuidad del producto o no tienen reemplazo inmediato.",
      "Para cada equipo crítico se redactan tareas concretas con su frecuencia, el tiempo estimado, los repuestos y lubricantes necesarios y el responsable. En la industria alimenticia las tareas deben coordinarse con los programas de limpieza y con las ventanas de producción, y los lubricantes en zonas con posible contacto con el producto deben ser de grado alimenticio.",
      "El plan se ajusta con datos: si una falla se repite entre dos intervenciones, la frecuencia es insuficiente o la tarea no ataca la causa. Por eso conviene registrar cada intervención y revisar el plan periódicamente junto con el análisis de las fallas.",
    ],
    bullets: [
      "Inventario de equipos y análisis de criticidad.",
      "Tareas escritas por equipo: qué se hace, cada cuánto, con qué repuestos.",
      "Estándares de limpieza, inspección y lubricación (LIL) para los operadores.",
      "Registro de intervenciones y revisión periódica de frecuencias.",
    ],
  },
  "/blog/mantenimiento-predictivo-industrial/": {
    heading: "Dónde conviene el mantenimiento predictivo en una línea de producción",
    paragraphs: [
      "El monitoreo de condición tiene sentido en equipos rotativos críticos cuya falla avisa con anticipación: motores, reductores, bombas, ventiladores y compresores. En estos activos, una medición periódica de vibraciones o temperatura permite detectar desalineaciones, desbalanceos o rodamientos dañados semanas antes de la rotura.",
      "En líneas de alimentos, la termografía también ayuda a detectar puntos calientes en tableros eléctricos y en zonas de calentamiento de hornos, y el análisis de aceite permite decidir el cambio de lubricante en reductores por condición real y no solo por horas.",
      "El predictivo no reemplaza al preventivo: lo complementa. Las tareas básicas de limpieza, ajuste y lubricación siguen siendo necesarias; las mediciones indican cuándo intervenir más a fondo y evitan desarmes innecesarios.",
    ],
  },
  "/blog/mantenimiento-correctivo-vs-preventivo/": {
    heading: "Cómo decidir la estrategia para cada equipo",
    paragraphs: [
      "La pregunta no es si una planta debe hacer correctivo o preventivo, sino qué estrategia corresponde a cada equipo. Un análisis de criticidad simple evalúa el impacto de la falla en la producción, en la seguridad, en la inocuidad del producto y en el costo de reparación.",
      "Los equipos de alta criticidad, como un horno continuo o una templadora que alimenta toda una línea, justifican un plan preventivo y, cuando es posible, monitoreo predictivo. Los equipos de baja criticidad, con repuesto disponible o redundancia, pueden operar hasta la falla con un correctivo bien organizado: repuestos en stock, procedimientos claros y un taller capaz de responder rápido.",
      "Cuando el correctivo se vuelve frecuente en un equipo crítico, es una señal de que hace falta analizar la causa raíz y revisar el plan, no solo reparar más rápido.",
    ],
  },
  "/blog/paradas-de-planta-industriales/": {
    heading: "Particularidades de una parada en la industria alimenticia",
    paragraphs: [
      "En una planta de alimentos la parada no termina cuando el último equipo vuelve a girar: antes de reanudar la producción hay que limpiar y sanitizar las zonas intervenidas, retirar herramientas y materiales y verificar que no quedaron restos de soldadura, lubricante o partículas en contacto con el producto.",
      "Por eso el cronograma debe incluir esos tiempos, y los trabajos de soldadura en cañerías sanitarias o modificaciones en acero inoxidable deben planificarse con anticipación, con los materiales y las terminaciones adecuadas para contacto con alimentos.",
      "Otra clave es preparar los repuestos críticos antes de la parada. Las piezas que no se consiguen en plazo pueden fabricarse o recuperarse en un taller de tornería según muestra o plano, para no depender de importaciones durante la ventana de trabajo.",
    ],
  },
  "/blog/overhaul-industrial/": {
    heading: "Overhaul en hornos de obleas y líneas de chocolate",
    paragraphs: [
      "En los hornos de obleas, el overhaul incluye el desarme del conjunto de planchas, la revisión de cadenas de arrastre, casquillos, pasadores y rodamientos de alta temperatura, la limpieza técnica de las placas y la calibración del cierre y el paralelismo para recuperar un espesor uniforme.",
      "En líneas de chocolate, se aplica a templadoras, bañadoras, bombas y transmisiones: se desarman los conjuntos, se miden los desgastes, se recuperan o reemplazan ejes, bujes y sellos y se vuelve a poner a punto el control térmico.",
      "Un overhaul bien documentado deja un registro de medidas y componentes reemplazados que sirve como línea de base para el plan preventivo posterior.",
    ],
  },
  "/blog/analisis-causa-raiz-mantenimiento/": {
    heading: "Ejemplo de análisis de causa raíz en una falla repetitiva",
    paragraphs: [
      "Supongamos que un rodamiento de un transportador se rompe cada pocas semanas. Reemplazarlo resuelve el síntoma, pero la falla vuelve. Con los 5 Porqués se pregunta por qué falló el rodamiento (por falta de lubricación), por qué faltó lubricación (porque el punto de engrase quedó inaccesible tras una modificación), y así hasta llegar a una causa sobre la que se puede actuar.",
      "El diagrama de Ishikawa ayuda a no quedarse con la primera explicación: obliga a revisar método, máquina, material, mano de obra, medición y medio ambiente. En plantas de alimentos, los lavados frecuentes y los productos de limpieza son una causa habitual de fallas en rodamientos y sellos que suele pasarse por alto.",
      "El análisis termina cuando la acción correctiva se implementa y se verifica que la falla no se repite. Ese resultado debe quedar incorporado al plan de mantenimiento o al estándar de operación.",
    ],
  },
  "/blog/confiabilidad-industrial-mantenimiento-autonomo/": {
    heading: "Primeros pasos para implementar mantenimiento autónomo",
    paragraphs: [
      "El mantenimiento autónomo empieza con una limpieza inicial profunda del equipo junto con los operadores: limpiar es inspeccionar, y en esa limpieza aparecen pérdidas, piezas flojas, fugas y puntos de difícil acceso.",
      "Con lo aprendido se eliminan las fuentes de suciedad y se mejoran los accesos, y luego se redactan estándares simples de limpieza, inspección y lubricación (LIL) que el operador puede cumplir en pocos minutos por turno.",
      "La clave es el rol de los mandos medios: supervisores y líderes de línea que sostienen la disciplina diaria y escalan a mantenimiento lo que el operador detecta. Ese es el foco del método Líder FARO® que aplicamos en planta.",
    ],
  },
};

/** Preguntas frecuentes de los artículos. */
Object.assign(PAGE_FAQS, {
  "/blog/mantenimiento-preventivo-industrial/": [
    {
      question: "¿Cada cuánto se hace el mantenimiento preventivo?",
      answer:
        "Depende del equipo, de sus horas de uso, de las recomendaciones del fabricante y del historial de fallas. La frecuencia inicial se ajusta con los registros: si aparecen fallas entre intervenciones, hay que acortarla o cambiar la tarea.",
    },
    {
      question: "¿Qué diferencia hay entre mantenimiento preventivo y predictivo?",
      answer:
        "El preventivo interviene por tiempo o por uso, antes de la falla. El predictivo mide la condición del equipo (vibraciones, temperatura, aceite) e interviene cuando los datos indican un deterioro.",
    },
  ],
  "/blog/mantenimiento-predictivo-industrial/": [
    {
      question: "¿Qué técnicas usa el mantenimiento predictivo?",
      answer:
        "Las más comunes son el análisis de vibraciones, la termografía infrarroja, el análisis de aceite y el ultrasonido. Cada una detecta distintos modos de falla.",
    },
    {
      question: "¿El mantenimiento predictivo reemplaza al preventivo?",
      answer:
        "No. Lo complementa: las tareas básicas de limpieza, ajuste y lubricación siguen siendo necesarias, y las mediciones indican cuándo hacer una intervención mayor.",
    },
  ],
  "/blog/mantenimiento-correctivo-vs-preventivo/": [
    {
      question: "¿Cuáles son los tipos de mantenimiento industrial?",
      answer:
        "Los más usados son el correctivo (reparar después de la falla), el preventivo (intervenir por tiempo o uso), el predictivo (intervenir según la condición medida) y el mantenimiento autónomo que realizan los operadores. A estos se suman el overhaul y las paradas programadas.",
    },
    {
      question: "¿Es malo hacer mantenimiento correctivo?",
      answer:
        "No, si se elige a conciencia para equipos de baja criticidad y está organizado. Es un problema cuando es la única estrategia en equipos que detienen la producción.",
    },
  ],
  "/blog/paradas-de-planta-industriales/": [
    {
      question: "¿Con cuánta anticipación se planifica una parada de planta?",
      answer:
        "Depende del alcance, pero los repuestos críticos y los trabajos especiales, como modificaciones en cañerías sanitarias, conviene definirlos con semanas de anticipación para no depender de plazos de entrega durante la parada.",
    },
    {
      question: "¿Qué se revisa antes de volver a producir?",
      answer:
        "Que los equipos intervenidos funcionen en las pruebas, que se hayan retirado herramientas y materiales y, en plantas de alimentos, que las zonas intervenidas estén limpias y sanitizadas.",
    },
  ],
  "/blog/overhaul-industrial/": [
    {
      question: "¿Qué significa overhaul?",
      answer:
        "Es el reacondicionamiento integral de un equipo: se desarma por completo, se inspeccionan y miden sus componentes, se recuperan o reemplazan los desgastados y se vuelve a armar y ajustar para devolverle sus condiciones de funcionamiento.",
    },
    {
      question: "¿Cuándo conviene hacer un overhaul en lugar de reparar?",
      answer:
        "Cuando las fallas se repiten en distintos componentes, cuando el equipo perdió precisión o rendimiento por desgaste general, o cuando se acerca una parada programada que permite hacerlo sin afectar la producción.",
    },
  ],
  "/blog/analisis-causa-raiz-mantenimiento/": [
    {
      question: "¿Qué es el análisis de causa raíz (RCA)?",
      answer:
        "Es un método para encontrar la causa de fondo de una falla, y no solo su síntoma, con el fin de aplicar una acción que evite que vuelva a ocurrir.",
    },
    {
      question: "¿Qué herramientas se usan en un RCA?",
      answer:
        "Las más simples y efectivas en planta son los 5 Porqués y el diagrama de Ishikawa (causa-efecto). En fallas complejas se usan también árboles de fallas.",
    },
  ],
  "/blog/confiabilidad-industrial-mantenimiento-autonomo/": [
    {
      question: "¿Qué es el mantenimiento autónomo?",
      answer:
        "Es la participación de los operadores en el cuidado básico de sus equipos: limpieza, inspección, lubricación y ajustes simples, con estándares definidos junto con mantenimiento.",
    },
    {
      question: "¿Qué relación tiene con la confiabilidad industrial?",
      answer:
        "Al detectar a tiempo pérdidas, fugas o piezas flojas, el operador evita que se conviertan en fallas, lo que aumenta la disponibilidad de la línea y su confiabilidad.",
    },
  ],
});
