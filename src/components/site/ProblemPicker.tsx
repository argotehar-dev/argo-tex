"use client";

import { useState } from "react";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

const PROBLEMS = [
  {
    n: "01",
    label: "Se me cruzan las citas",
    pain: "Se me cruzan o se me olvidan las citas.",
    solution: "Agenda automática",
    detail:
      "Cada cita confirmada entra sola a tu Google Calendar o tu Excel, sin que nadie la anote dos veces.",
    anchor: "#plataforma",
  },
  {
    n: "02",
    label: "No contesto de noche",
    pain: "No alcanzo a contestar el WhatsApp de noche o a mitad de consulta.",
    solution: "Atención instantánea en WhatsApp",
    detail:
      "Tu agente responde precios, horarios y disponibilidad en segundos, a cualquier hora.",
    anchor: "#plataforma",
  },
  {
    n: "03",
    label: "Mi web no convierte",
    pain: "Mi página web solo informa, nadie agenda desde ahí.",
    solution: "Web de alta conversión",
    detail:
      "Una página pensada para que quien la visita termine escribiéndote o agendando, no solo mirando.",
    anchor: "#plataforma",
  },
  {
    n: "04",
    label: "Anoto todo a mano",
    pain: "Anoto las citas a mano y pierdo tiempo pasándolas de un lado a otro.",
    solution: "Sincronización total",
    detail:
      "Una sola cita, reflejada al mismo tiempo en tu calendario, tu WhatsApp y tu base de clientes.",
    anchor: "#plataforma",
  },
];

export function ProblemPicker() {
  const [active, setActive] = useState(0);
  const current = PROBLEMS[active];

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {PROBLEMS.map((p, i) => (
          <button
            key={p.n}
            type="button"
            onClick={() => setActive(i)}
            className={`flex items-center gap-2 border px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
              i === active
                ? "border-[#0E0E0E] bg-[#0E0E0E] text-[#F4F3EF]"
                : "border-[#0E0E0E]/15 bg-white text-[#33322C] hover:border-[#0E0E0E]/40"
            }`}
          >
            <span
              className={`font-[family-name:var(--font-mono)] text-[0.65rem] ${
                i === active ? "text-[#F4F3EF]/50" : "text-[#8A897F]"
              }`}
            >
              {p.n}
            </span>
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-8 border border-[#0E0E0E]/10 bg-white p-8 shadow-[0_24px_48px_-32px_rgba(14,14,14,0.25)] sm:p-10">
        <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[1.05] tracking-tight text-[#0E0E0E] sm:text-3xl">
              {current.pain}
            </h3>
            <p className="mt-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8A897F]">
              Lo resolvemos con
            </p>
            <a
              href={current.anchor}
              className="mt-1 block w-fit text-base font-semibold text-[#0E0E0E] underline decoration-[#0E0E0E]/30 underline-offset-4 hover:decoration-[#0E0E0E]"
            >
              {current.solution}
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#53524C]">{current.detail}</p>
          </div>
          <div className="flex sm:justify-end">
            <MagneticHoverButton href={WHATSAPP_LINK}>Escríbenos sobre esto</MagneticHoverButton>
          </div>
        </div>
      </div>
    </div>
  );
}
