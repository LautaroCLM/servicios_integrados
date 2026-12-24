const METHODOLOGY_GROUPS = [
  {
    title: "Diagnóstico",
    items: [
      "Diagnóstico técnico",
      "Análisis de criticidad de equipos",
      "Análisis de falla y búsqueda de causa raíz",
    ],
  },
  {
    title: "Cuidado de equipos",
    items: [
      "Mantenimiento LIL: limpieza, inspección y lubricación",
      "Detección, contención y eliminación de fuentes de contaminación",
      "Soporte en pre-auditorías de calidad y seguridad",
    ],
  },
  {
    title: "Mejora continua",
    items: [
      "Concepto de cero pérdidas",
      "Productividad en equipos y líneas",
      "Ejecución de casos de mejora (Kaizen)",
    ],
  },
  {
    title: "Personas y gestión",
    items: [
      "Entrenamiento en mantenimiento",
      "Entrenamiento en la operación",
      "Soporte técnico en finanzas y presupuestos",
    ],
  },
];

export function MethodologySection() {
  return (
    <section id="metodologia" className="bg-[#10181d] px-5 py-20 text-[#fff7ee] md:px-10 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <h2 className="headline text-[clamp(2.1rem,5vw,4.6rem)]">
            Metodología y <span className="text-[#a78bfa]">herramientas.</span>
          </h2>
          <p className="max-w-[620px] text-base leading-7 text-[#fff7ee]/75 md:text-lg">
            Herramientas probadas en planta, adaptadas a la realidad de cada empresa, para asegurar la confiabilidad, eliminar pérdidas y sostener las mejoras en el tiempo.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_GROUPS.map((group) => (
            <div key={group.title} className="border-t border-[#a78bfa]/50 pt-5">
              <h3 className="font-display text-lg font-bold">{group.title}</h3>
              <ul className="mt-3 space-y-2.5 text-[0.95rem] leading-6 text-[#fff7ee]/80">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
