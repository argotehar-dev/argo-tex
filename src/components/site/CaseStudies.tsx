"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PhotoBlock } from "@/components/originkit/PhotoBlock";
import { Spotlight } from "@/components/originkit/Spotlight";

const EASE = [0.16, 1, 0.3, 1] as const;

function useCardInView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return { ref, inView };
}

function QuoteCard() {
  const { ref, inView } = useCardInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <Spotlight className="flex h-full flex-col justify-between gap-10 rounded-2xl bg-[#3d3dff] p-8">
        <blockquote className="text-xl leading-snug text-white">
          &ldquo;Su claridad estratégica y ejecución impecable nos pusieron en
          conversaciones que antes no lográbamos abrir.&rdquo;
        </blockquote>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-white/70">
            David Rivas, Clínica Dental Rivas
          </p>
          <a href="#contacto" className="mt-4 inline-block text-sm font-semibold text-white underline underline-offset-4">
            Ver proyectos →
          </a>
        </div>
      </Spotlight>
    </motion.div>
  );
}

function PhotoQuoteCard() {
  const { ref, inView } = useCardInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
      className="group relative overflow-hidden rounded-2xl"
    >
      <PhotoBlock tone="warm" className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7">
        <blockquote className="text-lg font-medium leading-snug text-white">
          &ldquo;Argo-tex nos hizo ver y responder como una clínica de
          referencia desde el primer día&rdquo;
        </blockquote>
        <p className="mt-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-white/60">
          Estética Bella Piel, Fundadora
        </p>
      </div>
    </motion.div>
  );
}

function StatsCard() {
  const { ref, inView } = useCardInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
    >
      <Spotlight className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#0d0e16] p-8">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-[#8b8dff]/70">
            Caso de estudio
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Reto: pasar de agenda en papel a un flujo digital sin perder la
            cercanía con el paciente, atendiendo también fuera de horario.
          </p>
        </div>
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-3xl font-semibold text-white">+48%</p>
            <p className="mt-1 text-xs text-white/50">citas agendadas por mes</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-white">-60%</p>
            <p className="mt-1 text-xs text-white/50">tiempo de respuesta</p>
          </div>
        </div>
        <a href="#contacto" className="text-sm font-semibold text-[#8b8dff] underline underline-offset-4">
          Ver proyectos →
        </a>
      </Spotlight>
    </motion.div>
  );
}

export function CaseStudies() {
  return (
    <div>
      <div className="mb-14 max-w-xl">
        <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Testimonios ]
        </p>
        <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">
          Confían en nosotros para convertir ideas{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            en resultados reales
          </span>
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <QuoteCard />
        <PhotoQuoteCard />
        <StatsCard />
      </div>
    </div>
  );
}
