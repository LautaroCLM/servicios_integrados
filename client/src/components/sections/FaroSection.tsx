import { ArrowRight } from "lucide-react";

const TRAINING_SPLIT = [
  ["70%", "Ejecución en campo"],
  ["20%", "Entrenamiento práctico"],
  ["10%", "Teoría esencial"],
] as const;

/**
 * Resumen del Método Líder FARO para la portada.
 * El programa completo (origen, pilares y fotos) está en FaroProgram, dentro de
 * /confiabilidad-industrial/.
 */
export function FaroSection() {
  return (
    <section id="metodo-faro" className="bg-[#1b2a32] px-5 py-20 text-[#fff7ee] md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="orange-dot eyebrow text-[#fff7ee]/80">Programa exclusivo</p>
          <h2 className="headline mt-5 text-[clamp(2.1rem,5.5vw,5rem)]">
            Método <span className="whitespace-nowrap text-[#a78bfa]">Líder FARO.</span>
          </h2>
          <p className="mt-6 max-w-[540px] text-base leading-7 text-[#fff7ee]/85 md:text-lg">
            Los resultados no se logran en una sala de reuniones. Se construyen donde ocurre la operación: en la planta.
          </p>
          <p className="mt-3 max-w-[540px] text-base leading-7 text-[#fff7ee]/75">
            Entrenamiento para supervisores, líderes y operadores de línea en manufactura y mantenimiento.
          </p>

          <dl className="mt-8 grid max-w-[540px] grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {TRAINING_SPLIT.map(([value, label]) => (
              <div key={value} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm leading-5 text-[#fff7ee]/75">{label}</dt>
                <dd className="font-display text-3xl font-bold text-[#a78bfa] md:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>

          <a href="/confiabilidad-industrial/#metodo-faro" className="outline-button mt-8">
            Conocer el programa <ArrowRight size={17} />
          </a>
        </div>

        <img
          src="/images/foto1.webp"
          width={1280}
          height={960}
          alt="Entrenamiento del Método Líder FARO frente al pizarrón con personal de planta"
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] h-auto w-full rounded-xl object-cover"
        />
      </div>
    </section>
  );
}
