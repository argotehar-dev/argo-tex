"use client";

import { motion, useMotionTemplate, useReducedMotion, useTransform } from "framer-motion";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { useScrollEdgeProgress } from "./useScrollEdgeProgress";

type Strength = "strong" | "soft" | "heroExit" | "none";

const CONFIG: Record<
  Exclude<Strength, "none">,
  { overlap: number; scale: number; darken: number; tilt: number; radius: number; exitStart: number; shadow: boolean }
> = {
  strong: { overlap: 48, scale: 0.06, darken: 0.4, tilt: 5, radius: 28, exitStart: 0.72, shadow: true },
  soft: { overlap: 28, scale: 0.03, darken: 0.22, tilt: 2.5, radius: 20, exitStart: 0.72, shadow: false },
  // Used only by the Hero: no enter-overlap (it's the first section, nothing to rise over),
  // just a long, early-starting exit so it visibly shrinks/darkens/tilts as Plataforma rises over it.
  heroExit: { overlap: 0, scale: 0.08, darken: 0.5, tilt: 6, radius: 0, exitStart: 0.12, shadow: false },
};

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

// progress 0 when the element's top reaches the viewport bottom, 1 when it reaches 55% of viewport height
function computeEnter(top: number, _bottom: number, _height: number, vh: number) {
  return (vh - top) / (vh * 0.45);
}

// progress 0 when the element's top reaches the viewport top, 1 when its bottom does
function computeExit(top: number, _bottom: number, height: number) {
  return height > 0 ? -top / height : 0;
}

/**
 * Wraps a section with a scroll-linked layered transition: it rises over the
 * previous section with rounded top corners and a cast shadow while entering,
 * and gently shrinks, darkens and tilts in 3D as it is covered by the next one.
 * Native scroll only — no hijacking, fully reversible, transform/opacity driven.
 * The wrapping element and its ref never change shape across renders, so the
 * underlying useScroll subscriptions stay stable through hydration.
 */
export function ScrollStage({
  children,
  strength = "soft",
  className = "",
}: {
  children: ReactNode;
  strength?: Strength;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const enterProgress = useScrollEdgeProgress(ref, computeEnter);
  const exitProgress = useScrollEdgeProgress(ref, computeExit);

  const active = strength !== "none" && isDesktop && !prefersReducedMotion;
  const cfg = strength === "none" ? CONFIG.soft : CONFIG[strength];

  const y = useTransform(enterProgress, [0, 1], [cfg.overlap + 20, 0]);
  const opacity = useTransform(enterProgress, [0, 1], [0.001, 1]);
  const radius = useTransform(enterProgress, [0, 1], [cfg.radius, 0]);
  const scale = useTransform(exitProgress, [cfg.exitStart, 1], [1, 1 - cfg.scale]);
  const rotateX = useTransform(exitProgress, [cfg.exitStart, 1], [0, cfg.tilt]);
  const darken = useTransform(exitProgress, [cfg.exitStart, 1], [0, cfg.darken]);

  const shadowBlur = useTransform(enterProgress, [0, 1], [0, 70]);
  const shadowOpacity = useTransform(enterProgress, [0, 1], [0, 0.55]);
  const boxShadow = useMotionTemplate`0px -20px ${shadowBlur}px -8px rgba(0,0,0,${shadowOpacity})`;

  const activeStyle = {
    y,
    opacity,
    scale,
    rotateX,
    borderTopLeftRadius: radius,
    borderTopRightRadius: radius,
    marginTop: -cfg.overlap,
    boxShadow: cfg.shadow ? boxShadow : undefined,
    transformPerspective: 1400,
    willChange: "transform, opacity",
  };

  return (
    <motion.div
      ref={ref}
      style={active ? activeStyle : undefined}
      initial={!active && strength !== "none" ? { opacity: 0, y: 16 } : undefined}
      whileInView={!active && strength !== "none" ? { opacity: 1, y: 0 } : undefined}
      viewport={!active && strength !== "none" ? { once: true, margin: "-10% 0px" } : undefined}
      transition={!active && strength !== "none" ? { duration: 0.5, ease: "easeOut" } : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      {active && (
        <motion.div
          style={{ opacity: darken }}
          className="pointer-events-none absolute inset-0 z-10 bg-black"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
}
