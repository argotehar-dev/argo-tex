"use client";

import { motion, useReducedMotion } from "framer-motion";

const WAVES = [
  { top: "62%", opacity: 0.35, duration: 22, delay: 0 },
  { top: "74%", opacity: 0.28, duration: 26, delay: -6 },
  { top: "86%", opacity: 0.22, duration: 30, delay: -14 },
];

/** Slow, subtle blue light waves for the hero floor — no images, transform/opacity only. */
export function LightWaves({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden ${className}`}
      aria-hidden="true"
      style={{
        WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 92%)",
        maskImage: "linear-gradient(to top, black 0%, transparent 92%)",
      }}
    >
      {WAVES.map((w, i) => (
        <motion.div
          key={i}
          className="absolute inset-x-[-20%] h-40"
          style={{
            top: w.top,
            background:
              "linear-gradient(90deg, transparent, rgba(99,102,255,0.9), rgba(61,61,255,0.6), transparent)",
            filter: "blur(28px)",
            opacity: w.opacity,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : { x: ["-6%", "6%", "-6%"], scaleX: [1, 1.12, 1] }
          }
          transition={{
            duration: w.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: w.delay,
          }}
        />
      ))}
    </div>
  );
}
