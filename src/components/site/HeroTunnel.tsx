"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { GradientText } from "@/components/originkit/GradientText";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { GoogleCalendarIcon, WebIcon, WhatsAppIcon } from "@/components/site/icons";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

type CardSpec =
  | { kind: "web"; left: string; top: string; rotate: number; scale: number; depth: number; hideMobile?: boolean }
  | {
      kind: "chat";
      left: string;
      top: string;
      rotate: number;
      scale: number;
      depth: number;
      from: "client" | "agent";
      text: string;
      hideMobile?: boolean;
    }
  | {
      kind: "calendar";
      left: string;
      top: string;
      rotate: number;
      scale: number;
      depth: number;
      hideMobile?: boolean;
    }
  | {
      kind: "metric";
      left: string;
      top: string;
      rotate: number;
      scale: number;
      depth: number;
      value: string;
      label: string;
      hideMobile?: boolean;
    }
  | {
      kind: "tag";
      left: string;
      top: string;
      rotate: number;
      scale: number;
      depth: number;
      label: string;
      hideMobile?: boolean;
    };

const CARDS: CardSpec[] = [
  { kind: "web", left: "8%", top: "16%", rotate: -9, scale: 0.92, depth: -10 },
  { kind: "metric", left: "90%", top: "12%", rotate: 10, scale: 0.86, depth: -20, value: "<5s", label: "tiempo de respuesta" },
  { kind: "chat", left: "13%", top: "64%", rotate: 7, scale: 0.84, depth: -30, from: "agent", text: "Tengo cupo hoy 4:30pm" },
  { kind: "calendar", left: "87%", top: "60%", rotate: -8, scale: 0.9, depth: -10 },
  { kind: "tag", left: "26%", top: "88%", rotate: -5, scale: 0.72, depth: -46, label: "Odontología", hideMobile: true },
  { kind: "tag", left: "76%", top: "90%", rotate: 6, scale: 0.72, depth: -46, label: "Restaurantes", hideMobile: true },
  { kind: "metric", left: "3%", top: "40%", rotate: 5, scale: 0.68, depth: -54, value: "24/7", label: "disponibilidad", hideMobile: true },
  { kind: "chat", left: "95%", top: "38%", rotate: -6, scale: 0.7, depth: -50, from: "client", text: "¿Tienen cita hoy?", hideMobile: true },
  { kind: "tag", left: "50%", top: "6%", rotate: 0, scale: 0.6, depth: -60, label: "Psicología", hideMobile: true },
  { kind: "tag", left: "50%", top: "94%", rotate: 0, scale: 0.6, depth: -60, label: "Clínicas estéticas", hideMobile: true },
];

function CardShell({
  spec,
  index,
  children,
}: {
  spec: CardSpec;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`absolute w-fit -translate-x-1/2 -translate-y-1/2 ${spec.hideMobile ? "hidden sm:block" : ""}`}
      style={{ left: spec.left, top: spec.top }}
      initial={{ opacity: 0, scale: spec.scale * 0.85, rotate: spec.rotate }}
      animate={{ opacity: 1, scale: spec.scale, rotate: spec.rotate }}
      transition={{ duration: 0.8, delay: 0.15 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5 + (index % 4), repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function WebCard() {
  return (
    <div className="w-40 rounded-sm border border-[#0E0E0E]/12 bg-white p-2.5 shadow-[0_20px_40px_-20px_rgba(14,14,14,0.3)] sm:w-48">
      <div className="mb-2 flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#0E0E0E]/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#0E0E0E]/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#0E0E0E]/15" />
        <WebIcon className="ml-auto h-3.5 w-3.5" />
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-3/4 bg-[#0E0E0E]/10" />
        <div className="h-2 w-full bg-[#0E0E0E]/[0.06]" />
        <div className="h-5 w-1/2 bg-[#0E0E0E]" />
      </div>
    </div>
  );
}

function ChatCard({ from, text }: { from: "client" | "agent"; text: string }) {
  return (
    <div className="flex w-44 items-start gap-2 rounded-sm border border-[#0E0E0E]/10 bg-white p-3 shadow-[0_20px_40px_-20px_rgba(14,14,14,0.3)] sm:w-52">
      <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="text-[0.7rem] leading-snug text-[#33322C]">
        <span className="mr-1 font-semibold text-[#8A897F]">
          {from === "client" ? "Paciente:" : "Agente:"}
        </span>
        {text}
      </p>
    </div>
  );
}

function CalendarCard() {
  return (
    <div className="w-44 rounded-sm border border-[#0E0E0E]/10 bg-white p-3 shadow-[0_20px_40px_-20px_rgba(14,14,14,0.3)] sm:w-52">
      <div className="mb-2 flex items-center gap-2">
        <GoogleCalendarIcon className="h-5 w-5" />
        <span className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-wide text-[#8A897F]">
          Cita confirmada
        </span>
      </div>
      <p className="text-xs font-semibold text-[#0E0E0E]">Mar 14 &middot; 4:30 pm</p>
    </div>
  );
}

function MetricCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="w-32 rounded-sm border border-[#0E0E0E]/10 bg-white px-4 py-3 text-center shadow-[0_20px_40px_-20px_rgba(14,14,14,0.3)] sm:w-36">
      <p className="font-[family-name:var(--font-display)] text-xl text-[#0E0E0E]">{value}</p>
      <p className="mt-0.5 text-[0.65rem] uppercase tracking-wide text-[#8A897F]">{label}</p>
    </div>
  );
}

function TagCard({ label }: { label: string }) {
  return (
    <div className="w-fit rounded-full border border-[#0E0E0E]/15 bg-white px-4 py-2 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-wide text-[#53524C] shadow-[0_12px_24px_-16px_rgba(14,14,14,0.3)]">
      {label}
    </div>
  );
}

function renderCard(spec: CardSpec) {
  switch (spec.kind) {
    case "web":
      return <WebCard />;
    case "chat":
      return <ChatCard from={spec.from} text={spec.text} />;
    case "calendar":
      return <CalendarCard />;
    case "metric":
      return <MetricCard value={spec.value} label={spec.label} />;
    case "tag":
      return <TagCard label={spec.label} />;
  }
}

export function HeroTunnel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 20 });
  const rotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mvX.set(0);
    mvY.set(0);
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-[#0E0E0E]/10 bg-[#F4F3EF] px-6 py-24 sm:py-32">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto h-[560px] max-w-[1400px] sm:h-[640px]"
        style={{ perspective: 1400 }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        >
          {CARDS.map((spec, i) => (
            <div key={i} style={{ transform: `translateZ(${spec.depth}px)` }}>
              <CardShell spec={spec} index={i}>
                {renderCard(spec)}
              </CardShell>
            </div>
          ))}
        </motion.div>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-[#8A897F]"
          >
            Para clínicas, consultorios y restaurantes
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-3xl font-[family-name:var(--font-display)] text-[12vw] font-semibold uppercase leading-[0.95] tracking-tight text-[#0E0E0E] sm:text-6xl lg:text-7xl"
          >
            Tu negocio,
            <br />
            <GradientText>atendido 24/7</GradientText>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-md text-base leading-relaxed text-[#4A4A47] sm:text-lg"
          >
            Una web que convierte visitas en clientes, un agente de WhatsApp que
            responde al instante y citas que se agendan solas en tu calendario.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-5"
          >
            <MagneticHoverButton href={WHATSAPP_LINK}>Agenda tu demo gratis</MagneticHoverButton>
            <a
              href="#contacto"
              className="group flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#0E0E0E]"
            >
              Déjanos tus datos
              <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </a>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pointer-events-auto mt-6 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-[#8A897F]"
          >
            Te respondemos con una propuesta en menos de 48 horas
          </motion.p>
        </div>
      </div>
    </section>
  );
}
