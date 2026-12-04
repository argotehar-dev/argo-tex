"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { Calendar, Globe, MessageCircleOff } from "lucide-react";
import { useRef, useSyncExternalStore } from "react";
import { LiquidHeadline } from "@/components/site/LiquidHeadline";
import { SpotlightOverlay, useSpotlight } from "@/components/site/Spotlight";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

const TABS = [
  {
    id: "whatsapp",
    number: "01",
    label: "Chats de WhatsApp sin responder",
    icon: MessageCircleOff,
    body:
      "Cada mensaje que tarda horas en respuesta es un cliente que ya escribió a otro negocio. Nuestro agente de WhatsApp responde precios, horarios y disponibilidad al instante, también de madrugada.",
    points: ["Respuesta en menos de 5 segundos", "Atiende fuera de horario", "Nunca deja un mensaje sin leer"],
  },
  {
    id: "agenda",
    number: "02",
    label: "Citas agendadas a mano y cruces de horario",
    icon: Calendar,
    body:
      "Una libreta o un chat no evita que dos personas reserven la misma hora. Cada cita confirmada por el agente se escribe directo en tu Google Calendar, sin cruces ni dobles reservas.",
    points: ["Sincronizado con tu calendario real", "Confirmación automática al cliente", "Cero dobles reservas"],
  },
  {
    id: "web",
    number: "03",
    label: "Web con visitas que no agendan",
    icon: Globe,
    body:
      "Tráfico que entra y se va sin dejar nada es presupuesto perdido. Diseñamos cada página para que el siguiente paso —escribir o agendar— esté siempre a un clic, no escondido.",
    points: ["Llamados a la acción en cada sección", "Carga rápida, pensada para móvil", "Conectada a tu agente de WhatsApp"],
  },
];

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

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

// Cards are `sticky top-28` (112px), so once stuck their own rect stays put —
// we read the WRAPPER's (non-sticky) bottom edge instead: far below means the
// card still has its full scroll life ahead, and as that edge nears the
// sticky offset the next card is about to arrive and cover this one.
const STICKY_OFFSET = 112;

function computeCoverProgress(_top: number, bottom: number, _height: number, vh: number) {
  const window_ = vh * 0.45;
  return 1 - clamp((bottom - STICKY_OFFSET) / window_, 0, 1);
}

function ProblemCard({
  tab,
  index,
  isLast,
  enableStackMotion,
}: {
  tab: (typeof TABS)[number];
  index: number;
  isLast: boolean;
  enableStackMotion: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const progress = useScrollEdgeProgress(wrapRef, computeCoverProgress);
  const scale = useTransform(progress, [0, 1], [1, 0.96]);
  const { ref: spotRef, onMouseMove } = useSpotlight<HTMLDivElement>();

  return (
    <div ref={wrapRef} className="relative lg:h-[58vh]" style={{ zIndex: index + 1 }}>
      <div className="lg:sticky lg:top-28">
        <motion.div
          ref={spotRef}
          onMouseMove={onMouseMove}
          style={{ scale: enableStackMotion && !isLast ? scale : undefined }}
          data-cursor="Explorar"
          className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <SpotlightOverlay />

          <div className="flex items-center justify-between gap-4">
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/35">
              {tab.number}
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
              <tab.icon className="h-6 w-6" strokeWidth={1.75} />
            </span>
          </div>

          <h3 className="text-xl font-medium leading-snug text-white sm:text-2xl">{tab.label}</h3>
          <p className="max-w-md text-base leading-relaxed text-white/70">{tab.body}</p>

          <ul className="mt-auto flex flex-col gap-2.5 border-t border-white/10 pt-6">
            {tab.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366ff]" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export function ProblemSelector() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const enableStackMotion = isDesktop && !prefersReducedMotion;

  return (
    <div className="mx-auto max-w-[1300px]">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
            02 · Problemas
          </p>
          <LiquidHeadline className="max-w-sm text-4xl leading-[1.08] text-white sm:text-5xl">
            Empieza por{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal">tu problema</span>
          </LiquidHeadline>
        </div>

        <div className="flex flex-col gap-6 lg:block lg:gap-0">
          {TABS.map((tab, i) => (
            <ProblemCard
              key={tab.id}
              tab={tab}
              index={i}
              isLast={i === TABS.length - 1}
              enableStackMotion={enableStackMotion}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
