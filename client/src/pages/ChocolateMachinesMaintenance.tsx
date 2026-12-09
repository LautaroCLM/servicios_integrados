import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cog,
  Droplets,
  Layers,
  MessageSquare,
  Phone,
  RotateCcw,
  Snowflake,
  Thermometer,
  Wrench,
} from "lucide-react";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageFaq, RelatedLinks } from "@/components/seo/PageExtras";

const PATH = "/mantenimiento-maquinas-chocolate/";

const EQUIPMENT = [
  {
    icon: Thermometer,
    title: "Templadoras y Dosificadoras",
    text: "Mantenimiento del control térmico y de cristalización, bombas de masa, sinfines, sellos y transmisiones de templadoras continuas y dosificadoras automáticas.",
  },
  {
    icon: Droplets,
    title: "Bañadoras y Cobertura",
    text: "Puesta a punto de bañadoras: cortina de cobertura, sopladores, bandas, bombas y recirculación de chocolate, para un baño parejo y sin desperdicio.",
  },
  {
    icon: Snowflake,
    title: "Túneles de Frío",
    text: "Mantenimiento mecánico de túneles de enfriamiento y del frío asociado al proceso, en coordinación con nuestro servicio de refrigeración industrial.",
  },
  {
    icon: RotateCcw,
    title: "Concas, Mezcladores y Refinadores",
    text: "Intervención en concas, mezcladores, prerrefinadores y refinadores: rodamientos, reductores, ejes, paletas y sistemas de calefacción de masa.",
  },
  {
    icon: Layers,
    title: "Termos, Silos y Tanques",
    text: "Mantenimiento y fabricación de termos, silos y tanques de almacenamiento de masa en acero inoxidable, con sus cañerías sanitarias y bombas.",
  },
  {
    icon: Cog,
    title: "Moldeo, Armado y Envasado",
    text: "Líneas de moldeo, armadoras de sándwiches y equipos de envasado: alineaciones, calibraciones, cambio de transmisiones y ajuste de sincronismo.",
  },
];

export default function ChocolateMachinesMaintenance() {
  usePageMeta(PATH);

  return (
    <div className="min-h-screen bg-[#10181d] text-[#fff7ee] selection:bg-[#6d28d9] selection:text-white flex flex-col justify-between">
      <Header />

      <main id="contenido" tabIndex={-1} className="pt-28 outline-none md:pt-36">
        <section className="relative px-5 pb-16 md:px-10 md:pb-24">
          <div className="mx-auto max-w-[1600px]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a78bfa] mb-6">
              <Link href="/" className="hover:underline flex items-center gap-1">
                <ArrowLeft size={13} /> Inicio
              </Link>
              <span>/</span>
              <span>Servicios Industriales</span>
              <span>/</span>
              <span className="text-white/80">Máquinas de Chocolate</span>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 items-center">
              <div>
                <span className="orange-dot eyebrow text-[#fff7ee]/80">Especialización de Más de 30 Años</span>
                <h1 className="headline mt-4 text-[clamp(2.1rem,5.5vw,5.2rem)] leading-tight text-white">
                  Mantenimiento de Máquinas y{" "}
                  <span className="text-[#7c3aed]">Líneas de Chocolate.</span>
                </h1>
                <p className="mt-6 text-base leading-relaxed text-[#fff7ee]/85 sm:text-lg max-w-2xl">
                  En <strong>Servicios Integrados</strong> realizamos mantenimiento, reparación, calibración y puesta a punto de
                  templadoras, bañadoras, concas, dosificadoras, túneles de frío y líneas de moldeo para plantas de chocolates,
                  conitos, alfajores y golosinas.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="/#contacto" className="safety-button inline-flex items-center gap-2">
                    Solicitar Servicio <ArrowUpRight size={17} />
                  </a>
                  <a
                    href="https://wa.me/5491140705211?text=Hola%20Servicios%20Integrados,%20quisiera%20consultar%20por%20mantenimiento%20de%20m%C3%A1quinas%20de%20chocolate."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="outline-button inline-flex items-center gap-2 text-[#fff7ee]"
                  >
                    <MessageSquare size={17} className="text-[#a78bfa]" /> WhatsApp Directo
                  </a>
                </div>
              </div>

<div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { src: "/img/chocolate1.webp", alt: "Concas, bañadoras y líneas de moldeo de chocolate y conitos" },
                  { src: "/img/chocolate3.webp", alt: "Bañadora de chocolate y túnel de frío" },
                  { src: "/img/chocolate5.webp", alt: "Templadora y dosificadora automática de chocolate" },
                ].map((photo) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    width={290}
                    height={386}
                    loading="eager"
                    decoding="async"
                    className="aspect-[3/4] w-full rounded-xl border border-white/15 object-cover shadow-xl"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#162229] px-5 py-20 md:px-10 md:py-28 border-y border-white/10">
          <div className="mx-auto max-w-[1600px]">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#a78bfa]">Equipos que atendemos</span>
              <h2 className="headline mt-3 text-3xl font-extrabold sm:text-4xl text-white">
                Mantenimiento de equipos de elaboración de chocolate
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#fff7ee]/75">
                En una línea de chocolate, una falla en la templadora o en la bañadora detiene todo lo que viene después.
                Por eso trabajamos sobre cada equipo de la línea, desde el refinado de la masa hasta el moldeo y el envasado.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {EQUIPMENT.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/10 bg-[#10181d]/80 p-6 shadow-md transition-all hover:border-[#a78bfa]/40"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#6d28d9]/20 text-[#a78bfa] mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#fff7ee]/70 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1600px] grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#a78bfa]">Cómo trabajamos</span>
              <h2 className="headline mt-3 text-3xl font-extrabold sm:text-4xl text-white">
                Preventivo, correctivo y overhaul en líneas de chocolate
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#fff7ee]/80">
                Combinamos planes preventivos programados con las ventanas de producción, atención de fallas y overhaul
                completo de equipos. Cada intervención termina con un informe técnico y recomendaciones para el plan de
                mantenimiento.
              </p>
              <ul className="mt-6 space-y-3 text-xs sm:text-sm text-[#fff7ee]/85">
                {[
                  "Diagnóstico de fallas y visita técnica en planta.",
                  "Plan preventivo por equipo, coordinado con limpieza y producción.",
                  "Overhaul: desarme, medición, recuperación o reemplazo de piezas, rearmado y prueba.",
                  "Alineaciones, calibraciones y puesta a punto de sincronismos.",
                  "Lubricantes de grado alimenticio en zonas con posible contacto con el producto.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={17} className="text-[#7c3aed] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#a78bfa]/30 bg-gradient-to-br from-[#6d28d9]/20 via-[#10181d] to-[#162229] p-8 sm:p-10 shadow-xl">
              <div className="flex items-start gap-3">
                <Wrench size={22} className="text-[#a78bfa] shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Repuestos sin esperar importaciones</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#fff7ee]/80">
                    Muchas máquinas de chocolate son importadas y sus repuestos tardan. Con nuestro{" "}
                    <Link href="/torneria-mecanizado/" className="text-[#a78bfa] underline hover:text-white font-semibold">
                      taller de tornería y mecanizado 24 hs
                    </Link>{" "}
                    fabricamos o recuperamos piezas según muestra o plano, también en acero inoxidable.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/mantenimiento-hornos-industriales/"
                  className="inline-flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#a78bfa] transition-colors"
                >
                  <span>Hornos de Obleas</span>
                  <ArrowRight size={14} className="text-[#a78bfa]" />
                </Link>
                <Link
                  href="/fabricacion-acero-inoxidable/"
                  className="inline-flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#a78bfa] transition-colors"
                >
                  <span>Acero Inoxidable</span>
                  <ArrowRight size={14} className="text-[#a78bfa]" />
                </Link>
                <Link
                  href="/refrigeracion-industrial/"
                  className="inline-flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#a78bfa] transition-colors sm:col-span-2"
                >
                  <span>Refrigeración Industrial</span>
                  <ArrowRight size={14} className="text-[#a78bfa]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <PageFaq path={PATH} />
        <RelatedLinks path={PATH} />

        <section className="bg-[#6d28d9] px-5 py-16 md:px-10 md:py-20 text-white">
          <div className="mx-auto max-w-[1400px] flex flex-col items-center justify-between gap-8 md:flex-row text-center md:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#fff7ee]/80">
                Atención para Líneas de Chocolate
              </span>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                ¿Tiene una templadora o bañadora con problemas?
              </h2>
              <p className="mt-2 text-sm text-[#fff7ee]/90 max-w-xl">
                Coordine una visita técnica para evaluar el equipo y programar el servicio sin afectar sus compromisos de entrega.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/#contacto"
                className="inline-flex items-center gap-2 rounded-lg bg-[#10181d] px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-black transition-colors"
              >
                Formulario de Contacto <ArrowUpRight size={16} />
              </a>
              <a
                href="https://wa.me/5491140705211?text=Hola%20Servicios%20Integrados,%20quisiera%20solicitar%20servicio%20para%20m%C3%A1quinas%20de%20chocolate."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#10181d] transition-all"
              >
                <Phone size={16} /> WhatsApp: 11 4070-5211
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
