"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PhotoBlock } from "@/components/originkit/PhotoBlock";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";

const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutUs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Sobre nosotros ]
        </p>
        <h2 className="text-4xl leading-[1.1] text-white sm:text-5xl">
          Creatividad valiente.{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            Marketing moderno.
          </span>{" "}
          Transformaciones de marca reales.
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-white/55">
          Un sistema completo de servicios diseñado para que tu negocio
          capte, atienda y agende sin fricción.
        </p>
        <div className="mt-8">
          <MagneticHoverButton href="#contacto" variant="light">
            Conoce al equipo
          </MagneticHoverButton>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        className="grid grid-cols-2 gap-4"
      >
        <PhotoBlock tone="cool" className="col-span-2 aspect-[16/10] rounded-2xl" />
        <PhotoBlock tone="warm" className="aspect-square rounded-2xl" />
        <PhotoBlock tone="mono" className="aspect-square rounded-2xl" />
      </motion.div>
    </div>
  );
}
