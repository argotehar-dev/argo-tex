"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, MousePointerClick } from "lucide-react";
import { useRef } from "react";
import { Spotlight } from "@/components/originkit/Spotlight";
import { GoogleCalendarIcon, WhatsAppIcon } from "@/components/site/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

function useCardInView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return { ref, inView };
}

function CardFrame({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const { ref, inView } = useCardInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <Spotlight className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16] transition-colors duration-300 hover:border-[#3d3dff]/40">
        <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[radial-gradient(120%_120%_at_20%_0%,rgba(61,61,255,0.18),transparent_60%),linear-gradient(160deg,#13141f,#0a0b12)] p-6">
          {children}
        </div>
        <div className="flex flex-col gap-2 p-7">
          <span className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-[#8b8dff]/70">
            {index}
          </span>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-white/50">{description}</p>
        </div>
      </Spotlight>
    </motion.div>
  );
}

function LandingMock() {
  return (
    <div className="w-full max-w-[220px] rounded-lg border border-white/10 bg-[#0a0b12] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
      <div className="mb-2.5 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
      </div>
      <div className="h-2 w-2/3 rounded-full bg-white/15" />
      <div className="mt-1.5 h-2 w-5/6 rounded-full bg-white/[0.07]" />
      <div className="mt-4 flex items-center gap-2 rounded-full bg-[#3d3dff] px-3 py-1.5 text-[0.6rem] font-semibold text-white">
        Agenda tu cita
        <MousePointerClick className="h-3 w-3" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <div className="h-6 rounded bg-white/[0.06]" />
        <div className="h-6 rounded bg-white/[0.06]" />
        <div className="h-6 rounded bg-white/[0.06]" />
      </div>
    </div>
  );
}

function WhatsAppMock() {
  return (
    <div className="w-full max-w-[220px] rounded-lg border border-white/10 bg-[#0a0b12] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
      <div className="mb-2.5 flex items-center gap-2 border-b border-white/10 pb-2.5">
        <WhatsAppIcon className="h-4 w-4" />
        <span className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-wide text-white/40">
          Agente Argo-tex
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="w-[75%] rounded-lg rounded-bl-none bg-white/[0.08] px-2.5 py-1.5 text-[0.6rem] leading-snug text-white/70">
          ¿Tienen cita hoy?
        </div>
        <div className="ml-auto w-[75%] rounded-lg rounded-br-none bg-[#3d3dff] px-2.5 py-1.5 text-[0.6rem] leading-snug text-white">
          Sí, tengo 4:30 pm libre.
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-full border border-[#6366ff]/30 bg-[#6366ff]/10 px-3 py-1.5">
        <span className="font-[family-name:var(--font-mono)] text-[0.6rem] text-white/50">respuesta</span>
        <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#8b8dff]">&lt; 5s</span>
      </div>
    </div>
  );
}

function CalendarMock() {
  return (
    <div className="w-full max-w-[220px] rounded-lg border border-white/10 bg-[#0a0b12] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
      <div className="mb-2.5 flex items-center gap-2">
        <GoogleCalendarIcon className="h-5 w-5" />
        <span className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-wide text-white/40">
          martes 14
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        {["9:00", "11:30"].map((t) => (
          <div key={t} className="flex items-center justify-between rounded bg-white/[0.05] px-2 py-1.5">
            <span className="font-[family-name:var(--font-mono)] text-[0.6rem] text-white/35">{t}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          </div>
        ))}
        <div className="flex items-center justify-between rounded bg-[#3d3dff]/15 px-2 py-1.5 ring-1 ring-[#3d3dff]/50">
          <span className="font-[family-name:var(--font-mono)] text-[0.6rem] text-white">4:30</span>
          <Check className="h-3 w-3 text-[#8b8dff]" />
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[0.6rem] text-[#8b8dff]/80">
        Cita confirmada
        <ArrowUpRight className="h-3 w-3" />
      </div>
    </div>
  );
}

export function ShowcaseCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      <CardFrame
        index="01"
        title="Landing de conversión"
        description="Una página pensada para que quien la visita termine escribiéndote o agendando, no solo mirando."
      >
        <LandingMock />
      </CardFrame>
      <CardFrame
        index="02"
        title="Agente de WhatsApp"
        description="Responde precios, horarios y disponibilidad en menos de 5 segundos, a cualquier hora del día."
      >
        <WhatsAppMock />
      </CardFrame>
      <CardFrame
        index="03"
        title="Agendamiento automático"
        description="Cada cita confirmada entra sola a tu Google Calendar, sin que nadie la escriba dos veces."
      >
        <CalendarMock />
      </CardFrame>
    </div>
  );
}
