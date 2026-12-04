"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";

// 0 as the section's top approaches from below (still mostly off-screen),
// 1 once it has risen into its settled position — used to pull the panel
// up over the previous section's tail like a curtain, instead of waiting
// for a flat scroll past empty space.
function computeRise(top: number, _bottom: number, _height: number, vh: number) {
  return (vh * 0.95 - top) / (vh * 0.55);
}

/**
 * Pulls the wrapped section up over the end of the previous one (negative
 * margin, so there's no flat empty gap) and animates it rising into place
 * with a soft fade as it settles — the Hero -> Sistema handoff.
 */
export function CurtainReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const progress = useScrollEdgeProgress(ref, computeRise);
  const y = useTransform(progress, (p) => `${(1 - p) * 9}vh`);
  const opacity = useTransform(progress, (p) => 0.4 + p * 0.6);

  if (prefersReducedMotion) {
    return <div className="relative z-10 -mt-[12vh] sm:-mt-[16vh]">{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y, opacity }} className="relative z-10 -mt-[12vh] sm:-mt-[16vh]">
      {children}
    </motion.div>
  );
}
