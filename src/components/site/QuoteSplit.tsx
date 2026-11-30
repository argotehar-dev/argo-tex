"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PhotoBlock } from "@/components/originkit/PhotoBlock";

const EASE = [0.16, 1, 0.3, 1] as const;

export function QuoteSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h2 className="text-4xl leading-[1.1] text-white sm:text-5xl">
          La solución de automatización{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            que tu negocio necesita
          </span>{" "}
          para llegar al nivel que quieres alcanzar.
        </h2>

        <div className="my-10 h-px w-full bg-white/10" />

        <p className="mb-6 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Por qué elegirnos ]
        </p>
        <blockquote className="text-xl leading-snug text-white sm:text-2xl">
          &ldquo;Entendemos tu negocio, decodificamos a tus clientes y
          convertimos cada conversación en una cita agendada.&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center gap-3">
          <PhotoBlock tone="mono" className="h-11 w-11 shrink-0 rounded-full" />
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-white/50">
            Equipo Argo-tex
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      >
        <PhotoBlock tone="cool" className="aspect-[4/5] w-full rounded-2xl" />
      </motion.div>
    </div>
  );
}
