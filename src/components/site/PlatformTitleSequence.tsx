"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { Globe } from "lucide-react";
import { useRef } from "react";
import { GoogleCalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

const WORD = "Plataforma";
const LETTERS = WORD.split("");

// Progress (0..1) phase boundaries across the whole pinned stage.
const PHASE = {
  enterEnd: 0.22, // all letters have slid in
  moveEnd: 0.4, // curve has settled into its calmer shape
  exitEnd: 0.56, // every letter but the final "a" has left
  morphEnd: 0.68, // the "a" has fully turned into the light line
  travelEnd: 0.95, // the line has swept past the 3 nodes
};

const NODES = [
  { key: "web", label: "Tu página web", Icon: Globe, posFrac: 0.12 },
  { key: "whatsapp", label: "Asistente de WhatsApp", Icon: WhatsAppIcon, posFrac: 0.5 },
  { key: "agenda", label: "Agenda automática", Icon: GoogleCalendarIcon, posFrac: 0.88 },
] as const;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}
function lerp(a: number, b: number, f: number) {
  return a + (b - a) * clamp(f, 0, 1);
}

// progress 0 right as the stage's top reaches the viewport top (start of pin),
// 1 once the stage has scrolled through its own extra height (end of pin).
function computeStageProgress(top: number, _bottom: number, height: number, vh: number) {
  const scrollable = height - vh;
  if (scrollable <= 0) return top <= 0 ? 1 : 0;
  return -top / scrollable;
}

function letterState(p: number, index: number, total: number, isLast: boolean) {
  const t = total > 1 ? index / (total - 1) : 0.5;

  const enterFrom = (index / total) * PHASE.enterEnd * 0.7;
  const enterTo = enterFrom + 0.14;
  const enterF = clamp((p - enterFrom) / (enterTo - enterFrom), 0, 1);

  const exitFrom = PHASE.moveEnd + (index / Math.max(total - 1, 1)) * (PHASE.exitEnd - PHASE.moveEnd) * 0.85;
  const exitTo = exitFrom + 0.06;
  const exitF = isLast ? 0 : clamp((p - exitFrom) / (exitTo - exitFrom), 0, 1);

  const amp = p <= PHASE.enterEnd ? 26 : p < PHASE.moveEnd ? lerp(26, 12, (p - PHASE.enterEnd) / (PHASE.moveEnd - PHASE.enterEnd)) : 12;
  const arcY = -amp * Math.sin(Math.PI * t);

  const y = lerp(46, 0, enterF) + (isLast ? 0 : lerp(0, -30, exitF)) + arcY;

  const rotBase = (index % 2 === 0 ? 1 : -1) * 16;
  const rotate = lerp(rotBase, 0, enterF) + (isLast ? 0 : lerp(0, rotBase * 0.6, exitF));

  const scale = lerp(0.82, 1, enterF) - (isLast ? 0 : 0.12 * exitF);
  const blurPx = lerp(9, 0, enterF);

  let opacity = enterF;
  if (!isLast) {
    opacity *= 1 - exitF;
  } else {
    const morphF = clamp((p - PHASE.exitEnd) / (PHASE.morphEnd - PHASE.exitEnd), 0, 1);
    opacity *= 1 - morphF;
  }

  return { y, rotate, scale, blurPx, opacity };
}

function Letter({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const isLast = index === total - 1;
  const transform = useTransform(progress, (p) => {
    const s = letterState(p, index, total, isLast);
    return `translateY(${s.y}px) rotate(${s.rotate}deg) scale(${s.scale})`;
  });
  const opacity = useTransform(progress, (p) => letterState(p, index, total, isLast).opacity);
  const filter = useTransform(progress, (p) => `blur(${letterState(p, index, total, isLast).blurPx}px)`);

  return (
    <motion.span
      aria-hidden="true"
      style={{ transform, opacity, filter, display: "inline-block" }}
      className="select-none"
    >
      {LETTERS[index]}
    </motion.span>
  );
}

function useLineMotion(progress: MotionValue<number>) {
  const scale = useTransform(progress, (p) => {
    if (p <= PHASE.exitEnd) return 0;
    if (p < PHASE.travelEnd) return lerp(0, 1, (p - PHASE.exitEnd) / (PHASE.travelEnd - PHASE.exitEnd));
    return 1;
  });
  const opacity = useTransform(progress, (p) => {
    if (p <= PHASE.exitEnd) return 0;
    if (p < PHASE.morphEnd) return lerp(0, 1, (p - PHASE.exitEnd) / (PHASE.morphEnd - PHASE.exitEnd));
    return 1;
  });
  return { scale, opacity };
}

function NodeChip({
  progress,
  node,
  orientation,
}: {
  progress: MotionValue<number>;
  node: (typeof NODES)[number];
  orientation: "row" | "col";
}) {
  const reveal = useTransform(progress, (p) => {
    const travelT = clamp((p - PHASE.morphEnd) / (PHASE.travelEnd - PHASE.morphEnd), 0, 1);
    return clamp((travelT - node.posFrac + 0.08) / 0.14, 0, 1);
  });
  const opacity = reveal;
  const style = useTransform(reveal, (f) => `translateY(${lerp(14, 0, f)}px) scale(${lerp(0.55, 1, f)})`);
  const positionStyle =
    orientation === "row" ? { left: `${node.posFrac * 100}%` } : { top: `${node.posFrac * 100}%` };

  const Icon = node.Icon;

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, transform: style, ...positionStyle }}
      className={`absolute z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#0d0e16]/90 px-3.5 py-2 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.7)] backdrop-blur-sm ${
        orientation === "col" ? "left-1/2" : "-translate-y-1/2 top-1/2"
      }`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full">
        <Icon className="h-5 w-5" />
      </span>
      <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.08em] text-white/85">
        {node.label}
      </span>
    </motion.div>
  );
}

function AnimatedSequence({ progress }: { progress: MotionValue<number> }) {
  const line = useLineMotion(progress);

  return (
    <div className="relative h-full w-full">
      <div
        className="absolute inset-0 flex items-center justify-center px-4"
        style={{ perspective: 900 }}
      >
        <div className="flex items-center justify-center leading-none tracking-tight text-white text-[14vw] sm:text-[11vw] md:text-7xl lg:text-8xl">
          {LETTERS.map((_, i) => (
            <Letter key={i} progress={progress} index={i} total={LETTERS.length} />
          ))}
        </div>
      </div>

      {/* Horizontal light line (desktop / tablet) */}
      <div className="absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 md:block">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: line.scale, opacity: line.opacity, transformOrigin: "left center" }}
          className="mx-auto h-[3px] w-[82%] rounded-full bg-[linear-gradient(90deg,#6366ff,#8b8dff,#6366ff)] shadow-[0_0_24px_4px_rgba(99,102,255,0.55)]"
        />
        <div className="relative mx-auto w-[82%]">
          {NODES.map((node) => (
            <NodeChip key={node.key} progress={progress} node={node} orientation="row" />
          ))}
        </div>
      </div>

      {/* Vertical light line (mobile) */}
      <div className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 max-md:block">
        <div className="relative mx-auto h-[70%] w-px">
          <motion.div
            aria-hidden="true"
            style={{
              left: "calc(50% - 1.5px)",
              scaleY: line.scale,
              opacity: line.opacity,
              transformOrigin: "top center",
            }}
            className="absolute top-0 h-full w-[3px] rounded-full bg-[linear-gradient(180deg,#6366ff,#8b8dff,#6366ff)] shadow-[0_0_24px_4px_rgba(99,102,255,0.55)]"
          />
          {NODES.map((node) => (
            <NodeChip key={node.key} progress={progress} node={node} orientation="col" />
          ))}
        </div>
      </div>
    </div>
  );
}

function StaticFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-4 text-center">
      <span
        aria-hidden="true"
        className="leading-none tracking-tight text-white text-[14vw] sm:text-[11vw] md:text-7xl lg:text-8xl"
      >
        {WORD}
      </span>
    </div>
  );
}

export function PlatformTitleSequence() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const progress = useScrollEdgeProgress(stageRef, computeStageProgress);

  // Manual "pin" instead of `position: sticky`: the section this lives in is
  // wrapped by ScrollStage, which sets `overflow-hidden` + a transform on an
  // ancestor — both break native sticky positioning in every browser. Faking
  // it with a translateY computed from scroll progress works regardless.
  const pinY = useTransform(progress, (p) => {
    const el = stageRef.current;
    if (!el) return 0;
    const scrollable = Math.max(el.getBoundingClientRect().height - window.innerHeight, 0);
    return p * scrollable;
  });
  const pinTransform = useTransform(pinY, (y) => `translateY(${y}px)`);

  if (prefersReducedMotion) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <StaticFallback />
      </div>
    );
  }

  return (
    <div ref={stageRef} className="relative h-[230vh] sm:h-[230vh] md:h-[210vh]">
      <h2 className="sr-only">Plataforma</h2>
      <motion.div
        style={{ transform: pinTransform, willChange: "transform" }}
        className="absolute inset-x-0 top-0 h-[100dvh] overflow-hidden"
      >
        <AnimatedSequence progress={progress} />
      </motion.div>
    </div>
  );
}
