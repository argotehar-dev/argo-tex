"use client";

import { motion } from "framer-motion";
import { GradientText } from "@/components/originkit/GradientText";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { PhotoBlock } from "@/components/originkit/PhotoBlock";
import { GridFloor } from "@/components/site/GridFloor";
import { LightBeams } from "@/components/site/LightBeams";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

const TONES = ["cool", "warm", "mono", "cool"] as const;

export function HeroTunnel() {
  return (
    <section className="relative isolate overflow-hidden bg-[#07070d] px-6 pb-28 pt-20 sm:px-12 sm:pt-28">
      <LightBeams />
      <GridFloor />
      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center gap-3"
        >
          <div className="flex -space-x-2.5">
            {TONES.map((tone, i) => (
              <PhotoBlock
                key={i}
                tone={tone}
                className="h-7 w-7 rounded-full border-2 border-[#07070d]"
              />
            ))}
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-[0.15em] text-white/60">
            Respaldado por negocios que ya automatizan
          </span>
        </motion.div>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-[0.15em] text-white/70"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#6366ff] shadow-[0_0_8px_2px_rgba(99,102,255,0.7)]" />
          Automatización web + WhatsApp IA 24/7
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl text-[13vw] font-semibold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Tu negocio,{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            <GradientText>atendido 24/7</GradientText>
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-md text-base leading-relaxed text-white/55 sm:text-lg"
        >
          Una web que convierte visitas en clientes, un agente de WhatsApp que
          responde al instante y citas que se agendan solas en tu calendario.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticHoverButton href={WHATSAPP_LINK}>Agenda tu demo gratis</MagneticHoverButton>
          <MagneticHoverButton href="#contacto" variant="light">
            Déjanos tus datos
          </MagneticHoverButton>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-white/40"
        >
          Te respondemos con una propuesta en menos de 48 horas
        </motion.p>
      </div>
    </section>
  );
}
