import { ArrowRight, CircleHelp } from "lucide-react";
import { ARTICLES } from "@shared/seo";
import { FAQ_DATA } from "@/data/faqData";

const FEATURED_ARTICLES = [
  "/blog/mantenimiento-preventivo-industrial/",
  "/blog/overhaul-industrial/",
  "/blog/paradas-de-planta-industriales/",
];

/**
 * Preguntas frecuentes visibles en la portada (las mismas que usa el chat de respuestas
 * automáticas y el JSON-LD FAQPage) y acceso a los artículos del blog.
 */
export function HomeFaqSection() {
  const articles = ARTICLES.filter((article) => FEATURED_ARTICLES.includes(article.path));

  return (
    <section id="preguntas-frecuentes" className="bg-[#162229] px-5 py-24 text-[#fff7ee] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-3xl">
          <p className="orange-dot eyebrow text-[#fff7ee]/80">Preguntas frecuentes</p>
          <h2 className="headline mt-4 text-[clamp(2rem,4.5vw,4.2rem)]">Lo que más nos consultan.</h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {FAQ_DATA.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-xl border border-white/10 bg-white/[0.04] p-5 open:border-[#a78bfa]/50 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-base font-bold text-white sm:text-lg">
                <span className="flex items-start gap-3">
                  <CircleHelp size={18} className="mt-1 shrink-0 text-[#a78bfa]" />
                  {faq.question}
                </span>
                <span className="mt-1 text-[#a78bfa] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 pl-[30px] text-sm leading-relaxed text-[#fff7ee]/80">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-[#a78bfa]">Blog técnico</p>
            <h2 className="headline mt-3 text-[clamp(1.7rem,3.5vw,3rem)]">Guías de mantenimiento para planta.</h2>
          </div>
          <a
            href="/blog/"
            className="inline-flex min-h-11 items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#a78bfa] hover:text-white"
          >
            Ver todos los artículos <ArrowRight size={14} />
          </a>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <a
              key={article.path}
              href={article.path}
              className="group flex flex-col rounded-xl border border-white/10 bg-[#10181d] p-6 transition-colors hover:border-[#a78bfa]/60"
            >
              <span className="font-display text-lg font-bold text-white">{article.label}</span>
              <span className="mt-2 text-sm leading-relaxed text-[#fff7ee]/70">{article.description}</span>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#a78bfa] group-hover:text-white">
                Leer artículo <ArrowRight size={13} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
