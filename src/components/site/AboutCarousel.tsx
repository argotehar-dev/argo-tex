"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  Calendar,
  Check,
  Clock,
  Globe,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Tone = "intense" | "light" | "white";

type CardDef = {
  id: string;
  name: string;
  tone: Tone;
  render: () => ReactNode;
};

const TONE_BG: Record<Tone, string> = {
  intense: "bg-[#2927e4]",
  light: "bg-[#eef0ff]",
  white: "bg-white border border-[#e4e6f5]",
};

/** Keeps mock content clear of the bottom name chip so nothing is ever cropped or covered. */
const MOCK_AREA = "absolute inset-x-5 top-5 bottom-16 sm:inset-x-6 sm:top-6 sm:bottom-20";

function WebsiteMock() {
  return (
    <div className={`${MOCK_AREA} flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-15px_rgba(41,39,228,0.25)]`}>
      <div className="flex items-center gap-1.5 border-b border-[#eef0ff] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-full bg-[#f3f4fb] px-3 py-1 text-[10px] text-[#0a0a12]/40">
          clinicasonrisaplena.com
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-semibold text-[#0a0a12]">Clínica Sonrisa Plena</span>
          <span className="shrink-0 rounded-full bg-[#2927e4] px-3 py-1 text-[10px] font-semibold text-white">
            Agendar cita
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-xl bg-gradient-to-br from-[#2927e4] to-[#6366ff] px-4 py-4 text-white">
          <p className="text-[10px] uppercase tracking-wide text-white/70">Odontología integral</p>
          <p className="text-sm font-semibold leading-snug sm:text-base">
            Tu mejor sonrisa, sin esperas largas
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Limpieza", "Ortodoncia", "Blanqueamiento"].map((s) => (
            <span key={s} className="rounded-full border border-[#dfe1f5] px-2.5 py-1 text-[10px] text-[#0a0a12]/60">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhatsAppMock() {
  return (
    <div className={`${MOCK_AREA} flex flex-col overflow-hidden rounded-2xl`}>
      <div className="flex items-center gap-2 rounded-t-2xl bg-[#10184a]/70 px-3.5 py-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-white">Agente Argo-tex</p>
          <p className="text-[10px] text-white/60">en línea</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 p-3.5">
        <div className="self-start max-w-[82%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-xs leading-snug text-[#0a0a12] shadow">
          Hola, ¿tienen turno para hoy?
        </div>
        <div className="self-end max-w-[82%] rounded-2xl rounded-br-sm bg-white/95 px-3.5 py-2 text-xs leading-snug text-[#10184a] shadow">
          ¡Hola! Sí, tenemos 4:30 pm disponible
        </div>
        <div className="self-start max-w-[82%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-xs leading-snug text-[#0a0a12] shadow">
          Perfecto, agéndame por favor
        </div>
        <div className="self-end max-w-[82%] rounded-2xl rounded-br-sm bg-white/95 px-3.5 py-2 text-xs leading-snug text-[#10184a] shadow">
          Listo, quedaste agendada ✅
        </div>
      </div>
    </div>
  );
}

function CalendarMock() {
  const week = [
    { label: "L", day: 10 },
    { label: "M", day: 11 },
    { label: "X", day: 12 },
    { label: "J", day: 13 },
    { label: "V", day: 14, active: true },
    { label: "S", day: 15 },
    { label: "D", day: 16 },
  ];
  return (
    <div className={`${MOCK_AREA} flex flex-col justify-center rounded-2xl border border-[#eceefa] bg-[#fbfbff] p-4 sm:p-5`}>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#0a0a12]">Agenda · Marzo</span>
        <Calendar className="h-4 w-4 text-[#2927e4]" />
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {week.map((d) => (
          <div key={d.day} className="flex flex-col items-center gap-1.5">
            <span className="text-[9px] font-medium text-[#0a0a12]/40">{d.label}</span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-medium sm:h-8 sm:w-8 ${
                d.active ? "bg-[#2927e4] text-white" : "bg-[#eef0ff] text-[#0a0a12]/55"
              }`}
            >
              {d.day}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#eef0ff] px-3 py-2 text-[11px] font-medium text-[#2927e4]">
        <Check className="h-3.5 w-3.5 shrink-0" /> Cita confirmada · 14 marzo, 4:30 pm
      </div>
    </div>
  );
}

function SpreadsheetMock() {
  const headers = ["Contacto", "Servicio", "Fecha", "Estado"];
  const rows = [
    { name: "Laura Gómez", service: "Limpieza", date: "12 mar", status: "Nuevo", tone: "#1b9a4c", bg: "#e6f9ee" },
    { name: "Carlos Ruiz", service: "Ortodoncia", date: "12 mar", status: "Confirmado", tone: "#2927e4", bg: "#eef0ff" },
    { name: "Ana Pérez", service: "Consulta", date: "13 mar", status: "Nuevo", tone: "#1b9a4c", bg: "#e6f9ee" },
    { name: "Marta Díaz", service: "Blanqueamiento", date: "14 mar", status: "Pendiente", tone: "#a8710a", bg: "#fdf1dc" },
  ];
  return (
    <div className={`${MOCK_AREA} overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-15px_rgba(41,39,228,0.25)]`}>
      <div className="grid grid-cols-[1.3fr_1fr_0.7fr_1fr] bg-[#2927e4] text-[9px] font-semibold uppercase tracking-wide text-white">
        {headers.map((h) => (
          <span key={h} className="truncate px-2.5 py-2 sm:px-3">
            {h}
          </span>
        ))}
      </div>
      {rows.map((row, i) => (
        <div
          key={row.name}
          className={`grid grid-cols-[1.3fr_1fr_0.7fr_1fr] items-center text-[10px] ${i % 2 ? "bg-[#f7f8fd]" : "bg-white"}`}
        >
          <span className="truncate px-2.5 py-2.5 text-[#0a0a12]/75 sm:px-3">{row.name}</span>
          <span className="truncate px-2.5 py-2.5 text-[#0a0a12]/55 sm:px-3">{row.service}</span>
          <span className="truncate px-2.5 py-2.5 text-[#0a0a12]/55 sm:px-3">{row.date}</span>
          <span className="px-2.5 py-2.5 sm:px-3">
            <span
              className="truncate rounded-full px-2 py-0.5 text-[9px] font-medium"
              style={{ color: row.tone, background: row.bg }}
            >
              {row.status}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

function AfterHoursMock() {
  return (
    <div className={`${MOCK_AREA} flex flex-col justify-center gap-3`}>
      <div className="flex items-center gap-2 self-start rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wide text-white/80">
        <Clock className="h-3.5 w-3.5" /> 11:42 pm · Fuera de horario
      </div>
      <div className="self-start max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-xs leading-snug text-[#0a0a12] shadow-lg">
        Hola, ¿puedo agendar para mañana?
      </div>
      <div className="self-end max-w-[85%] rounded-2xl rounded-br-sm bg-white/95 px-3.5 py-2 text-xs leading-snug text-[#10184a] shadow-lg">
        Claro, tengo 9:00 am y 11:00 am libres
      </div>
      <div className="self-start max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-xs leading-snug text-[#0a0a12] shadow-lg">
        Me sirve las 9:00, gracias
      </div>
    </div>
  );
}

function FlowMock() {
  const steps = [
    { icon: Globe, label: "Web" },
    { icon: MessageCircle, label: "WhatsApp" },
    { icon: Calendar, label: "Agenda" },
  ];
  return (
    <div className={`${MOCK_AREA} flex flex-col items-center justify-center gap-5 rounded-2xl border border-[#eceefa] bg-[#fbfbff] px-4`}>
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center gap-2 sm:gap-3">
            <div className="flex flex-col items-center gap-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#2927e4] sm:h-14 sm:w-14">
                <step.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <span className="text-[10px] font-medium text-[#0a0a12]/60 sm:text-[11px]">{step.label}</span>
            </div>
            {i < steps.length - 1 && <span className="h-px w-6 bg-[#dfe1f5] sm:w-10" />}
          </div>
        ))}
      </div>
      <p className="max-w-[260px] text-center text-[11px] leading-snug text-[#0a0a12]/55">
        Un solo sistema conecta tu web, WhatsApp y tu agenda automáticamente.
      </p>
    </div>
  );
}

const CARDS: CardDef[] = [
  { id: "website", name: "Clínica Sonrisa Plena", tone: "light", render: WebsiteMock },
  { id: "whatsapp", name: "Conversación con Ana", tone: "intense", render: WhatsAppMock },
  { id: "calendar", name: "Agenda de Laura", tone: "white", render: CalendarMock },
  { id: "sheet", name: "Panel de contactos", tone: "light", render: SpreadsheetMock },
  { id: "afterhours", name: "Atención nocturna", tone: "intense", render: AfterHoursMock },
  { id: "flow", name: "Flujo conectado", tone: "white", render: FlowMock },
];

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function CarouselCard({ card }: { card: CardDef }) {
  return (
    <div
      className={`group relative h-[300px] w-[80vw] shrink-0 overflow-hidden rounded-[28px] transition-transform duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(10,10,20,0.35)] sm:h-[400px] sm:w-[520px] ${TONE_BG[card.tone]}`}
    >
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.035]">
        {card.render()}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/15 to-transparent p-4 sm:p-5">
        <span className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#0a0a12] shadow-sm">
          {card.name} <span className="text-[#6366ff]">· Demostración</span>
        </span>
      </div>
    </div>
  );
}

export function AboutCarousel() {
  const reduced = !!useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.2 });
  const [paused, setPaused] = useState(false);
  const [hoverSlow, setHoverSlow] = useState(false);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const singleWidthRef = useRef(0);
  const x = useMotionValue(0);

  useEffect(() => {
    function measure() {
      if (trackRef.current) {
        singleWidthRef.current = trackRef.current.scrollWidth / 2;
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduced || paused || !inView || draggingRef.current) return;
    const w = singleWidthRef.current;
    if (!w) return;
    const speed = (hoverSlow ? 16 : 42) * (delta / 1000);
    x.set(wrap(-w, 0, x.get() - speed));
  });

  function onPointerDown(e: React.PointerEvent) {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!draggingRef.current) return;
    const w = singleWidthRef.current;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    if (w) x.set(wrap(-w, 0, x.get() + dx));
  }
  function onPointerUp() {
    draggingRef.current = false;
  }

  const doubled = [...CARDS, ...CARDS];

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      onMouseEnter={() => setHoverSlow(true)}
      onMouseLeave={() => setHoverSlow(false)}
    >
      <div
        className="touch-pan-y overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <motion.div
          ref={trackRef}
          style={reduced ? undefined : { x }}
          className={
            reduced
              ? "flex flex-wrap justify-center gap-5 px-6 sm:px-12"
              : "flex cursor-grab gap-5 px-6 will-change-transform active:cursor-grabbing sm:px-12"
          }
        >
          {(reduced ? CARDS : doubled).map((card, i) => (
            <CarouselCard key={`${card.id}-${i}`} card={card} />
          ))}
        </motion.div>
      </div>
      {!reduced && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e6f5] bg-white text-[#0a0a12] shadow-sm transition-colors hover:bg-[#f2f3fb]"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
