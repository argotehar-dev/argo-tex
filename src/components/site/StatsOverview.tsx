"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { RollingCounter } from "@/components/originkit/RollingCounter";

const EASE = [0.16, 1, 0.3, 1] as const;

const STATS = [
  { target: 38, suffix: "", label: "Negocios automatizados" },
  { target: 12, suffix: "+", label: "Rubros atendidos" },
  { target: 940, suffix: "", label: "Citas agendadas al mes" },
  { target: 24, suffix: "/7", label: "Cobertura del agente IA" },
];

export function StatsOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref}>
      <p className="mb-10 text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
        [ Resumen de desempeño ]
      </p>
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, ease: EASE }}
        className="grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-4 sm:divide-y-0"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <RollingCounter
              target={stat.target}
              suffix={stat.suffix}
              className="text-4xl text-white sm:text-5xl"
            />
            <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.15em] text-white/45">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
