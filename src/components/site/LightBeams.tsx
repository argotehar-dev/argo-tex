"use client";

import { motion } from "framer-motion";

const BEAMS = [
  { left: "50%", w: "55%", h: "70%", color: "rgba(61,61,255,0.45)", delay: 0 },
  { left: "28%", w: "30%", h: "50%", color: "rgba(99,102,255,0.35)", delay: -3 },
  { left: "72%", w: "32%", h: "55%", color: "rgba(43,43,220,0.35)", delay: -6 },
];

/** Volumetric blue light beams, built from blurred CSS gradients — no images. */
export function LightBeams({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {BEAMS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute top-[-15%] -translate-x-1/2 rounded-full blur-3xl"
          style={{ left: b.left, width: b.w, height: b.h, background: `radial-gradient(closest-side, ${b.color}, transparent 70%)` }}
          animate={{ y: ["0%", "-4%", "0%"], scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: b.delay }}
        />
      ))}
    </div>
  );
}
