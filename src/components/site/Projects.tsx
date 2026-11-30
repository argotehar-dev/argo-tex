"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { PhotoBlock } from "@/components/originkit/PhotoBlock";

const EASE = [0.16, 1, 0.3, 1] as const;

const PROJECTS = [
  { title: "Clínica Dental Rivas", tag: "Web + Agente IA", tone: "mono" as const },
  { title: "Estética Bella Piel", tag: "Agendamiento automático", tone: "cool" as const },
  { title: "Taller Mecánico Rueda", tag: "Landing de conversión", tone: "warm" as const },
];

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref}>
      <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
            [ Nuestros proyectos ]
          </p>
          <h2 className="max-w-lg text-4xl leading-[1.08] text-white sm:text-5xl">
            Proyectos que{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal">
              marcaron la diferencia
            </span>
          </h2>
        </div>
        <MagneticHoverButton href="#contacto" variant="light">
          Ver todos los casos
        </MagneticHoverButton>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <motion.a
            key={project.title}
            href="#contacto"
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
          >
            <PhotoBlock tone={project.tone} className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-white/60">
                  {project.tag}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">{project.title}</h3>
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
