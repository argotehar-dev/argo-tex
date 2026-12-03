"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Globe, MessageCircleOff } from "lucide-react";
import { useState } from "react";
import { SpotlightOverlay, useSpotlight } from "@/components/site/Spotlight";

const TABS = [
  {
    id: "whatsapp",
    number: "01",
    label: "Chats de WhatsApp sin responder",
    icon: MessageCircleOff,
    body:
      "Cada mensaje que tarda horas en respuesta es un cliente que ya escribió a otro negocio. Nuestro agente de WhatsApp responde precios, horarios y disponibilidad al instante, también de madrugada.",
    points: ["Respuesta en menos de 5 segundos", "Atiende fuera de horario", "Nunca deja un mensaje sin leer"],
  },
  {
    id: "agenda",
    number: "02",
    label: "Citas agendadas a mano y cruces de horario",
    icon: Calendar,
    body:
      "Una libreta o un chat no evita que dos personas reserven la misma hora. Cada cita confirmada por el agente se escribe directo en tu Google Calendar, sin cruces ni dobles reservas.",
    points: ["Sincronizado con tu calendario real", "Confirmación automática al cliente", "Cero dobles reservas"],
  },
  {
    id: "web",
    number: "03",
    label: "Web con visitas que no agendan",
    icon: Globe,
    body:
      "Tráfico que entra y se va sin dejar nada es presupuesto perdido. Diseñamos cada página para que el siguiente paso —escribir o agendar— esté siempre a un clic, no escondido.",
    points: ["Llamados a la acción en cada sección", "Carga rápida, pensada para móvil", "Conectada a tu agente de WhatsApp"],
  },
];

function ProblemTabButton({
  tab,
  isActive,
  onSelect,
}: {
  tab: (typeof TABS)[number];
  isActive: boolean;
  onSelect: () => void;
}) {
  const { ref, onMouseMove } = useSpotlight<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      onMouseMove={onMouseMove}
      className={`group relative flex items-start gap-3 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${
        isActive ? "border-[#3d3dff]/50 bg-white/[0.06]" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
      }`}
    >
      <SpotlightOverlay />
      <span
        className={`font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide ${
          isActive ? "text-[#8b8dff]" : "text-white/35"
        }`}
      >
        {tab.number}
      </span>
      <span className={`text-sm font-medium leading-snug ${isActive ? "text-white" : "text-white/60"}`}>
        {tab.label}
      </span>
    </button>
  );
}

export function ProblemSelector() {
  const [active, setActive] = useState(0);
  const current = TABS[active];

  return (
    <div className="mx-auto max-w-[1300px]">
      <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
        [ Problemas ]
      </p>
      <h2 className="mb-12 max-w-2xl text-4xl leading-[1.08] text-white sm:text-5xl">Empieza por tu problema</h2>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-2">
          {TABS.map((tab, i) => (
            <ProblemTabButton key={tab.id} tab={tab} isActive={active === i} onSelect={() => setActive(i)} />
          ))}
        </div>

        <div className="relative min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
                <current.icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <p className="max-w-md text-lg leading-relaxed text-white/80">{current.body}</p>
              <ul className="mt-auto flex flex-col gap-2.5 border-t border-white/10 pt-6">
                {current.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-white/60">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366ff]" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
