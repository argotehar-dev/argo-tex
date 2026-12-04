"use client";

import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Calendar, Check, Globe, MousePointerClick, RotateCcw, Sparkles, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GoogleCalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

const EASE = [0.16, 1, 0.3, 1] as const;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

// ---------------------------------------------------------------------------
// Entrada: título cinético corto
// ---------------------------------------------------------------------------

const TITLE_WORDS = ["Pruébalo", "tú", "mismo"];

function computeIntroProgress(top: number, _bottom: number, _height: number, vh: number) {
  return (vh * 0.9 - top) / (vh * 0.4);
}

function IntroTitle() {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollEdgeProgress(ref, computeIntroProgress);
  const lineScale = useTransform(progress, (p) => clamp((p - 0.72) / 0.26, 0, 1));
  const lineOpacity = useTransform(progress, (p) => clamp((p - 0.74) / 0.2, 0, 1));

  return (
    <div ref={ref} className="flex min-h-[30vh] flex-col items-center justify-center px-6 pb-10 text-center sm:min-h-[34vh]">
      <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
        [ Demostraciones ]
      </p>
      <h2 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11vw] leading-[1.05] text-white sm:text-6xl md:text-7xl">
        {TITLE_WORDS.map((word, i) => (
          <WordReveal key={word} progress={progress} index={i} total={TITLE_WORDS.length} word={word} />
        ))}
      </h2>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: lineScale, opacity: lineOpacity, transformOrigin: "center" }}
        className="mx-auto mt-7 h-[3px] w-[58%] max-w-xs rounded-full bg-[linear-gradient(90deg,#3d3dff,#8b8dff,#3d3dff)] shadow-[0_0_28px_6px_rgba(99,102,255,0.5)]"
      />
    </div>
  );
}

function WordReveal({
  progress,
  index,
  total,
  word,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  word: string;
}) {
  const from = (index / total) * 0.6;
  const to = from + 0.22;
  const f = useTransform(progress, (p) => clamp((p - from) / (to - from), 0, 1));
  const y = useTransform(f, (v) => (1 - v) * 22);
  const filter = useTransform(f, (v) => `blur(${(1 - v) * 7}px)`);
  const isAccent = index > 0;
  return (
    <motion.span
      style={{ y, opacity: f, filter }}
      className={isAccent ? "font-[family-name:var(--font-serif)] italic font-normal" : undefined}
    >
      {word}
    </motion.span>
  );
}

// ---------------------------------------------------------------------------
// Datos de negocio: cada vertical trae su propio guion de preguntas rápidas
// ---------------------------------------------------------------------------

type QuickReply = {
  id: string;
  label: string;
  userText: string;
  reply: string;
  booksAppointment?: boolean;
};

type Business = {
  id: "odontologica" | "estetica";
  tabLabel: string;
  name: string;
  address: string;
  day: string;
  time: string;
  quickReplies: QuickReply[];
};

const BUSINESSES: Business[] = [
  {
    id: "odontologica",
    tabLabel: "Clínica Odontológica",
    name: "Clínica Sonrisa Plena",
    address: "clinicasonrisaplena.com",
    day: "Viernes",
    time: "11:00 am",
    quickReplies: [
      {
        id: "horarios",
        label: "¿Qué horarios hay?",
        userText: "¿Qué horarios tienen disponibles?",
        reply: "Tengo espacio mañana a las 9:00 am y a las 11:00 am. ¿Cuál prefieres?",
      },
      {
        id: "precio",
        label: "¿Cuánto cuesta una limpieza?",
        userText: "¿Cuánto cuesta una limpieza dental?",
        reply: "La limpieza dental tiene un valor de $120.000. ¿Quieres que te agende un cupo?",
      },
      {
        id: "agendar",
        label: "Quiero agendar mi cita",
        userText: "Quiero agendar mi cita",
        reply: "¡Listo! Tu cita quedó agendada para el viernes 11:00 am ✅",
        booksAppointment: true,
      },
    ],
  },
  {
    id: "estetica",
    tabLabel: "Estética y Bienestar",
    name: "Casa Lumen",
    address: "casalumen.com",
    day: "Viernes",
    time: "11:00 am",
    quickReplies: [
      {
        id: "horarios",
        label: "¿Qué horarios hay?",
        userText: "¿Qué horarios tienen disponibles?",
        reply: "Tengo disponibilidad mañana a las 10:00 am y a la 1:00 pm. ¿Cuál te acomoda?",
      },
      {
        id: "precio",
        label: "¿Cuánto cuesta un ritual facial?",
        userText: "¿Cuánto cuesta el ritual facial?",
        reply: "El ritual facial tiene un valor de $150.000. ¿Deseas reservar tu sesión?",
      },
      {
        id: "agendar",
        label: "Quiero reservar mi sesión",
        userText: "Quiero reservar mi sesión",
        reply: "¡Listo! Tu sesión quedó reservada para el viernes 11:00 am ✅",
        booksAppointment: true,
      },
    ],
  },
];

const HOURS = ["9:00 am", "10:00 am", "11:00 am", "12:00 pm", "1:00 pm"];

// ---------------------------------------------------------------------------
// Panel de WhatsApp: guiado por clics reales del usuario, no autoplay
// ---------------------------------------------------------------------------

type ChatMsg = { id: number; from: "client" | "agent"; text: string };

function WhatsAppPanel({
  business,
  onBook,
  booked,
  onReset,
}: {
  business: Business;
  onBook: () => void;
  booked: boolean;
  onReset: () => void;
}) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const idRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing]);

  function handleQuickReply(reply: QuickReply) {
    idRef.current += 1;
    const userMsgId = idRef.current;
    setMessages((prev) => [...prev, { id: userMsgId, from: "client", text: reply.userText }]);
    setUsedIds((prev) => (prev.includes(reply.id) ? prev : [...prev, reply.id]));
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      idRef.current += 1;
      setMessages((prev) => [...prev, { id: idRef.current, from: "agent", text: reply.reply }]);
      setTyping(false);
      if (reply.booksAppointment) {
        timerRef.current = window.setTimeout(() => onBook(), 500);
      }
    }, 900);
  }

  function handleReset() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setMessages([]);
    setTyping(false);
    setUsedIds([]);
    onReset();
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2.5 border-b border-white/10 bg-[#0a0b12] px-4 py-3">
        <WhatsAppIcon className="h-8 w-8 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{business.name}</p>
          <p className="truncate text-[10px] text-white/50">Agente activo · en línea</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-white/50 transition-colors hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          Reiniciar
        </button>
      </div>

      <div ref={scrollRef} className="no-scrollbar flex min-h-[220px] flex-1 flex-col gap-2 overflow-y-auto bg-[#111320] p-3.5">
        {messages.length === 0 && (
          <p className="m-auto max-w-[220px] text-center text-xs text-white/35">
            Elige una pregunta abajo para ver cómo responde el agente en tiempo real.
          </p>
        )}
        <div className="mt-auto flex flex-col gap-2">
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-snug sm:text-sm ${
                m.from === "client"
                  ? "mr-auto rounded-bl-none bg-white/[0.08] text-white/80"
                  : "ml-auto rounded-br-none bg-[#3d3dff] text-white"
              }`}
            >
              {m.text}
            </motion.div>
          ))}
          {typing && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="ml-auto rounded-xl rounded-br-none bg-[#3d3dff]/50 px-3.5 py-2 text-xs text-white/70"
            >
              escribiendo…
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-white/10 bg-[#0a0b12] p-3">
        {business.quickReplies.map((reply) => {
          const disabled = reply.booksAppointment && booked;
          return (
            <button
              key={reply.id}
              type="button"
              disabled={disabled}
              onClick={() => handleQuickReply(reply)}
              className={`rounded-full border px-3.5 py-2 text-[11px] font-medium transition-colors sm:text-xs ${
                disabled
                  ? "cursor-default border-[#3d3dff]/30 bg-[#3d3dff]/10 text-[#8b8dff]"
                  : "border-white/15 bg-white/[0.04] text-white/75 hover:border-[#3d3dff]/50 hover:bg-[#3d3dff]/10 hover:text-white"
              }`}
            >
              {disabled ? "✓ Cita agendada" : reply.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel de calendario: agenda de un día, marcada en vivo cuando el bot confirma
// ---------------------------------------------------------------------------

function CalendarPanel({ business, confirming, booked }: { business: Business; confirming: boolean; booked: boolean }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between gap-2 border-b border-[#e3e5f2] px-4 py-3">
        <div className="flex items-center gap-2">
          <GoogleCalendarIcon className="h-6 w-6" />
          <span className="text-xs font-semibold text-[#1b1c2b] sm:text-sm">Agenda · {business.day}</span>
        </div>
        <span className="rounded-full border border-[#dfe1f5] bg-[#f3f4fb] px-2.5 py-1 text-[9px] uppercase tracking-wide text-[#5559a6]">
          Simulación
        </span>
      </div>

      <div className="flex min-h-[220px] flex-1 flex-col gap-1.5 p-3">
        {HOURS.map((hour) => {
          const isTarget = hour === business.time;
          const showConfirming = isTarget && confirming && !booked;
          const showBooked = isTarget && booked;
          return (
            <div
              key={hour}
              className={`relative flex items-center justify-between rounded-lg border px-3 py-2.5 transition-colors duration-300 ${
                showBooked
                  ? "border-[#2927e4] bg-[#2927e4]"
                  : showConfirming
                    ? "border-[#2927e4]/40 bg-[#2927e4]/5"
                    : "border-[#eceefa] bg-white"
              }`}
            >
              <span className={`text-xs font-medium sm:text-sm ${showBooked ? "text-white" : "text-[#1b1c2b]/70"}`}>
                {hour}
              </span>
              {showBooked && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex items-center gap-1.5 text-[10px] font-semibold text-white sm:text-xs"
                >
                  <Check className="h-3.5 w-3.5" />
                  {business.name}
                </motion.span>
              )}
              {showConfirming && (
                <motion.span
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                  className="text-[10px] uppercase tracking-wide text-[#2927e4]/70"
                >
                  Confirmando…
                </motion.span>
              )}
              {!isTarget && <span className="text-[10px] uppercase tracking-wide text-[#1b1c2b]/25">Libre</span>}
            </div>
          );
        })}
      </div>

      {booked && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1b1c2b] px-3.5 py-2 text-white shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)]"
        >
          <Check className="h-3.5 w-3.5 text-[#8b8dff]" />
          <span className="text-[10px] font-medium sm:text-xs">Cita agendada automáticamente</span>
        </motion.div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Split view: una vertical de negocio a la vez, WhatsApp + Calendario en vivo
// ---------------------------------------------------------------------------

function DemoSplit({ business }: { business: Business }) {
  const [confirming, setConfirming] = useState(false);
  const [booked, setBooked] = useState(false);

  function handleBook() {
    setConfirming(true);
    window.setTimeout(() => {
      setConfirming(false);
      setBooked(true);
    }, 900);
  }

  function handleReset() {
    setConfirming(false);
    setBooked(false);
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5" data-cursor="Probar en vivo">
      <div className="h-[420px] sm:h-[440px]">
        <WhatsAppPanel business={business} onBook={handleBook} booked={booked} onReset={handleReset} />
      </div>
      <div className="h-[420px] sm:h-[440px]">
        <CalendarPanel business={business} confirming={confirming} booked={booked} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Insignia de confianza + selector de vertical
// ---------------------------------------------------------------------------

function LiveBadge() {
  return (
    <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-[#3d3dff]/30 bg-[#3d3dff]/10 px-4 py-2">
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366ff] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8b8dff]" />
      </span>
      <span className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.15em] text-[#c7c9ff] sm:text-[0.65rem]">
        Simulación interactiva en vivo · Arquitectura real
      </span>
    </div>
  );
}

type ActiveId = Business["id"] | "web";

const TAB_DEFS: { id: ActiveId; label: string }[] = [
  ...BUSINESSES.map((b) => ({ id: b.id as ActiveId, label: b.tabLabel })),
  { id: "web", label: "Página Web" },
];

function BusinessTabs({ active, onSelect }: { active: ActiveId; onSelect: (id: ActiveId) => void }) {
  return (
    <div className="mx-auto mb-8 flex w-fit gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
      {TAB_DEFS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onSelect(tab.id)}
          className={`rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:text-sm ${
            active === tab.id ? "bg-white text-[#0a0a12]" : "text-white/55 hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vista previa de landing: mock clicable de una página de alta conversión
// ---------------------------------------------------------------------------

function WebPreview() {
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  function flash(message: string) {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  }

  return (
    <div
      data-cursor="Explorar"
      className="relative mx-auto h-[500px] max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:h-[520px]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0b12] px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-white/[0.05] px-3 py-1 text-[10px] text-white/40">
          <Globe className="h-3 w-3" />
          clinicasonrisaplena.com
        </div>
      </div>

      <div className="no-scrollbar h-full overflow-y-auto bg-[#0d0e16]">
        <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
          <span className="rounded-full border border-[#3d3dff]/30 bg-[#3d3dff]/10 px-3 py-1 text-[10px] uppercase tracking-wide text-[#8b8dff]">
            Clínica Sonrisa Plena
          </span>
          <h3 className="max-w-md text-2xl leading-[1.15] text-white sm:text-3xl">
            Tu sonrisa, en manos expertas
          </h3>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Agenda tu valoración en menos de un minuto, sin llamadas ni esperas.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => flash("Esto abriría tu agente de WhatsApp real")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0a0a12] transition-transform hover:scale-[1.03] sm:text-sm"
            >
              <MousePointerClick className="h-3.5 w-3.5" />
              Agendar cita
            </button>
            <button
              type="button"
              onClick={() => flash("Esto llevaría a la sección de servicios")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm"
            >
              Ver servicios
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-white/10 px-6 py-6 sm:grid-cols-3">
          {[
            { icon: Star, label: "Limpieza dental", detail: "$120.000" },
            { icon: Calendar, label: "Ortodoncia", detail: "Desde $350.000" },
            { icon: Check, label: "Blanqueamiento", detail: "$180.000" },
          ].map((service) => (
            <button
              key={service.label}
              type="button"
              onClick={() => flash(`Esto abriría el detalle de "${service.label}"`)}
              className="flex flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-[#3d3dff]/40 hover:bg-[#3d3dff]/5"
            >
              <service.icon className="h-4 w-4 text-[#8b8dff]" />
              <span className="text-xs font-medium text-white">{service.label}</span>
              <span className="text-[11px] text-white/45">{service.detail}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-[10px] text-white/35">
          <span>© Clínica Sonrisa Plena</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8b8dff]" />
            Agente de WhatsApp conectado
          </span>
        </div>
      </div>

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#1b1c2b] px-4 py-2 text-[11px] font-medium text-white shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)]"
        >
          {toast}
        </motion.div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Marquee del flujo de trabajo
// ---------------------------------------------------------------------------

const FLOW_STEPS = [
  "DIAGNÓSTICO",
  "DISEÑO WEB",
  "AGENTE WHATSAPP IA",
  "SINCRONIZACIÓN CALENDAR",
  "LANZAMIENTO EN 14 DÍAS",
];

function FlowMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const track = (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {FLOW_STEPS.map((step, i) => (
        <span key={step} className="flex shrink-0 items-center gap-6">
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/40 sm:text-sm">
            {step}
          </span>
          {i < FLOW_STEPS.length - 1 && <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#3d3dff]/60" />}
        </span>
      ))}
    </div>
  );

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-6 border-t border-white/10 px-6 py-8">
        {track}
      </div>
    );
  }

  return (
    <div className="overflow-hidden border-t border-white/10 py-8">
      <motion.div
        className="flex w-max shrink-0 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {track}
        {track}
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fallback estático (prefers-reduced-motion)
// ---------------------------------------------------------------------------

function StaticDemos() {
  const business = BUSINESSES[0];
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-14">
      <div className="text-center">
        <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Demostraciones ]
        </p>
        <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">Pruébalo tú mismo</h2>
      </div>
      <LiveBadge />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="h-[380px]">
          <WhatsAppPanel business={business} onBook={() => {}} booked onReset={() => {}} />
        </div>
        <div className="h-[380px]">
          <CalendarPanel business={business} confirming={false} booked />
        </div>
      </div>
      <FlowMarquee />
    </div>
  );
}

// ---------------------------------------------------------------------------

export function DemosShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<ActiveId>("odontologica");
  const business = BUSINESSES.find((b) => b.id === active);

  if (prefersReducedMotion) {
    return <StaticDemos />;
  }

  return (
    <div className="mx-auto max-w-5xl px-6 pb-10 sm:px-10">
      <IntroTitle />
      <LiveBadge />
      <BusinessTabs active={active} onSelect={setActive} />
      {business ? <DemoSplit key={active} business={business} /> : <WebPreview key="web" />}
      <div className="mt-10 flex justify-center">
        <a
          href="#contacto"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0a0a12] transition-transform hover:scale-[1.03]"
        >
          <Globe className="h-4 w-4" />
          Quiero una demo para mi negocio
        </a>
      </div>
      <FlowMarquee />
    </div>
  );
}
