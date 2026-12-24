import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";
import { buildJsonLd, buildSitemapXml, DEFAULT_OG_IMAGE, PAGES, SITE_URL } from "../shared/seo";
import { PAGE_FAQS } from "../shared/pageContent";
import { FAQ_DATA } from "../client/src/data/faqData";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");
const DIST_PUBLIC = path.resolve(PROJECT_ROOT, "dist", "public");

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** JSON dentro de <script>: se escapa "<" para que ningún texto pueda cerrar la etiqueta. */
function jsonForScript(data: object): string {
  return JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
}

async function runPrerender() {
  console.log("🚀 [SSG] Iniciando pre-rendering de páginas públicas para SEO...");

  const templatePath = path.join(DIST_PUBLIC, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error(`[SSG] Error: No se encontró la plantilla ${templatePath}. Ejecute vite build primero.`);
  }

  const baseHtml = fs.readFileSync(templatePath, "utf-8");

  // Animación de entrada (logo y olas), solo en la portada. Va antes del contenido para que se vea desde el primer momento.
  const introHtml = fs.readFileSync(path.join(PROJECT_ROOT, "client", "src", "intro.html"), "utf-8");

  // 1. Bundle ssr-routes using esbuild JS API (no shell quoting issues)
  const bundlePath = path.resolve(PROJECT_ROOT, "dist", "prerender-bundle.js");
  const ssrRoutesPath = path.resolve(PROJECT_ROOT, "scripts", "ssr-routes.tsx");
  console.log("📦 [SSG] Compilando rutas SSR con esbuild...");

  await esbuild.build({
    entryPoints: [ssrRoutesPath],
    bundle: true,
    platform: "node",
    format: "esm",
    packages: "external",
    alias: {
      "@": path.resolve(PROJECT_ROOT, "client", "src"),
      "@shared": path.resolve(PROJECT_ROOT, "shared"),
    },
    outfile: bundlePath,
  });

  // 2. Dynamic import the generated SSR renderer
  const { renderRouteHtml, routesMap } = await import(`file://${bundlePath}`);

  let successCount = 0;

  for (const page of PAGES) {
    const route = page.path;
    if (!routesMap[route]) {
      console.warn(`⚠️ [SSG] Advertencia: La ruta ${route} no tiene componente mapeado en routesMap.`);
      continue;
    }

    try {
      const pageBodyHtml = renderRouteHtml(route);
      const url = `${SITE_URL}${route}`;
      const title = escapeAttr(page.title);
      const description = escapeAttr(page.description);
      const image = page.image || DEFAULT_OG_IMAGE;
      const isArticle = page.kind === "article";
      const faqs =
        route === "/"
          ? FAQ_DATA.map((item) => ({ question: item.question, answer: item.answer }))
          : PAGE_FAQS[route] || [];

      let html = baseHtml;
      const replaceOrFail = (pattern: RegExp, replacement: string, name: string) => {
        if (!pattern.test(html)) throw new Error(`No se encontró ${name} en la plantilla`);
        // Función como reemplazo: así un "$" en los textos no se interpreta como patrón.
        html = html.replace(pattern, () => replacement);
      };

      replaceOrFail(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(page.title)}</title>`, "<title>");
      replaceOrFail(/<meta[^>]+name=["']description["'][^>]*>/i, `<meta name="description" content="${description}" />`, "description");
      replaceOrFail(/<link[^>]+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${url}" />`, "canonical");
      replaceOrFail(/<meta[^>]+property=["']og:type["'][^>]*>/i, `<meta property="og:type" content="${isArticle ? "article" : "website"}" />`, "og:type");
      replaceOrFail(/<meta[^>]+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${title}" />`, "og:title");
      replaceOrFail(/<meta[^>]+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${description}" />`, "og:description");
      replaceOrFail(/<meta[^>]+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${url}" />`, "og:url");
      replaceOrFail(/<meta[^>]+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${image}" />`, "og:image");
      replaceOrFail(/<meta[^>]+property=["']og:image:secure_url["'][^>]*>/i, `<meta property="og:image:secure_url" content="${image}" />`, "og:image:secure_url");
      replaceOrFail(/<meta[^>]+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${title}" />`, "twitter:title");
      replaceOrFail(/<meta[^>]+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${description}" />`, "twitter:description");
      replaceOrFail(/<meta[^>]+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${image}" />`, "twitter:image");

      if (page.image) {
        // Las imágenes propias de una página no tienen las medidas de la imagen OG por defecto.
        html = html.replace(/\s*<meta[^>]+property=["']og:image:(width|height)["'][^>]*>/gi, "");
      }

      if (isArticle) {
        const articleMeta = [
          page.datePublished && `<meta property="article:published_time" content="${page.datePublished}" />`,
          page.dateModified && `<meta property="article:modified_time" content="${page.dateModified}" />`,
        ]
          .filter(Boolean)
          .join("\n    ");
        html = html.replace(/(<meta[^>]+property=["']og:url["'][^>]*>)/i, (match) => `${match}\n    ${articleMeta}`);
      }

      replaceOrFail(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json">\n${jsonForScript(buildJsonLd(page, faqs))}\n    </script>`,
        "JSON-LD"
      );

      if (route === "/") {
        // Fondo oscuro desde el primer cuadro: sin esto se ve un destello claro antes de la animación.
        replaceOrFail(/<\/head>/i, "<style>body{background:#10181d}</style></head>", "</head>");
      }

      // Inject rendered content inside <div id="root"></div>
      html = html.replace(
        /<div id=["']root["']>[\s\S]*?<\/div>/i,
        () => `${route === "/" ? introHtml : ""}<div id="root" data-prerendered-path="${route}">${pageBodyHtml}</div>`
      );

      // Determine destination file path
      let outFilePath: string;
      if (route === "/" || route === "") {
        outFilePath = path.join(DIST_PUBLIC, "index.html");
      } else {
        const cleanRoute = route.replace(/^\/+|\/+$/g, "");
        const routeDir = path.join(DIST_PUBLIC, cleanRoute);
        fs.mkdirSync(routeDir, { recursive: true });
        outFilePath = path.join(routeDir, "index.html");
      }

      fs.writeFileSync(outFilePath, html, "utf-8");
      console.log(`✅ [SSG] Generado: ${route} -> ${path.relative(DIST_PUBLIC, outFilePath)} (${(html.length / 1024).toFixed(1)} KB)`);
      successCount++;
    } catch (err: any) {
      console.error(`❌ [SSG] Error generando página para ${route}:`, err.message);
    }
  }

  if (successCount !== PAGES.length) {
    throw new Error(`[SSG] Solo se generaron ${successCount} de ${PAGES.length} páginas.`);
  }

  // sitemap.xml se genera con la misma lista de páginas (fechas reales de cambio)
  fs.writeFileSync(path.join(DIST_PUBLIC, "sitemap.xml"), buildSitemapXml(), "utf-8");
  console.log(`🗺️  [SSG] sitemap.xml generado con ${PAGES.length} URLs.`);

  // Clean up temporary bundle
  try {
    if (fs.existsSync(bundlePath)) {
      fs.unlinkSync(bundlePath);
    }
  } catch {
    /* ignore cleanup error */
  }

  console.log(`\n🎉 [SSG] Finalizado con éxito: ${successCount} páginas estáticas pre-renderizadas.`);
}

runPrerender().catch((err) => {
  console.error("❌ [SSG] Error fatal en pre-rendering:", err);
  process.exit(1);
});
