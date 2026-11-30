"use client";

import { motion, useInView } from "framer-motion";
import { CalendarCheck2, Globe, MessagesSquare } from "lucide-react";
import { useRef } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

const FEATURES = [
  {
    icon: Globe,
    title: "Web de conversión",
    description:
      "Una página rápida y clara, diseñada para que cada visita termine escribiéndote o agendando una cita.",
  },
  {
    icon: MessagesSquare,
    title: "Agente de WhatsApp IA",
    description:
      "Responde precios, horarios y disponibilidad al instante, los 7 días de la semana, sin turnos ni esperas.",
  },
  {
    icon: CalendarCheck2,
    title: "Agendamiento automático",
    description:
      "Cada cita confirmada se registra sola en tu Google Calendar, sin hojas sueltas ni doble digitación.",
  },
];

function IconRelief({ icon: Icon }: { icon: typeof Globe }) {
  return (
    <div
      className="flex h-14 w-14 items-center justify-center rounded-2xl text-white"
      style={{
        background: "linear-gradient(155deg, #4d4dff, #2927e4)",
        boxShadow:
          "inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -6px 10px rgba(0,0,0,0.25), 0 16px 28px -14px rgba(41,39,228,0.55)",
      }}
    >
      <Icon className="h-6 w-6" strokeWidth={1.75} />
    </div>
  );
}

export function CoreFeatures() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {FEATURES.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
          className="flex flex-col gap-5 rounded-2xl border border-[#0a0a12]/8 bg-[#f7f7fb] p-8 shadow-[0_1px_0_rgba(10,10,18,0.04)]"
        >
          <IconRelief icon={f.icon} />
          <h3 className="text-xl font-semibold text-[#0a0a12]">{f.title}</h3>
          <p className="text-sm leading-relaxed text-[#0a0a12]/55">{f.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
