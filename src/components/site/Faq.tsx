"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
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
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.4fr]">
      <div>
        <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#2927e4]/70">
          Preguntas frecuentes
        </p>
        <h2 className="text-4xl leading-[1.08] text-[#0a0a12] sm:text-5xl">
          Lo que nos preguntan{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#2927e4]">
            antes de empezar
          </span>
        </h2>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#0a0a12]/55">
          Si tu pregunta no está aquí, escríbenos y te respondemos directo
          por WhatsApp.
        </p>
      </div>

      <div className="divide-y divide-[#0a0a12]/10 border-t border-[#0a0a12]/10">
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
                <span
                  className={`text-lg font-medium transition-colors sm:text-xl ${
                    isOpen ? "text-[#2927e4]" : "text-[#0a0a12]"
                  }`}
                >
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className={`shrink-0 ${isOpen ? "text-[#2927e4]" : "text-[#0a0a12]/35"}`}
                >
                  <Plus className="h-5 w-5" strokeWidth={1.75} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#0a0a12]/55">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
