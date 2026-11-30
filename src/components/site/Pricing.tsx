"use client";

import { motion, useInView } from "framer-motion";
import { Check, Pause, RefreshCcw } from "lucide-react";
import { useRef, useState } from "react";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";

const EASE = [0.16, 1, 0.3, 1] as const;

const FEATURES = [
  "Web de conversión a medida",
  "Agente de WhatsApp con IA",
  "Agendamiento automático",
  "Recordatorios anti-inasistencia",
  "Soporte y ajustes continuos",
];

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [annual, setAnnual] = useState(false);

  return (
    <div ref={ref} className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1fr]">
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Plan mensual ]
        </p>
        <h2 className="max-w-md text-4xl leading-[1.08] text-white sm:text-5xl">
          Hecho para negocios con una{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            meta clara
          </span>
        </h2>
        <p className="mt-6 max-w-sm text-base leading-relaxed text-white/55">
          Traducimos tu visión en un sistema que trabaja por ti todos los
          días del año.
        </p>
        <div className="mt-8">
          <MagneticHoverButton href="#contacto" variant="light">
            Contáctanos
          </MagneticHoverButton>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      >
        <div className="rounded-2xl bg-white p-8 text-[#0a0a12] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
          <div className="mb-6 flex items-center gap-2 rounded-full bg-[#0a0a12]/5 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`flex-1 rounded-full px-4 py-2 transition-colors ${
                !annual ? "bg-[#0a0a12] text-white" : "text-[#0a0a12]/50"
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`flex-1 rounded-full px-4 py-2 transition-colors ${
                annual ? "bg-[#0a0a12] text-white" : "text-[#0a0a12]/50"
              }`}
            >
              Anual
            </button>
          </div>

          <p className="mb-4 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-[#0a0a12]/40">
            [ Qué incluye ]
          </p>
          <ul className="mb-8 flex flex-col gap-3">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-[#0a0a12]/75">
                <Check className="h-4 w-4 shrink-0 text-[#3d3dff]" strokeWidth={2} />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mb-6 flex items-end gap-2">
            <span className="text-5xl font-semibold tracking-tight">
              {annual ? "$1,100" : "$1,400"}
            </span>
            <span className="pb-1.5 text-sm text-[#0a0a12]/45">
              / {annual ? "mes, facturado anual" : "mes"}
            </span>
          </div>

          <MagneticHoverButton href="#contacto" className="w-full justify-center">
            Comenzar
          </MagneticHoverButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0d0e16] p-6">
            <Pause className="mb-3 h-5 w-5 text-[#8b8dff]" strokeWidth={1.75} />
            <p className="text-sm font-semibold text-white">Pausa cuando quieras</p>
            <p className="mt-1 text-xs leading-relaxed text-white/50">
              Pausa tu plan en cualquier momento, sin complicaciones.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0d0e16] p-6">
            <RefreshCcw className="mb-3 h-5 w-5 text-[#8b8dff]" strokeWidth={1.75} />
            <p className="text-sm font-semibold text-white">Pruébalo una semana</p>
            <p className="mt-1 text-xs leading-relaxed text-white/50">
              ¿Cambiaste de opinión? Te devolvemos el 100%, sin vueltas.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
