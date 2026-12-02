"use client";

import { motion, useInView, useReducedMotion, useTransform } from "framer-motion";
import { Check, Monitor, Smartphone } from "lucide-react";
import { useRef } from "react";
import { Spotlight } from "@/components/originkit/Spotlight";
import { GoogleCalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

const EASE = [0.16, 1, 0.3, 1] as const;

// progress 0 when the connector's top reaches 85% of viewport height, 1 when its bottom reaches 55%
function computeConnectorProgress(top: number, _bottom: number, height: number, vh: number) {
  return (vh * 0.85 - top) / (vh * 0.3 + height);
}

const DEMO_TAG =
  "inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.1em] text-white/60";

function useCardInView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return { ref, inView };
}

function CardFrame({
  index,
  title,
  description,
  offset,
  children,
}: {
  index: string;
  title: string;
  description: string;
  offset: string;
  children: React.ReactNode;
}) {
  const { ref, inView } = useCardInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32, rotateX: -6, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.75, ease: EASE }}
      style={{ transformPerspective: 1200 }}
      className={offset}
    >
      <Spotlight className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16] transition-colors duration-300 hover:border-[#3d3dff]/40">
        <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[radial-gradient(120%_120%_at_20%_0%,rgba(61,61,255,0.18),transparent_60%),linear-gradient(160deg,#13141f,#0a0b12)] p-6">
          {children}
        </div>
        <div className="flex flex-col gap-2 p-7 sm:p-8">
          <span className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-[#8b8dff]/70">
            {index}
          </span>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-white/65">{description}</p>
        </div>
      </Spotlight>
    </motion.div>
  );
}

function WebBuildMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reducedMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reducedMotion ? false : ({ opacity: 0, scaleX: 0 } as const),
    animate: inView ? { opacity: 1, scaleX: 1 } : {},
    transition: { duration: 0.4, delay, ease: "easeOut" as const },
    style: { transformOrigin: "left" as const },
  });

  return (
    <div ref={ref} className="relative flex w-full items-center justify-center">
      <span className={`absolute right-0 top-0 z-10 ${DEMO_TAG}`}>Demostración</span>
      <div className="w-full max-w-[230px] rounded-lg border border-white/10 bg-[#0a0b12] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
        <div className="mb-2.5 flex items-center gap-1.5 text-white/45">
          <Monitor className="h-3 w-3" />
          <span className="font-[family-name:var(--font-mono)] text-[0.55rem] uppercase tracking-wide">
            Web dental
          </span>
        </div>
        <motion.div {...reveal(0.05)} className="h-2.5 w-2/3 rounded-full bg-white/20" />
        <motion.div {...reveal(0.2)} className="mt-2 h-2 w-full rounded-full bg-white/[0.08]" />
        <motion.div {...reveal(0.32)} className="mt-1.5 h-2 w-5/6 rounded-full bg-white/[0.08]" />
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.5, ease: "easeOut" }}
          className="mt-3.5 inline-flex items-center rounded-full bg-[#3d3dff] px-3 py-1.5 text-[0.6rem] font-semibold text-white"
        >
          Agenda tu cita
        </motion.div>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16, x: 10 }}
        animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
        transition={{ duration: 0.45, delay: 0.62, ease: "easeOut" }}
        className="absolute -bottom-2 -right-1 w-[88px] rounded-lg border border-white/15 bg-[#111320] p-2 shadow-[0_16px_30px_-14px_rgba(0,0,0,0.8)]"
      >
        <div className="mb-1.5 flex items-center gap-1 text-white/45">
          <Smartphone className="h-2.5 w-2.5" />
        </div>
        <motion.div {...reveal(0.75)} className="h-1.5 w-full rounded-full bg-white/15" />
        <motion.div {...reveal(0.85)} className="mt-1 h-1.5 w-2/3 rounded-full bg-white/[0.08]" />
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.25, delay: 0.95, ease: "easeOut" }}
          className="mt-1.5 h-3 w-full rounded-full bg-[#3d3dff]"
        />
      </motion.div>
    </div>
  );
}

function WhatsAppAutoMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reducedMotion = useReducedMotion();

  return (
    <div ref={ref} className="relative w-full max-w-[230px]">
      <span className={`absolute right-0 top-0 z-10 ${DEMO_TAG}`}>Demostración</span>
      <div className="rounded-lg border border-white/10 bg-[#0a0b12] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
        <div className="mb-2.5 flex items-center gap-2 border-b border-white/10 pb-2.5">
          <WhatsAppIcon className="h-4 w-4" />
          <span className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-wide text-white/55">
            Agente Argo-tex
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
            className="w-[80%] rounded-lg rounded-bl-none bg-white/[0.08] px-2.5 py-1.5 text-[0.6rem] leading-snug text-white/70"
          >
            ¿Atienden sábados y qué precios manejan?
          </motion.div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.45, ease: "easeOut" }}
            className="ml-auto w-[80%] rounded-lg rounded-br-none bg-[#3d3dff] px-2.5 py-1.5 text-[0.6rem] leading-snug text-white"
          >
            Sí, de 8am a 1pm. Te respondo igual fuera de horario.
          </motion.div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.8, ease: "easeOut" }}
            className="w-[65%] rounded-lg rounded-bl-none bg-white/[0.08] px-2.5 py-1.5 text-[0.6rem] leading-snug text-white/70"
          >
            Perfecto, gracias
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function CalendarAutoMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reducedMotion = useReducedMotion();

  return (
    <div ref={ref} className="relative w-full max-w-[230px]">
      <span className={`absolute right-0 top-0 z-10 ${DEMO_TAG}`}>Demostración</span>
      <div className="rounded-lg border border-white/10 bg-[#0a0b12] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
        <div className="mb-2.5 flex items-center gap-2">
          <GoogleCalendarIcon className="h-5 w-5" />
          <span className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-wide text-white/55">
            martes 14
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {["9:00", "11:30"].map((t) => (
            <div key={t} className="flex items-center justify-between rounded bg-white/[0.05] px-2 py-1.5">
              <span className="font-[family-name:var(--font-mono)] text-[0.6rem] text-white/50">{t}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            </div>
          ))}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -12, scale: 0.9 }}
            animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
            className="flex items-center justify-between rounded bg-[#3d3dff]/15 px-2 py-1.5 ring-1 ring-[#3d3dff]/50"
          >
            <span className="font-[family-name:var(--font-mono)] text-[0.6rem] text-white">4:30</span>
            <Check className="h-3 w-3 text-[#8b8dff]" />
          </motion.div>
        </div>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.85 }}
          className="mt-2.5 font-[family-name:var(--font-mono)] text-[0.6rem] text-[#8b8dff]/80"
        >
          Cita confirmada
        </motion.div>
      </div>
    </div>
  );
}

function ConnectorLine() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollEdgeProgress(ref, computeConnectorProgress);
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      <svg
        viewBox="0 0 1000 420"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <motion.path
          d="M 165 70 C 330 70 330 210 500 210 C 670 210 670 350 835 350"
          fill="none"
          stroke="rgba(99,102,255,0.55)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
}

export function ShowcaseCards() {
  return (
    <div className="relative">
      <ConnectorLine />
      <div className="relative z-[1] flex flex-col gap-6 lg:grid lg:grid-cols-3 lg:items-start lg:gap-8">
        <CardFrame
          index="01"
          title="Tu página web"
          description="Una página pensada para que quien la visita termine escribiéndote o agendando, no solo mirando."
          offset="ml-0 lg:mt-0"
        >
          <WebBuildMock />
        </CardFrame>
        <CardFrame
          index="02"
          title="Asistente de WhatsApp"
          description="Responde preguntas sobre precios, horarios y disponibilidad, también fuera de horario."
          offset="ml-4 lg:mt-20"
        >
          <WhatsAppAutoMock />
        </CardFrame>
        <CardFrame
          index="03"
          title="Agenda automática"
          description="Las citas confirmadas se registran en tu Google Calendar."
          offset="ml-8 lg:mt-40"
        >
          <CalendarAutoMock />
        </CardFrame>
      </div>
    </div>
  );
}
