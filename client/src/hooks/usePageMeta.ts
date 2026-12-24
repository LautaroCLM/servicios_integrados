import { useEffect } from "react";
import { DEFAULT_OG_IMAGE, getPageSeo, SITE_URL } from "@shared/seo";

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Sube al inicio de la página y mantiene title, description, canonical y Open Graph
 * iguales a los del HTML pre-renderizado (shared/seo.ts es la única fuente).
 */
export function usePageMeta(path: string) {
  useEffect(() => {
    // Con un ancla (/#servicios) se respeta el desplazamiento del navegador.
    if (!window.location.hash) window.scrollTo(0, 0);
    const page = getPageSeo(path);
    if (!page) return;
    const url = `${SITE_URL}${page.path}`;
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", page.title);
    setMeta('meta[property="og:description"]', "content", page.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:type"]', "content", page.kind === "article" ? "article" : "website");
    setMeta('meta[property="og:image"]', "content", page.image || DEFAULT_OG_IMAGE);
    setMeta('meta[name="twitter:title"]', "content", page.title);
    setMeta('meta[name="twitter:description"]', "content", page.description);
  }, [path]);
}
