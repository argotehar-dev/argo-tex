"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Sparkles, Stethoscope, Wrench, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";

const EASE = [0.16, 1, 0.3, 1] as const;

const DEMOS: { title: string; icon: LucideIcon; accent: string }[] = [
  { title: "Clínica odontológica", icon: Stethoscope, accent: "#2927e4" },
  { title: "Centro de estética", icon: Sparkles, accent: "#6366ff" },
  { title: "Taller mecánico", icon: Wrench, accent: "#3d3dff" },
];

function DemoMock({ icon: Icon, accent }: { icon: LucideIcon; accent: string }) {
  return (
    <div className="absolute inset-5 flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_25px_50px_-15px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-1.5 border-b border-[#eef0ff] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
            style={{ background: accent }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="h-2.5 w-24 rounded-full bg-[#eceefa]" />
        </div>
        <div className="h-2 w-full rounded-full bg-[#f3f4fb]" />
        <div className="h-2 w-4/5 rounded-full bg-[#f3f4fb]" />
        <div className="mt-auto flex items-center justify-between rounded-xl bg-[#f7f8fd] px-3 py-2">
          <span className="h-2 w-16 rounded-full bg-[#dfe1f5]" />
          <span
            className="rounded-full px-3 py-1 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            Agendar
          </span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref}>
      <div className="mb-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
            [ Demostraciones ]
          </p>
          <h2 className="max-w-lg text-4xl leading-[1.08] text-white sm:text-5xl">
            Así se vería en tu negocio
          </h2>
        </div>
        <MagneticHoverButton href="#contacto" variant="light">
          Quiero una demo para mi clínica
        </MagneticHoverButton>
      </div>

      <p className="mb-10 text-xs uppercase tracking-[0.15em] text-white/40">
        Ejemplos ilustrativos. No corresponden a clientes reales.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {DEMOS.map((demo, i) => (
          <motion.a
            key={demo.title}
            href="#contacto"
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16]"
          >
            <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
              <DemoMock icon={demo.icon} accent={demo.accent} />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/10 to-transparent p-5 pt-10">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-white/60">
                  Demostración
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">{demo.title}</h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-[#3d3dff]">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
