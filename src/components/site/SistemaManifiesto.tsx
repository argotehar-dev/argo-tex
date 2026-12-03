"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { Clock3, MoonStar, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { GradientText } from "@/components/originkit/GradientText";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";
import { SpotlightOverlay, useSpotlight } from "@/components/site/Spotlight";

const MANIFESTO =
  "Argo-tex une tu página web, un agente de WhatsApp con IA y tu agenda en un solo sistema: lo que antes eran tres herramientas sueltas ahora responde, califica y agenda por ti, incluso mientras duermes.";

const WORDS = MANIFESTO.split(" ");

const METRICS = [
  { icon: Clock3, value: "< 5s", label: "Respuesta" },
  { icon: MoonStar, value: "24/7", label: "Disponibilidad" },
  { icon: ShieldCheck, value: "0", label: "Citas perdidas" },
];

// progress 0 when the paragraph's top reaches 85% of viewport height, 1 when its bottom reaches 35%
function computeRevealProgress(top: number, _bottom: number, height: number, vh: number) {
  return (vh * 0.85 - top) / (vh * 0.5 + height * 0.5);
}

function Word({ word, progress, index, total }: { word: string; progress: MotionValue<number>; index: number; total: number }) {
  const from = (index / total) * 0.85;
  const to = from + 0.18;
  const f = useTransform(progress, (p) => Math.min(1, Math.max(0, (p - from) / (to - from))));
  const opacity = f;
  const blur = useTransform(f, (v) => `blur(${(1 - v) * 6}px)`);

  return (
    <>
      <motion.span style={{ opacity, filter: blur }}>{word}</motion.span>{" "}
    </>
  );
}

function MetricCard({ metric }: { metric: (typeof METRICS)[number] }) {
  const { ref, onMouseMove } = useSpotlight();
  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm"
    >
      <SpotlightOverlay />
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
        <metric.icon className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <p className="text-4xl text-white">{metric.value}</p>
      <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.15em] text-white/50">
        {metric.label}
      </p>
    </div>
  );
}

export function SistemaManifiesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const progress = useScrollEdgeProgress(ref, computeRevealProgress);

  return (
    <div className="mx-auto max-w-[1300px]">
      <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
        [ Sistema ]
      </p>
      <h2 className="mb-10 max-w-2xl text-4xl leading-[1.08] text-white sm:text-5xl">
        Un solo sistema que{" "}
        <span className="font-[family-name:var(--font-serif)] italic font-normal">
          <GradientText>atiende, responde y agenda</GradientText>
        </span>
      </h2>

      {prefersReducedMotion ? (
        <p className="max-w-2xl text-xl leading-relaxed text-white/80 sm:text-2xl">{MANIFESTO}</p>
      ) : (
        <p ref={ref} className="max-w-2xl text-xl leading-relaxed sm:text-2xl">
          {WORDS.map((word, i) => (
            <Word key={`${word}-${i}`} word={word} progress={progress} index={i} total={WORDS.length} />
          ))}
        </p>
      )}

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {METRICS.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </div>
  );
}
