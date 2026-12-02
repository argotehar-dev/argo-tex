"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { GoogleCalendarIcon, WhatsAppIcon } from "./icons";

type Sender = "user" | "agent";

type ChatMessage = {
  id: string;
  sender: Sender;
  text: string;
};

type Booking = { label: string; kind: "normal" | "prioritaria" } | null;

type CardFlags = { newMessage: boolean; calendar: boolean; confirmed: boolean };

type CaseId = "A" | "B";

type Step =
  | { kind: "typing"; delay: number; on: boolean }
  | { kind: "agent"; delay: number; text: string; flags?: Partial<CardFlags> }
  | { kind: "patient"; delay: number; text: string }
  | { kind: "booking"; delay: number; label: string; bookingKind: "normal" | "prioritaria"; text: string }
  | { kind: "hold"; delay: number };

const CASE_A: Step[] = [
  { kind: "typing", delay: 200, on: true },
  {
    kind: "agent",
    delay: 900,
    text: "¡Hola! Soy el asistente virtual de Clínica Demo. ¿En qué puedo ayudarte?",
  },
  { kind: "patient", delay: 1700, text: "Quiero pedir una cita" },
  { kind: "typing", delay: 300, on: true },
  {
    kind: "agent",
    delay: 850,
    text: "Claro, tengo disponible 10:00 am, 1:30 pm y 4:30 pm.",
    flags: { newMessage: true, calendar: true },
  },
  { kind: "patient", delay: 1900, text: "4:30 pm está bien" },
  { kind: "typing", delay: 300, on: true },
  {
    kind: "booking",
    delay: 900,
    label: "4:30 pm",
    bookingKind: "normal",
    text: "¡Listo! Tu cita quedó confirmada.",
  },
  { kind: "hold", delay: 6000 },
];

const CASE_B: Step[] = [
  { kind: "typing", delay: 200, on: true },
  {
    kind: "agent",
    delay: 900,
    text: "¡Hola! Soy el asistente virtual de Clínica Demo. ¿En qué puedo ayudarte?",
  },
  { kind: "patient", delay: 1700, text: "Me duele mucho una muela" },
  { kind: "typing", delay: 300, on: true },
  {
    kind: "agent",
    delay: 1000,
    text:
      "No puedo diagnosticar ni recetar por este medio. Si es una urgencia, busca atención inmediata. ¿Quieres una cita prioritaria hoy mismo?",
    flags: { newMessage: true },
  },
  { kind: "patient", delay: 1900, text: "Sí, por favor" },
  { kind: "typing", delay: 300, on: true },
  {
    kind: "booking",
    delay: 900,
    label: "Hoy 5:00 pm",
    bookingKind: "prioritaria",
    text: "¡Listo! Tu cita prioritaria quedó confirmada.",
  },
  { kind: "hold", delay: 6000 },
];

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return `m${idCounter}`;
}

const STATIC_MESSAGES: ChatMessage[] = [
  { id: "s1", sender: "agent", text: "¡Hola! Soy el asistente virtual de Clínica Demo. ¿En qué puedo ayudarte?" },
  { id: "s2", sender: "user", text: "Quiero pedir una cita" },
  { id: "s3", sender: "agent", text: "Claro, tengo disponible 10:00 am, 1:30 pm y 4:30 pm." },
  { id: "s4", sender: "user", text: "4:30 pm está bien" },
  { id: "s5", sender: "agent", text: "¡Listo! Tu cita quedó confirmada." },
];

export type CardFlagsPublic = CardFlags;

export function HeroWhatsAppDemo({
  onCardFlags,
}: {
  onCardFlags?: (flags: CardFlags) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [booking, setBooking] = useState<Booking>(null);
  const [cardFlags, setCardFlags] = useState<CardFlags>({ newMessage: false, calendar: false, confirmed: false });
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const displayMessages = prefersReducedMotion ? STATIC_MESSAGES : messages;
  const displayBooking: Booking = useMemo(
    () => (prefersReducedMotion ? { label: "4:30 pm", kind: "normal" } : booking),
    [prefersReducedMotion, booking],
  );
  const displayCardFlags: CardFlags = useMemo(
    () =>
      prefersReducedMotion
        ? { newMessage: true, calendar: true, confirmed: true }
        : cardFlags,
    [prefersReducedMotion, cardFlags],
  );

  useEffect(() => {
    onCardFlags?.(displayCardFlags);
  }, [displayCardFlags, onCardFlags]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }, [displayMessages, typing, displayBooking, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let mounted = true;
    let caseId: CaseId = "A";
    let timer: number | undefined;

    function resetFor(next: CaseId) {
      caseId = next;
      setMessages([]);
      setTyping(false);
      setBooking(null);
      setCardFlags({ newMessage: false, calendar: false, confirmed: false });
    }

    function runStep(steps: Step[], index: number) {
      if (!mounted) return;
      if (pausedRef.current) {
        timer = window.setTimeout(() => runStep(steps, index), 250);
        return;
      }
      if (index >= steps.length) {
        setVisible(false);
        timer = window.setTimeout(() => {
          if (!mounted) return;
          resetFor(caseId === "A" ? "B" : "A");
          setVisible(true);
          timer = window.setTimeout(() => runStep(caseId === "A" ? CASE_A : CASE_B, 0), 60);
        }, 420);
        return;
      }

      const step = steps[index];
      timer = window.setTimeout(() => {
        if (!mounted) return;
        if (pausedRef.current) {
          runStep(steps, index);
          return;
        }
        switch (step.kind) {
          case "typing":
            setTyping(step.on);
            break;
          case "agent":
            setTyping(false);
            setMessages((prev) => [...prev, { id: nextId(), sender: "agent", text: step.text }]);
            if (step.flags) setCardFlags((prev) => ({ ...prev, ...step.flags }));
            break;
          case "patient":
            setMessages((prev) => [...prev, { id: nextId(), sender: "user", text: step.text }]);
            break;
          case "booking":
            setTyping(false);
            setMessages((prev) => [...prev, { id: nextId(), sender: "agent", text: step.text }]);
            setBooking({ label: step.label, kind: step.bookingKind });
            setCardFlags((prev) => ({ ...prev, confirmed: true }));
            break;
          case "hold":
            break;
        }
        runStep(steps, index + 1);
      }, step.delay);
    }

    runStep(CASE_A, 0);

    return () => {
      mounted = false;
      if (timer) window.clearTimeout(timer);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="mx-auto w-full overflow-hidden">
      <div className="relative overflow-hidden bg-[#0d0e16]">
        <div className="flex flex-col gap-1.5 border-b border-white/10 bg-[#0a0b12] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <WhatsAppIcon className="h-6 w-6 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">Clínica Demo</p>
              <p className="truncate text-[11px] text-white/55">Agente activo &middot; en línea</p>
            </div>
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Reanudar demostración" : "Pausar demostración"}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/40 transition-colors hover:text-white/80"
              >
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
            )}
          </div>
          <span className="self-start rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[0.55rem] uppercase tracking-[0.08em] text-white/55">
            Demostración
          </span>
        </div>

        <div
          ref={scrollRef}
          className="no-scrollbar flex h-[300px] flex-col gap-2 overflow-y-auto overflow-x-hidden bg-[#111320] p-4"
        >
          <motion.div
            className="mt-auto flex flex-col gap-2"
            animate={{ opacity: visible ? 1 : 0 }}
            transition={{ duration: 0.35 }}
          >
            <AnimatePresence initial={false}>
              {displayMessages.map((m) => (
                <Bubble key={m.id} sender={m.sender} reducedMotion={!!prefersReducedMotion}>
                  {m.text}
                </Bubble>
              ))}
              {typing && (
                <motion.div
                  key="typing"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mr-auto rounded-xl rounded-bl-none bg-white/[0.08] px-4 py-2.5 text-sm text-white/50"
                >
                  escribiendo…
                </motion.div>
              )}
              {displayBooking && (
                <motion.div
                  key="calendar"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="flex items-center gap-3 rounded-lg border border-[#3d3dff]/30 bg-[#0a0b12] px-4 py-3"
                >
                  <GoogleCalendarIcon className="h-7 w-7 shrink-0" />
                  <div className="min-w-0 leading-tight">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#8b8dff]">
                      {displayBooking.kind === "prioritaria" ? "Cita prioritaria confirmada" : "Cita confirmada"}
                    </p>
                    <p className="truncate text-sm font-medium text-white">
                      Clínica Demo &middot; {displayBooking.label}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Bubble({
  children,
  sender,
  reducedMotion,
}: {
  children: React.ReactNode;
  sender: Sender;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-snug ${
        sender === "user"
          ? "ml-auto rounded-br-none bg-[#3d3dff] text-white"
          : "mr-auto rounded-bl-none bg-white/[0.08] text-white/80"
      }`}
    >
      {children}
    </motion.div>
  );
}
