"use client";

import { motion, useMotionValue, useSpring, type SpringOptions } from "framer-motion";
import { useEffect, useState } from "react";

// Any element with data-cursor="Label" expands the dot into a pill carrying
// that label while the pointer is over it (demo tabs/panels, primary CTAs).
const SPRING: SpringOptions = { stiffness: 300, damping: 30, mass: 0.6 };

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    function handleMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? null);
    }

    document.body.style.cursor = "none";
    window.addEventListener("mousemove", handleMove);
    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", handleMove);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: label ? "auto" : 8,
        height: label ? 40 : 8,
        paddingLeft: label ? 18 : 0,
        paddingRight: label ? 18 : 0,
        opacity: label ? 1 : 0.7,
      }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {label && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.08 }}
          className="whitespace-nowrap text-xs font-medium text-[#0a0a12]"
        >
          {label}
        </motion.span>
      )}
    </motion.div>
  );
}
