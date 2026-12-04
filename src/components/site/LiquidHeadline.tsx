"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

// Progress 0 as the heading's top reaches 85% of viewport height, 1 by the
// time it's reached the upper third — gives the wipe room to run before the
// heading is fully in view, rather than snapping open at the last moment.
function computeRevealProgress(top: number, _bottom: number, height: number, vh: number) {
  return (vh * 0.85 - top) / (vh * 0.4 + height * 0.3);
}

/**
 * Wraps a section heading so it reveals left-to-right as the user scrolls it
 * into view — a clip-path wipe plus a soft opacity ramp, both driven by
 * `useScrollEdgeProgress` (not framer's `useScroll`, which has a documented
 * hydration-crash risk on this page when many instances share one route).
 */
export function LiquidHeadline({ className, children }: { className?: string; children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const progress = useScrollEdgeProgress(ref, computeRevealProgress);
  const clipPath = useTransform(progress, (p) => `inset(0 ${(1 - p) * 100}% 0 0)`);
  const opacity = useTransform(progress, [0, 1], [0.25, 1]);

  if (prefersReducedMotion) {
    return (
      <h2 ref={ref} className={className}>
        {children}
      </h2>
    );
  }

  return (
    <motion.h2 ref={ref} style={{ clipPath, opacity }} className={className}>
      {children}
    </motion.h2>
  );
}
