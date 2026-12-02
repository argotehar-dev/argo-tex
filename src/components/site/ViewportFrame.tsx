"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wraps a section in a #121212 frame and shrinks its content to scale(0.91)
 * with rounded corners as it enters view — the "viewport framing" moment
 * used around the Manifiesto and right before the Cierre.
 */
export function ViewportFrame({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative bg-[#121212] py-5 sm:py-8">
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1, borderRadius: 0 }}
        whileInView={prefersReducedMotion ? undefined : { scale: 0.91, borderRadius: 24 }}
        viewport={{ once: false, margin: "-15% 0px -15% 0px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        {children}
      </motion.div>
    </div>
  );
}
