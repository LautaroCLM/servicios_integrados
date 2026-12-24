/**
 * Fuente única de metadatos SEO del sitio.
 *
 * La usan:
 * - scripts/prerender.ts: escribe title, description, canonical, Open Graph, Twitter Card
 *   y JSON-LD en el HTML estático de cada página.
 * - scripts/prerender.ts también genera sitemap.xml a partir de esta lista.
 * - client/src/hooks/usePageMeta.ts: mantiene los mismos valores al navegar dentro del sitio.
 *
 * Para cambiar un título o una descripción, cambiarlo solo acá.
 */

export const SITE_URL = "https://serviciosintegradosweb.com";
export const SITE_NAME = "Servicios Integrados";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;
export const LOGO_URL = `${SITE_URL}/img/logoapp2.png`;
export const PHONE = "+54-9-11-5070-5211";
export const WHATSAPP = "+54-9-11-4070-5211";
export const EMAIL = "antonioa@serviciosintegradosweb.com";

export type PageKind = "home" | "service" | "blog" | "article" | "legal";

export interface PageSeo {
  path: string;
  kind: PageKind;
  title: string;
  description: string;
  /** Nombre corto para las migas de pan (breadcrumbs). */
  label: string;
  /** Servicios: nombre del servicio para Schema.org Service. */
  serviceName?: string;
  /** Artículos: fechas ISO (AAAA-MM-DD). */
  datePublished?: string;
  dateModified?: string;
  /** Fecha de la última modificación del contenido, para sitemap.xml. */
  lastmod: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
  image?: string;
}

const UPDATED = "2026-12-09";
const PUBLISHED = "2026-09-10";

export const PAGES: PageSeo[] = [
  {
    path: "/",
    kind: "home",
    title: "Mantenimiento Industrial para la Industria Alimenticia | Servicios Integrados",
    description:
      "Mantenimiento, ingeniería y fabricación para plantas de chocolates, obleas, galletitas y alimentos. Más de 30 años en planta y tornería de urgencia 24 hs.",
    label: "Inicio",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "1.0",
  },
  {
    path: "/mantenimiento-industrial/",
    kind: "service",
    title: "Mantenimiento Industrial para Plantas de Alimentos | Servicios Integrados",
    description:
      "Mantenimiento industrial preventivo, predictivo y correctivo, overhaul y paradas de planta para líneas de producción de alimentos. Más de 30 años en planta.",
    label: "Mantenimiento Industrial",
    serviceName: "Mantenimiento industrial preventivo, predictivo y correctivo",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/mantenimiento-maquinas-chocolate/",
    kind: "service",
    title: "Mantenimiento de Máquinas de Chocolate: Templadoras, Bañadoras y Concas | Servicios Integrados",
    description:
      "Mantenimiento preventivo, correctivo y overhaul de templadoras, bañadoras, concas, dosificadoras, túneles de frío y líneas de moldeo de chocolate.",
    label: "Máquinas de Chocolate",
    serviceName: "Mantenimiento de máquinas y líneas de elaboración de chocolate",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/mantenimiento-hornos-industriales/",
    kind: "service",
    title: "Mantenimiento de Hornos Industriales de Obleas y Placas Wafer | Servicios Integrados",
    description:
      "Limpieza técnica sin desgaste abrasivo, calibración de paralelismo y overhaul de planchas de cocción para hornos de obleas (wafer) y sus líneas de proceso.",
    label: "Hornos de Obleas",
    serviceName: "Mantenimiento de hornos de obleas y placas wafer",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/ingenieria-de-mantenimiento/",
    kind: "service",
    title: "Ingeniería de Mantenimiento y Proyectos Industriales | Servicios Integrados",
    description:
      "Ingeniería de mantenimiento mecánico y de procesos: análisis de falla, criticidad, rediseño de equipos y mejoras técnicas para plantas de producción.",
    label: "Ingeniería de Mantenimiento",
    serviceName: "Ingeniería de mantenimiento y proyectos industriales",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/confiabilidad-industrial/",
    kind: "service",
    title: "Confiabilidad Industrial y Disponibilidad de Planta | Servicios Integrados",
    description:
      "Confiabilidad industrial aplicada en planta: estándares LIL, disponibilidad y OEE, pre-auditorías técnicas y formación de mandos con el método Líder FARO®.",
    label: "Confiabilidad Industrial",
    serviceName: "Consultoría en confiabilidad industrial",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/torneria-mecanizado/",
    kind: "service",
    title: "Tornería y Mecanizado Industrial 24 hs: Repuestos de Urgencia | Servicios Integrados",
    description:
      "Taller de tornería y mecanizado con guardia 24 hs para urgencias de planta. Fabricación y recuperación de repuestos según muestra o plano, también en inoxidable.",
    label: "Tornería y Mecanizado",
    serviceName: "Tornería y mecanizado industrial de urgencia 24 hs",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/fabricacion-acero-inoxidable/",
    kind: "service",
    title: "Cañerías Sanitarias y Equipos en Acero Inoxidable 304/316L | Servicios Integrados",
    description:
      "Fabricación e instalación de cañerías sanitarias, silos, termos, tolvas y estructuras en acero inoxidable AISI 304 y 316L para la industria alimenticia.",
    label: "Acero Inoxidable",
    serviceName: "Fabricación de cañerías sanitarias y equipos en acero inoxidable",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/refrigeracion-industrial/",
    kind: "service",
    title: "Refrigeración Industrial para Plantas de Alimentos y Chillers | Servicios Integrados",
    description:
      "Mantenimiento preventivo, overhaul y diagnóstico de chillers, torres de enfriamiento, compresores y cámaras frigoríficas para procesos de la industria alimenticia.",
    label: "Refrigeración Industrial",
    serviceName: "Mantenimiento de refrigeración industrial y chillers",
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/blog/",
    kind: "blog",
    title: "Blog Técnico de Mantenimiento Industrial y Confiabilidad | Servicios Integrados",
    description:
      "Guías técnicas sobre mantenimiento preventivo, predictivo, paradas de planta, overhaul, análisis de causa raíz y confiabilidad aplicada a plantas de alimentos.",
    label: "Blog Técnico",
    lastmod: UPDATED,
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/blog/mantenimiento-preventivo-industrial/",
    kind: "article",
    title: "Mantenimiento Preventivo Industrial: Qué es, Ventajas y Cuándo Aplicarlo",
    description:
      "Qué es el mantenimiento preventivo industrial, cómo armar un plan con rutas de lubricación y estándares LIL, sus ventajas y cómo aplicarlo en líneas de alimentos.",
    label: "Mantenimiento Preventivo",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/blog/mantenimiento-predictivo-industrial/",
    kind: "article",
    title: "Mantenimiento Predictivo Industrial: Técnicas y Monitoreo de Condición",
    description:
      "Análisis de vibraciones, termografía, análisis de aceite y ultrasonido: cómo funciona el mantenimiento predictivo y cuándo conviene en plantas de producción continua.",
    label: "Mantenimiento Predictivo",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/blog/mantenimiento-correctivo-vs-preventivo/",
    kind: "article",
    title: "Mantenimiento Correctivo vs Preventivo: Diferencias y Cuándo Usar Cada Uno",
    description:
      "Diferencias entre mantenimiento correctivo y preventivo en costos, tiempos de parada y seguridad, y cómo combinarlos según la criticidad de cada equipo de planta.",
    label: "Correctivo vs Preventivo",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/blog/paradas-de-planta-industriales/",
    kind: "article",
    title: "Paradas de Planta Industriales: Planificación, Ejecución y Control",
    description:
      "Cómo planificar una parada de planta: alcance, repuestos críticos, coordinación de contratistas, seguridad y puesta en marcha sin desvíos de tiempo ni presupuesto.",
    label: "Paradas de Planta",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/blog/overhaul-industrial/",
    kind: "article",
    title: "Overhaul Industrial: Qué es y Cuándo Reacondicionar una Máquina",
    description:
      "Qué es un overhaul industrial, en qué se diferencia de una reparación, cuándo conviene hacerlo y cómo se ejecuta el desarme, rectificado y puesta a punto de un equipo.",
    label: "Overhaul Industrial",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/blog/analisis-causa-raiz-mantenimiento/",
    kind: "article",
    title: "Análisis de Causa Raíz (RCA) en Mantenimiento: 5 Porqués e Ishikawa",
    description:
      "Cómo aplicar el análisis de causa raíz en mantenimiento con 5 Porqués y diagrama de Ishikawa para eliminar fallas mecánicas recurrentes en planta.",
    label: "Análisis de Causa Raíz",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/blog/confiabilidad-industrial-mantenimiento-autonomo/",
    kind: "article",
    title: "Confiabilidad Industrial y Mantenimiento Autónomo: Cómo Implementarlo",
    description:
      "Cómo integrar a los operadores en rutinas de limpieza, inspección y lubricación (mantenimiento autónomo) para reducir paradas imprevistas y mejorar la confiabilidad.",
    label: "Mantenimiento Autónomo",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    lastmod: UPDATED,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/privacidad/",
    kind: "legal",
    title: "Política de Privacidad | Servicios Integrados",
    description:
      "Política de privacidad y tratamiento de datos personales de Servicios Integrados conforme a la Ley N° 25.326 de la República Argentina.",
    label: "Política de Privacidad",
    lastmod: "2026-11-13",
    changefreq: "yearly",
    priority: "0.3",
  },
];

export function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const clean = path.split(/[?#]/)[0];
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function getPageSeo(path: string): PageSeo | undefined {
  const p = normalizePath(path);
  return PAGES.find((page) => page.path === p);
}

export const ARTICLES = PAGES.filter((p) => p.kind === "article");
export const SERVICES = PAGES.filter((p) => p.kind === "service");

export interface FaqEntry {
  question: string;
  answer: string;
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: "Servicios Integrados - Mantenimiento e Ingeniería Industrial",
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: LOGO_URL, caption: "Servicios Integrados" },
    image: DEFAULT_OG_IMAGE,
    description:
      "Mantenimiento industrial, ingeniería, fabricación en acero inoxidable, tornería 24 hs y refrigeración para la industria alimenticia, con más de 30 años de experiencia en planta.",
    email: EMAIL,
    telephone: PHONE,
    areaServed: { "@type": "Country", name: "Argentina" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: PHONE,
        email: EMAIL,
        contactType: "customer service",
        areaServed: "AR",
        availableLanguage: ["es"],
      },
      {
        "@type": "ContactPoint",
        telephone: WHATSAPP,
        contactType: "sales",
        description: "WhatsApp",
        areaServed: "AR",
        availableLanguage: ["es"],
      },
    ],
    knowsAbout: [
      "Mantenimiento industrial",
      "Mantenimiento preventivo, predictivo y correctivo",
      "Mantenimiento de máquinas de chocolate",
      "Mantenimiento de hornos de obleas y placas wafer",
      "Ingeniería de mantenimiento",
      "Fabricación en acero inoxidable y cañerías sanitarias",
      "Tornería y mecanizado industrial",
      "Refrigeración industrial",
      "Confiabilidad industrial",
      "Método Líder FARO",
    ],
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: "Mantenimiento industrial, ingeniería y confiabilidad para la industria alimenticia.",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "es-AR",
  };
}

function breadcrumbNode(page: PageSeo) {
  const items: Array<{ name: string; url: string }> = [{ name: "Inicio", url: `${SITE_URL}/` }];
  if (page.kind === "article") items.push({ name: "Blog Técnico", url: `${SITE_URL}/blog/` });
  if (page.path !== "/") items.push({ name: page.label, url: `${SITE_URL}${page.path}` });
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${page.path}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Grafo JSON-LD completo de una página. `faqs` solo si las preguntas están visibles en la página. */
export function buildJsonLd(page: PageSeo, faqs: FaqEntry[] = []): object {
  const url = `${SITE_URL}${page.path}`;
  const graph: object[] = [organizationNode(), websiteNode()];

  const webPage: Record<string, unknown> = {
    "@type": page.kind === "blog" ? "CollectionPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    inLanguage: "es-AR",
  };
  if (page.path !== "/") webPage.breadcrumb = { "@id": `${url}#breadcrumb` };
  graph.push(webPage);

  if (page.path !== "/") graph.push(breadcrumbNode(page));

  if (page.kind === "service" && page.serviceName) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.serviceName,
      serviceType: page.label,
      description: page.description,
      url,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: { "@type": "Country", name: "Argentina" },
      audience: { "@type": "BusinessAudience", name: "Plantas de la industria alimenticia y manufacturera" },
    });
  }

  if (page.kind === "article") {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: page.title,
      description: page.description,
      url,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      image: page.image || DEFAULT_OG_IMAGE,
      datePublished: page.datePublished,
      dateModified: page.dateModified || page.datePublished,
      inLanguage: "es-AR",
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
    });
  }

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function buildSitemapXml(): string {
  const urls = PAGES.map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
