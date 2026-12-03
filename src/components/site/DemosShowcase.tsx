"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, Pause, Play } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { GoogleCalendarIcon } from "@/components/site/icons";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

const EASE = [0.16, 1, 0.3, 1] as const;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

// ---------------------------------------------------------------------------
// Entrada: título cinético corto (máx. medio recorrido de pantalla)
// ---------------------------------------------------------------------------

const TITLE_WORDS = ["Mira", "lo", "que", "podemos", "construir"];

function computeIntroProgress(top: number, _bottom: number, _height: number, vh: number) {
  return (vh * 0.9 - top) / (vh * 0.55);
}

function IntroTitle() {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollEdgeProgress(ref, computeIntroProgress);
  const lineScale = useTransform(progress, (p) => clamp((p - 0.72) / 0.26, 0, 1));
  const lineOpacity = useTransform(progress, (p) => clamp((p - 0.74) / 0.2, 0, 1));

  return (
    <div ref={ref} className="flex min-h-[46vh] flex-col items-center justify-center px-6 text-center sm:min-h-[50vh]">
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
  return (
    <motion.span style={{ y, opacity: f, filter }}>
      {word}
    </motion.span>
  );
}

// ---------------------------------------------------------------------------
// Piezas compartidas
// ---------------------------------------------------------------------------

function DemoDisclaimer({ dark = true }: { dark?: boolean }) {
  return (
    <p
      className={`font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.1em] ${
        dark ? "text-white/40" : "text-[#5a4634]/55"
      }`}
    >
      Demostración. No corresponde a un cliente real.
    </p>
  );
}

function PauseControl({
  paused,
  onToggle,
  light = false,
}: {
  paused: boolean;
  onToggle: () => void;
  light?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={paused}
      aria-label={paused ? "Reanudar animación" : "Pausar animación"}
      className={`absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
        light
          ? "bg-black/10 text-[#5a4634] hover:bg-black/15"
          : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
      }`}
    >
      {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
    </button>
  );
}

function BrowserChrome({
  children,
  address,
  light = false,
}: {
  children: ReactNode;
  address: string;
  light?: boolean;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-xl border shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${
        light ? "border-[#e8ddcd] bg-[#fbf7f1]" : "border-white/10 bg-[#0a0b12]"
      }`}
    >
      <div
        className={`flex items-center gap-1.5 border-b px-3 py-2 ${
          light ? "border-[#e8ddcd]" : "border-white/10"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span
          className={`ml-2 truncate rounded-full px-2.5 py-0.5 text-[9px] ${
            light ? "bg-[#efe6d8] text-[#5a4634]/70" : "bg-white/[0.06] text-white/40"
          }`}
        >
          {address}
        </span>
      </div>
      <div className="relative h-[calc(100%-33px)] w-full overflow-hidden">{children}</div>
    </div>
  );
}

/** Loops a fixed list of named phases forever while `active`, holding the current
 * phase (not advancing) while `paused`. Resets to the first phase when inactive,
 * so re-entering the viewport always replays the sequence from the start. */
function usePhaseLoop<T extends string>(
  phases: { name: T; duration: number }[],
  active: boolean,
  paused: boolean,
) {
  const [phase, setPhase] = useState<T>(phases[0].name);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!active) return;
    let mounted = true;
    let timer: number | undefined;
    let i = 0;

    function step() {
      if (!mounted) return;
      if (pausedRef.current) {
        timer = window.setTimeout(step, 200);
        return;
      }
      setPhase(phases[i].name);
      const duration = phases[i].duration;
      timer = window.setTimeout(() => {
        i = (i + 1) % phases.length;
        step();
      }, duration);
    }
    step();

    return () => {
      mounted = false;
      if (timer) window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return active ? phase : phases[0].name;
}

// ---------------------------------------------------------------------------
// Demo 1 — Página web odontológica
// ---------------------------------------------------------------------------

type DentalPhase = "intro" | "hold" | "services" | "back";
const DENTAL_PHASES: { name: DentalPhase; duration: number }[] = [
  { name: "intro", duration: 1100 },
  { name: "hold", duration: 1700 },
  { name: "services", duration: 2300 },
  { name: "back", duration: 900 },
];

function WebDentalDemo({ active, paused }: { active: boolean; paused: boolean }) {
  const phase = usePhaseLoop(DENTAL_PHASES, active, paused);
  const showServices = phase === "services";
  const introPlayed = phase !== "intro";
  const zoomed = phase === "hold" || phase === "services" || phase === "back";

  return (
    <BrowserChrome address="clinicasonrisaplena.com">
      <div
        className="absolute inset-0 flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: showServices ? "translateY(-50%)" : "translateY(0%)" }}
      >
        {/* Hero */}
        <div className="relative h-full w-full shrink-0 overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-[5000ms] ease-linear"
            style={{ transform: `scale(${zoomed ? 1.07 : 1})` }}
          >
            <Image
              src="/images/demos/odontologia-hero.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 420px, 92vw"
              className="object-cover"
              priority={false}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b12]/85 via-[#0a0b12]/20 to-[#0a0b12]/10" />

          <div className="relative flex h-full flex-col justify-end gap-3 p-4 sm:p-6">
            <motion.p
              initial={false}
              animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 14 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.15em] text-white/60"
            >
              Odontología integral
            </motion.p>
            <motion.h3
              initial={false}
              animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 18, filter: introPlayed ? "blur(0px)" : "blur(6px)" }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
              className="max-w-[220px] text-lg font-semibold leading-tight text-white sm:max-w-[260px] sm:text-2xl"
            >
              Tu mejor sonrisa, sin esperas largas
            </motion.h3>
            <motion.span
              initial={false}
              animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 12 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.2 }}
              className="inline-flex w-fit items-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0a0a12]"
            >
              Agendar cita
            </motion.span>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 20, scale: introPlayed ? 1 : 0.92 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
            className="absolute right-3 top-3 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0a0b12]/85 px-3 py-2 shadow-[0_16px_30px_-14px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:right-4 sm:top-4"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#4ade80]" />
            <div className="leading-tight">
              <p className="text-[8px] uppercase tracking-wide text-white/50">Próxima cita libre</p>
              <p className="text-[10px] font-semibold text-white">Hoy · 4:30 pm</p>
            </div>
          </motion.div>
        </div>

        {/* Servicios */}
        <div className="flex h-full w-full shrink-0 flex-col justify-center gap-3 bg-[#0a0b12] p-4 sm:p-6">
          <p className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.15em] text-white/50">
            Servicios
          </p>
          <div className="flex flex-col gap-2">
            {["Limpieza dental", "Ortodoncia", "Blanqueamiento"].map((s, i) => (
              <motion.div
                key={s}
                initial={false}
                animate={{ opacity: showServices ? 1 : 0, x: showServices ? 0 : -14 }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.08 }}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
              >
                <span className="text-xs text-white/80 sm:text-sm">{s}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#6366ff]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function StaticWebDental() {
  return (
    <BrowserChrome address="clinicasonrisaplena.com">
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src="/images/demos/odontologia-hero.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 420px, 92vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b12]/85 via-[#0a0b12]/20 to-[#0a0b12]/10" />
        <div className="relative flex h-full flex-col justify-end gap-3 p-4 sm:p-6">
          <p className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.15em] text-white/60">
            Odontología integral
          </p>
          <h3 className="max-w-[220px] text-lg font-semibold leading-tight text-white sm:max-w-[260px] sm:text-2xl">
            Tu mejor sonrisa, sin esperas largas
          </h3>
          <span className="inline-flex w-fit items-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0a0a12]">
            Agendar cita
          </span>
        </div>
      </div>
    </BrowserChrome>
  );
}

// ---------------------------------------------------------------------------
// Demo 2 — Automatización en WhatsApp
// ---------------------------------------------------------------------------

type ChatStep =
  | { kind: "typing"; delay: number; on: boolean }
  | { kind: "patient"; delay: number; text: string }
  | { kind: "agent"; delay: number; text: string; flag?: "replied" }
  | { kind: "booking"; delay: number; text: string }
  | { kind: "hold"; delay: number };

const CHAT_SCRIPT: ChatStep[] = [
  { kind: "hold", delay: 500 },
  { kind: "patient", delay: 300, text: "Hola, ¿puedo agendar para mañana? 🦷" },
  { kind: "typing", delay: 600, on: true },
  { kind: "typing", delay: 1100, on: false },
  { kind: "agent", delay: 200, text: "¡Hola! Tengo 9:00 am y 11:00 am disponibles mañana.", flag: "replied" },
  { kind: "patient", delay: 1500, text: "Las 9:00, por favor" },
  { kind: "typing", delay: 500, on: true },
  { kind: "typing", delay: 1000, on: false },
  { kind: "booking", delay: 200, text: "¡Listo! Tu cita quedó agendada para las 9:00 am ✅" },
  { kind: "hold", delay: 2800 },
];

type ChatMsg = { id: number; from: "patient" | "agent"; text: string; confirmed?: boolean };

function WhatsAppAutoDemo({ active, paused }: { active: boolean; paused: boolean }) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [flags, setFlags] = useState({ received: false, replied: false, booked: false });
  const pausedRef = useRef(paused);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!active) return;
    let mounted = true;
    let timer: number | undefined;

    function resetAndRun() {
      if (!mounted) return;
      setMessages([]);
      setTyping(false);
      setFlags({ received: false, replied: false, booked: false });
      run(0);
    }

    function run(index: number) {
      if (!mounted) return;
      if (pausedRef.current) {
        timer = window.setTimeout(() => run(index), 200);
        return;
      }
      if (index >= CHAT_SCRIPT.length) {
        timer = window.setTimeout(() => {
          if (!mounted) return;
          setMessages([]);
          setTyping(false);
          setFlags({ received: false, replied: false, booked: false });
          timer = window.setTimeout(() => run(0), 250);
        }, 300);
        return;
      }
      const step = CHAT_SCRIPT[index];
      timer = window.setTimeout(() => {
        if (!mounted) return;
        switch (step.kind) {
          case "typing":
            setTyping(step.on);
            break;
          case "patient":
            idRef.current += 1;
            setMessages((prev) => [...prev, { id: idRef.current, from: "patient", text: step.text }]);
            setFlags((prev) => ({ ...prev, received: true }));
            break;
          case "agent":
            idRef.current += 1;
            setMessages((prev) => [...prev, { id: idRef.current, from: "agent", text: step.text }]);
            if (step.flag === "replied") setFlags((prev) => ({ ...prev, replied: true }));
            break;
          case "booking":
            idRef.current += 1;
            setMessages((prev) => [...prev, { id: idRef.current, from: "agent", text: step.text, confirmed: true }]);
            setFlags((prev) => ({ ...prev, booked: true }));
            break;
          case "hold":
            break;
        }
        run(index + 1);
      }, step.delay);
    }

    timer = window.setTimeout(resetAndRun, 0);
    return () => {
      mounted = false;
      if (timer) window.clearTimeout(timer);
    };
  }, [active]);

  const displayMessages = active ? messages : [];
  const displayTyping = active && typing;

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [displayMessages.length, displayTyping]);

  const displayFlags = active ? flags : { received: false, replied: false, booked: false };
  const steps = [
    { key: "received", label: "Mensaje recibido", on: displayFlags.received },
    { key: "replied", label: "Respuesta enviada", on: displayFlags.replied },
    { key: "booked", label: "Cita agendada", on: displayFlags.booked },
  ];

  return (
    <div className="flex h-full flex-col gap-3 lg:flex-row lg:gap-4">
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0d0e16] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
        <div className="flex flex-col gap-2 border-b border-white/10 bg-[#0a0b12] py-3 pl-4 pr-12 sm:flex-row sm:items-center sm:gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15l-1 3.7 3.8-1A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.2-.7-2.7-1-4.4-3.8-4.6-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.8 1.8.9 1.9.1.1.1.3 0 .5-.1.2-.1.3-.3.4-.1.2-.3.3-.4.5-.2.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1.3.1 1.7.8 2 .9.3.1.5.2.5.4.1.1.1.6-.2 1.2Z" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">Clínica Demo</p>
              <p className="truncate text-[10px] text-white/50">Agente activo · en línea</p>
            </div>
          </div>
          <span className="w-fit shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[9px] uppercase tracking-wide text-white/55 sm:ml-auto">
            11:42 pm · fuera de horario
          </span>
        </div>
        <div ref={scrollRef} className="no-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto bg-[#111320] p-3.5">
          <div className="mt-auto flex flex-col gap-2">
            {displayMessages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={`max-w-[82%] rounded-xl px-3.5 py-2 text-xs leading-snug sm:text-sm ${
                  m.from === "patient"
                    ? "mr-auto rounded-bl-none bg-white/[0.08] text-white/80"
                    : "ml-auto rounded-br-none bg-[#3d3dff] text-white"
                }`}
              >
                {m.text}
              </motion.div>
            ))}
            {displayTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="ml-auto rounded-xl rounded-br-none bg-[#3d3dff]/50 px-3.5 py-2 text-xs text-white/70"
              >
                escribiendo…
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-row gap-2 lg:w-[180px] lg:flex-col lg:gap-3">
        {steps.map((s) => (
          <div
            key={s.key}
            className={`flex flex-1 items-center gap-2 rounded-lg border px-3 py-2.5 transition-colors duration-400 lg:flex-none ${
              s.on ? "border-[#3d3dff]/50 bg-[#3d3dff]/10" : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                s.on ? "bg-[#3d3dff] text-white" : "bg-white/10 text-white/30"
              }`}
            >
              <Check className="h-3 w-3" />
            </span>
            <span className={`text-[10px] font-medium sm:text-xs ${s.on ? "text-white" : "text-white/40"}`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StaticWhatsApp() {
  return (
    <div className="flex h-full flex-col gap-3 lg:flex-row lg:gap-4">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0d0e16]">
        <div className="flex items-center gap-2.5 border-b border-white/10 bg-[#0a0b12] px-4 py-3">
          <p className="text-sm font-semibold text-white">Clínica Demo</p>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 bg-[#111320] p-3.5">
          <div className="mr-auto max-w-[82%] rounded-xl rounded-bl-none bg-white/[0.08] px-3.5 py-2 text-xs text-white/80">
            Las 9:00, por favor
          </div>
          <div className="ml-auto max-w-[82%] rounded-xl rounded-br-none bg-[#3d3dff] px-3.5 py-2 text-xs text-white">
            ¡Listo! Tu cita quedó agendada para las 9:00 am ✅
          </div>
        </div>
      </div>
      <div className="flex shrink-0 flex-row gap-2 lg:w-[180px] lg:flex-col lg:gap-3">
        {["Mensaje recibido", "Respuesta enviada", "Cita agendada"].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2 rounded-lg border border-[#3d3dff]/50 bg-[#3d3dff]/10 px-3 py-2.5 lg:flex-none">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3d3dff] text-white">
              <Check className="h-3 w-3" />
            </span>
            <span className="text-[10px] font-medium text-white sm:text-xs">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Demo 3 — Página web de estética y bienestar
// ---------------------------------------------------------------------------

type SpaPhase = "intro" | "hold" | "treatments" | "back";
const SPA_PHASES: { name: SpaPhase; duration: number }[] = [
  { name: "intro", duration: 1200 },
  { name: "hold", duration: 1700 },
  { name: "treatments", duration: 2300 },
  { name: "back", duration: 900 },
];

function WebEsteticaDemo({ active, paused }: { active: boolean; paused: boolean }) {
  const phase = usePhaseLoop(SPA_PHASES, active, paused);
  const showTreatments = phase === "treatments";
  const introPlayed = phase !== "intro";
  const zoomed = phase === "hold" || phase === "treatments" || phase === "back";

  return (
    <BrowserChrome address="casalumen.com" light>
      <div
        className="absolute inset-0 flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: showTreatments ? "translateY(-50%)" : "translateY(0%)" }}
      >
        {/* Hero */}
        <div className="relative h-full w-full shrink-0 overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-[5000ms] ease-linear"
            style={{ transform: `scale(${zoomed ? 1.07 : 1})` }}
          >
            <Image
              src="/images/demos/estetica-hero.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 420px, 92vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2b1d13]/80 via-[#2b1d13]/15 to-transparent" />

          <div className="relative flex h-full flex-col justify-end gap-3 p-4 sm:p-6">
            <motion.p
              initial={false}
              animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 10 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.15em] text-white/70"
            >
              Casa Lumen · Estética integral
            </motion.p>
            <motion.h3
              initial={false}
              animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 16 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
              className="max-w-[230px] font-[family-name:var(--font-serif)] text-xl italic leading-tight text-white sm:max-w-[280px] sm:text-3xl"
            >
              Un ritual de calma para tu piel
            </motion.h3>
            <motion.span
              initial={false}
              animate={{ opacity: introPlayed ? 1 : 0, y: introPlayed ? 0 : 12 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.25 }}
              className="inline-flex w-fit items-center rounded-full bg-[#fbf7f1] px-4 py-2 text-xs font-semibold text-[#2b1d13]"
            >
              Reservar sesión
            </motion.span>
          </div>
        </div>

        {/* Tratamientos */}
        <div className="flex h-full w-full shrink-0 flex-col justify-center gap-3 bg-[#fbf7f1] p-4 sm:p-6">
          <p className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.15em] text-[#5a4634]/60">
            Tratamientos
          </p>
          <div className="flex flex-col gap-2">
            {["Ritual facial", "Masaje de bienestar", "Aromaterapia"].map((s, i) => (
              <motion.div
                key={s}
                initial={false}
                animate={{ opacity: showTreatments ? 1 : 0, x: showTreatments ? 0 : -14 }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.08 }}
                className="flex items-center justify-between rounded-lg border border-[#e8ddcd] bg-white px-3.5 py-2.5"
              >
                <span className="text-xs text-[#2b1d13]/80 sm:text-sm">{s}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#b4653c]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function StaticWebEstetica() {
  return (
    <BrowserChrome address="casalumen.com" light>
      <div className="relative h-full w-full overflow-hidden">
        <Image src="/images/demos/estetica-hero.jpg" alt="" fill sizes="(min-width: 1024px) 420px, 92vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2b1d13]/80 via-[#2b1d13]/15 to-transparent" />
        <div className="relative flex h-full flex-col justify-end gap-3 p-4 sm:p-6">
          <p className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.15em] text-white/70">
            Casa Lumen · Estética integral
          </p>
          <h3 className="max-w-[230px] font-[family-name:var(--font-serif)] text-xl italic leading-tight text-white sm:max-w-[280px] sm:text-3xl">
            Un ritual de calma para tu piel
          </h3>
          <span className="inline-flex w-fit items-center rounded-full bg-[#fbf7f1] px-4 py-2 text-xs font-semibold text-[#2b1d13]">
            Reservar sesión
          </span>
        </div>
      </div>
    </BrowserChrome>
  );
}

// ---------------------------------------------------------------------------
// Demo 4 — Agenda automática en calendario
// ---------------------------------------------------------------------------

const ALL_DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const HOURS = ["9:00", "10:00", "11:00", "12:00", "13:00"];
const TARGET_DAY_INDEX = 4; // Viernes
const TARGET_HOUR_INDEX = 2; // 11:00

type CalPhase = "idle" | "request" | "highlight" | "booked" | "toast";
const CAL_PHASES: { name: CalPhase; duration: number }[] = [
  { name: "idle", duration: 700 },
  { name: "request", duration: 1000 },
  { name: "highlight", duration: 900 },
  { name: "booked", duration: 1600 },
  { name: "toast", duration: 2000 },
];

function CalendarAutoDemo({ active, paused }: { active: boolean; paused: boolean }) {
  const isDesktop = useIsDesktop();
  const phase = usePhaseLoop(CAL_PHASES, active, paused);
  const requestVisible = phase === "request" || phase === "highlight";
  const highlighted = phase === "highlight" || phase === "booked" || phase === "toast";
  const eventVisible = phase === "booked" || phase === "toast";
  const toastVisible = phase === "toast";

  const days = isDesktop ? ALL_DAYS : ALL_DAYS.slice(3, 6); // Jue, Vie, Sáb en móvil
  const targetDayInView = days.includes(ALL_DAYS[TARGET_DAY_INDEX]);
  const targetCol = days.indexOf(ALL_DAYS[TARGET_DAY_INDEX]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between gap-2 border-b border-[#e3e5f2] py-3 pl-4 pr-12">
        <div className="flex items-center gap-2">
          <GoogleCalendarIcon className="h-5 w-5" />
          <span className="text-xs font-semibold text-[#1b1c2b] sm:text-sm">Agenda · semana</span>
        </div>
        <span className="rounded-full border border-[#dfe1f5] bg-[#f3f4fb] px-2.5 py-1 text-[9px] uppercase tracking-wide text-[#5559a6]">
          Simulación
        </span>
      </div>

      <div className="relative grid h-[calc(100%-45px)]" style={{ gridTemplateColumns: `44px repeat(${days.length}, 1fr)` }}>
        <div className="border-r border-[#eceefa]" />
        {days.map((d, i) => (
          <div
            key={d}
            className={`flex items-center justify-center border-r border-[#eceefa] py-1.5 text-[10px] font-medium sm:text-xs ${
              i === targetCol && targetDayInView ? "text-[#2927e4]" : "text-[#1b1c2b]/50"
            }`}
          >
            {d}
          </div>
        ))}

        {HOURS.flatMap((h, rowI) => [
          <div
            key={`${h}-label`}
            className="flex items-start justify-end border-r border-t border-[#eceefa] px-1.5 pt-1 text-[8px] text-[#1b1c2b]/35 sm:text-[9px]"
          >
            {h}
          </div>,
          ...days.map((d, colI) => {
            const isTarget = targetDayInView && colI === targetCol && rowI === TARGET_HOUR_INDEX;
            return (
              <div key={`${h}-${d}`} className="relative border-r border-t border-[#eceefa]">
                {isTarget && highlighted && !eventVisible && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.25, 0.55, 0.25] }}
                    transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0.5 rounded-md bg-[#2927e4]/20 ring-1 ring-[#2927e4]/40"
                  />
                )}
                {isTarget && eventVisible && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute inset-0.5 flex flex-col justify-center rounded-md bg-[#2927e4] px-1.5 py-1 text-white"
                  >
                    <span className="truncate text-[8px] font-semibold sm:text-[9px]">Cita · Clínica</span>
                  </motion.div>
                )}
              </div>
            );
          }),
        ])}
      </div>

      {requestVisible && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full border border-[#dfe1f5] bg-white px-3 py-1.5 text-[9px] font-medium text-[#1b1c2b] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.3)] sm:text-[10px]"
        >
          Nueva solicitud · Viernes 11:00
        </motion.div>
      )}

      {toastVisible && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1b1c2b] px-3.5 py-2 text-white shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)]"
        >
          <Check className="h-3.5 w-3.5 text-[#8b8dff]" />
          <span className="text-[10px] font-medium sm:text-xs">Cita agendada</span>
        </motion.div>
      )}
    </div>
  );
}

function StaticCalendar() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-white">
      <div className="flex items-center justify-between gap-2 border-b border-[#e3e5f2] py-3 pl-4 pr-12">
        <div className="flex items-center gap-2">
          <GoogleCalendarIcon className="h-5 w-5" />
          <span className="text-xs font-semibold text-[#1b1c2b] sm:text-sm">Agenda · semana</span>
        </div>
        <span className="rounded-full border border-[#dfe1f5] bg-[#f3f4fb] px-2.5 py-1 text-[9px] uppercase tracking-wide text-[#5559a6]">
          Simulación
        </span>
      </div>
      <div className="flex h-[calc(100%-45px)] items-center justify-center gap-2">
        <div className="rounded-md bg-[#2927e4] px-3 py-2 text-white">
          <span className="text-[10px] font-semibold">Cita · Clínica · Vie 11:00</span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Estructura de cada slide apilado
// ---------------------------------------------------------------------------

type DemoDef = {
  number: string;
  name: string;
  phrase: string;
  Interactive: (props: { active: boolean; paused: boolean }) => ReactNode;
  Static: () => ReactNode;
  dark: boolean;
};

const DEMOS: DemoDef[] = [
  {
    number: "01",
    name: "Página web odontológica",
    phrase: "Un hero que invita a agendar, no solo a mirar.",
    Interactive: WebDentalDemo,
    Static: StaticWebDental,
    dark: true,
  },
  {
    number: "02",
    name: "Automatización en WhatsApp",
    phrase: "Responde y agenda, incluso fuera de horario.",
    Interactive: WhatsAppAutoDemo,
    Static: StaticWhatsApp,
    dark: true,
  },
  {
    number: "03",
    name: "Página web de estética y bienestar",
    phrase: "Una identidad cálida, hecha para reservar.",
    Interactive: WebEsteticaDemo,
    Static: StaticWebEstetica,
    dark: false,
  },
  {
    number: "04",
    name: "Agenda automática en calendario",
    phrase: "Cada cita confirmada, directo a tu calendario.",
    Interactive: CalendarAutoDemo,
    Static: StaticCalendar,
    dark: true,
  },
];

// progress 0 right as the wrapper's top reaches the viewport top (start of pin),
// 1 once the wrapper has scrolled through its own extra height (end of pin).
// Native `position: sticky` can't be used here because the ancestor `ScrollStage`
// sets `overflow-hidden` on the section (see PlatformTitleSequence, which hit the
// same issue) — a translateY computed from scroll progress fakes it instead.
function computeWrapProgress(top: number, _bottom: number, height: number, vh: number) {
  const scrollable = height - vh;
  if (scrollable <= 0) return top <= 0 ? 1 : 0;
  return -top / scrollable;
}

// Fades/slides the card in as its wrapper approaches from below — tracks the
// wrapper's raw position (not the pin progress), so it plays during the
// overlap window too, before the manual "pin" above has engaged.
function computeApproach(top: number, _bottom: number, _height: number, vh: number) {
  return (vh - top) / (vh * 0.4);
}

const OVERLAP_FRACTION = 0.32; // share of each slide's pin window spent exiting under the next

function DemoSlide({ demo, index, isLast }: { demo: DemoDef; index: number; isLast: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const active = useInView(viewRef, { amount: 0.5 });
  const [paused, setPaused] = useState(false);

  const progress = useScrollEdgeProgress(wrapRef, computeWrapProgress);
  const approach = useScrollEdgeProgress(wrapRef, computeApproach);

  const pinTransform = useTransform(progress, (p) => {
    const el = wrapRef.current;
    if (!el) return "translateY(0px)";
    const scrollable = Math.max(el.getBoundingClientRect().height - window.innerHeight, 0);
    return `translateY(${clamp(p, 0, 1) * scrollable}px)`;
  });

  const enter = approach;
  const exit = useTransform(progress, (p) => clamp((p - (1 - OVERLAP_FRACTION)) / OVERLAP_FRACTION, 0, 1));

  const y = useTransform(enter, [0, 1], [46, 0]);
  const opacity = useTransform(enter, [0, 1], [0, 1]);
  const scaleOut = useTransform(exit, [0, 1], [1, 0.95]);
  const darken = useTransform(exit, [0, 1], [0, 0.55]);

  const { Interactive } = demo;

  return (
    <div
      ref={wrapRef}
      className="relative h-[140vh] sm:h-[145vh]"
      style={{ zIndex: index + 1, marginTop: index === 0 ? 0 : "-52vh" }}
    >
      <motion.div
        style={{ transform: pinTransform, willChange: "transform" }}
        className="absolute inset-x-0 top-0 h-[100dvh] overflow-hidden"
      >
        {/* top-28: cards sit a fixed distance from the viewport top within
            their pinned slot, like a sticky-positioned stack. */}
        <div ref={viewRef} className="flex h-full flex-col justify-start px-5 pt-28 sm:px-10 sm:pt-28">
          <motion.div
            style={{ y, opacity, scale: !isLast ? scaleOut : undefined }}
            className="relative mx-auto flex h-[66dvh] w-full max-w-xl flex-col justify-center gap-3 sm:h-[72dvh] sm:max-w-2xl sm:gap-4"
          >
            {!isLast && (
              <motion.div
                aria-hidden="true"
                style={{ opacity: darken }}
                className="pointer-events-none absolute -inset-4 z-30 rounded-2xl bg-black sm:-inset-6"
              />
            )}

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-[#8b8dff]/70">
                  {demo.number} · Demostración
                </p>
                <h3 className="mt-1.5 text-xl font-semibold text-white sm:text-2xl">{demo.name}</h3>
                <p className="mt-1 max-w-sm text-xs text-white/55 sm:text-sm">{demo.phrase}</p>
              </div>
            </div>

            <div className="relative min-h-0 flex-1">
              <Interactive active={active} paused={paused} />
              <PauseControl paused={paused} onToggle={() => setPaused((p) => !p)} light={!demo.dark} />
            </div>

            <DemoDisclaimer dark />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fallback estático (prefers-reduced-motion)
// ---------------------------------------------------------------------------

function StaticDemos() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-14 px-6 py-14">
      <div className="text-center">
        <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Demostraciones ]
        </p>
        <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">Mira lo que podemos construir</h2>
      </div>

      {DEMOS.map((demo) => (
        <div key={demo.number} className="flex flex-col gap-4">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.2em] text-[#8b8dff]/70">
              {demo.number} · Demostración
            </p>
            <h3 className="mt-1.5 text-xl font-semibold text-white sm:text-2xl">{demo.name}</h3>
            <p className="mt-1 text-sm text-white/55">{demo.phrase}</p>
          </div>
          <div className="h-[320px] sm:h-[380px]">
            <demo.Static />
          </div>
          <DemoDisclaimer dark />
        </div>
      ))}

      <div className="text-center">
        <a
          href="#contacto"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a12] transition-transform hover:scale-[1.03]"
        >
          Quiero una demo para mi clínica
        </a>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

export function DemosShowcase() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <StaticDemos />;
  }

  return (
    <div>
      <IntroTitle />
      <div className="relative">
        {DEMOS.map((demo, i) => (
          <DemoSlide key={demo.number} demo={demo} index={i} isLast={i === DEMOS.length - 1} />
        ))}
      </div>
      <div className="relative z-[60] flex justify-center px-6 pb-20 pt-8 sm:pb-28">
        <a
          href="#contacto"
          className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0a0a12] transition-transform hover:scale-[1.03]"
        >
          Quiero una demo para mi clínica
        </a>
      </div>
    </div>
  );
}

