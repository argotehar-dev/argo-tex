const STEPS = [
  {
    n: "01",
    title: "Diagnóstico",
    copy: "Entendemos tu negocio, tus pacientes o clientes y en qué momento se te están yendo.",
    deliverable: "Alcance claro y una propuesta con tiempos e inversión.",
  },
  {
    n: "02",
    title: "Diseño y mensaje",
    copy: "Definimos la estructura de tu web y lo que tu agente de WhatsApp debe responder.",
    deliverable: "Un diseño que revisas y apruebas antes de construir.",
  },
  {
    n: "03",
    title: "Construcción",
    copy: "Programamos tu web y conectamos tu agente con tu WhatsApp y tu agenda.",
    deliverable: "Una versión funcional para probar antes de publicar.",
  },
  {
    n: "04",
    title: "Lanzamiento",
    copy: "Publicamos tu web y activamos el agente en tu número de WhatsApp Business.",
    deliverable: "Tu negocio en línea, atendiendo desde el primer día.",
  },
  {
    n: "05",
    title: "Acompañamiento",
    copy: "Ajustamos mensajes y flujos con los datos reales de tus primeras semanas.",
    deliverable: "Mejoras continuas, sin contratos de permanencia.",
  },
];

export function Process() {
  return (
    <div className="grid grid-cols-1 gap-0 sm:grid-cols-5">
      {STEPS.map((step, i) => (
        <div
          key={step.n}
          className={`flex flex-col gap-4 border-t border-[#0E0E0E]/10 px-1 py-8 sm:border-l sm:border-t-0 sm:px-6 ${
            i === 0 ? "sm:border-l-0" : ""
          }`}
        >
          <span className="font-[family-name:var(--font-mono)] text-xs text-[#8A897F]">{step.n}</span>
          <h3 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-tight text-[#0E0E0E]">
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#53524C]">{step.copy}</p>
          <div className="mt-auto pt-2">
            <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.15em] text-[#8A897F]">
              Entregable
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#33322C]">{step.deliverable}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
