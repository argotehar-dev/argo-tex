"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { LiquidHeadline } from "@/components/site/LiquidHeadline";

const EASE = [0.16, 1, 0.3, 1] as const;

const STAGES = [
  {
    number: "01",
    title: "Diagnóstico",
    description: "Revisamos cómo llegan hoy tus clientes y dónde se están perdiendo.",
    deliverable: "Entregable: mapa de tu flujo actual y oportunidades.",
  },
  {
    number: "02",
    title: "Diseño y Flujo",
    description: "Diseñamos tu web y el guion de conversación de tu agente de WhatsApp.",
    deliverable: "Entregable: maqueta de la web y flujo de conversación.",
  },
  {
    number: "03",
    title: "Integración IA",
    description: "Conectamos el agente a tu WhatsApp y tu calendario, y lo entrenamos con tu información.",
    deliverable: "Entregable: agente activo, conectado a tu calendario.",
  },
  {
    number: "04",
    title: "Lanzamiento en 14 días",
    description: "Publicamos tu web y activamos el agente en producción.",
    deliverable: "Entregable: web y agente en vivo, atendiendo clientes.",
  },
];

function Stage({ stage, index }: { stage: (typeof STAGES)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.06 }}
      className="relative flex flex-col gap-3 border-t border-white/10 py-8 sm:flex-row sm:items-start sm:gap-8"
    >
      <span className="font-[family-name:var(--font-mono)] text-sm text-[#8b8dff]/70 sm:w-12">{stage.number}</span>
      <div className="flex-1">
        <h3 className="text-xl font-semibold text-white sm:text-2xl">{stage.title}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">{stage.description}</p>
        <p className="mt-3 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.12em] text-white/35">
          {stage.deliverable}
        </p>
      </div>
    </motion.div>
  );
}

export function Proceso() {
  return (
    <div className="mx-auto max-w-[1300px]">
      <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
        [ Proceso ]
      </p>
      <LiquidHeadline className="mb-10 max-w-2xl text-4xl leading-[1.08] text-white sm:text-5xl">
        Cuatro etapas,{" "}
        <span className="font-[family-name:var(--font-serif)] italic font-normal">14 días</span>
      </LiquidHeadline>
      <div className="border-b border-white/10">
        {STAGES.map((stage, i) => (
          <Stage key={stage.number} stage={stage} index={i} />
        ))}
      </div>
    </div>
  );
}
