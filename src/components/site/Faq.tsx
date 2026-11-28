"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    q: "¿Cuánto cuesta tener mi web y mi agente de WhatsApp funcionando?",
    a: "Cada negocio es distinto, así que preferimos no dar un precio genérico. Cuéntanos qué necesitas y te respondemos con una propuesta de alcance e inversión en menos de 48 horas, sin compromiso.",
  },
  {
    q: "¿Necesito tener WhatsApp Business o alguna cuenta especial?",
    a: "Conectamos tu agente al número que ya usas hoy. Si todavía no tienes WhatsApp Business, te ayudamos a configurarlo como parte del proyecto.",
  },
  {
    q: "¿Cuánto tiempo toma tener todo listo?",
    a: "Depende del alcance de tu web y de cuántos flujos necesite tu agente, pero la mayoría de negocios quedan en línea y atendiendo en pocas semanas.",
  },
  {
    q: "¿Hay contratos largos o permanencia obligatoria?",
    a: "No. Trabajamos por proyecto y, si quieres acompañamiento continuo, por un plan mensual sin letra pequeña ni permanencia forzada.",
  },
  {
    q: "Mis citas ya están en Excel, ¿tengo que cambiar todo?",
    a: "No. Tu agenda queda sincronizada con Excel o Google Calendar, lo que ya estés usando hoy en tu negocio.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: "Seguimos disponibles para ajustes, soporte y nuevas fases. No desaparecemos una vez tu web y tu agente quedan funcionando.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#0E0E0E]/10 border-t border-[#0E0E0E]/10">
      {QUESTIONS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-[family-name:var(--font-display)] text-lg uppercase tracking-tight text-[#0E0E0E] sm:text-xl">
                {item.q}
              </span>
              <span
                className={`shrink-0 font-[family-name:var(--font-mono)] text-xl text-[#8A897F] transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0">
                <p className="max-w-2xl text-sm leading-relaxed text-[#53524C]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
