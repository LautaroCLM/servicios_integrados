import { ArrowRight, CircleHelp } from "lucide-react";
import { Link } from "wouter";
import { ARTICLE_SECTIONS, PAGE_FAQS, RELATED_LINKS } from "@shared/pageContent";
import { getPageSeo, normalizePath } from "@shared/seo";

const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} de ${MONTHS[month - 1]} de ${year}`;
}

/** Preguntas frecuentes visibles de la página (las mismas que el JSON-LD FAQPage). */
export function PageFaq({ path, tone = "dark" }: { path: string; tone?: "dark" | "embedded" }) {
  const faqs = PAGE_FAQS[normalizePath(path)];
  if (!faqs || faqs.length === 0) return null;
  const isArticle = getPageSeo(path)?.kind === "article";

  const content = (
    <>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a78bfa]">
        <CircleHelp size={14} /> Preguntas frecuentes
      </div>
      <h2 className="headline mt-3 text-2xl font-extrabold text-white sm:text-3xl">
        {isArticle ? "Preguntas frecuentes sobre este tema" : "Dudas habituales sobre este servicio"}
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-white sm:text-lg">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#fff7ee]/80">{faq.answer}</p>
          </div>
        ))}
      </div>
    </>
  );

  if (tone === "embedded") return <div className="mt-12">{content}</div>;

  return (
    <section className="border-t border-white/10 px-5 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1600px]">{content}</div>
    </section>
  );
}

/** Enlaces internos a servicios y artículos relacionados. */
export function RelatedLinks({ path, tone = "dark" }: { path: string; tone?: "dark" | "embedded" }) {
  const links = (RELATED_LINKS[normalizePath(path)] || [])
    .map((href) => getPageSeo(href))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));
  if (links.length === 0) return null;

  const content = (
    <>
      <span className="text-xs font-bold uppercase tracking-widest text-[#a78bfa]">Para seguir leyendo</span>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {links.map((page) => (
          <Link
            key={page.path}
            href={page.path}
            className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#10181d]/70 p-5 transition-colors hover:border-[#a78bfa]/60"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#a78bfa]">
              {page.kind === "article" ? "Artículo técnico" : "Servicio"}
            </span>
            <span className="mt-2 font-display text-base font-bold text-white">{page.label}</span>
            <span className="mt-2 text-xs leading-relaxed text-[#fff7ee]/70">{page.description}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#a78bfa] group-hover:text-white">
              Ver {page.kind === "article" ? "artículo" : "servicio"} <ArrowRight size={13} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );

  if (tone === "embedded") return <div className="mt-12">{content}</div>;

  return (
    <section className="bg-[#162229] px-5 py-16 md:px-10 md:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1600px]">{content}</div>
    </section>
  );
}

/** Fechas de publicación y actualización de un artículo. */
export function ArticleDates({ path }: { path: string }) {
  const page = getPageSeo(path);
  if (!page?.datePublished) return null;
  return (
    <span>
      Publicado el <time dateTime={page.datePublished}>{formatDate(page.datePublished)}</time>
      {page.dateModified && page.dateModified !== page.datePublished && (
        <>
          {" "}· Actualizado el <time dateTime={page.dateModified}>{formatDate(page.dateModified)}</time>
        </>
      )}
    </span>
  );
}

/** Sección adicional del artículo aplicada a plantas de alimentos. */
export function ArticleExtraSection({ path }: { path: string }) {
  const section = ARTICLE_SECTIONS[normalizePath(path)];
  if (!section) return null;
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-white mb-3">{section.heading}</h2>
      {section.paragraphs.map((text, index) => (
        <p key={index} className={index > 0 ? "mt-3" : undefined}>
          {text}
        </p>
      ))}
      {section.bullets && (
        <ul className="mt-4 list-disc pl-5 space-y-2 text-[#fff7ee]/80">
          {section.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
