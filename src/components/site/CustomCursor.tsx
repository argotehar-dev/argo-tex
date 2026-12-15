"use client";

import { motion, useMotionValue, useSpring, type SpringOptions } from "framer-motion";
import { useEffect, useState } from "react";

// Over any element with data-cursor="Label", a pill with that label follows the
// pointer. There is no idle dot: it stayed parked mid-screen while scrolling.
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

    // Scrolling moves the page under a still pointer, so the label would be stale.
    const hide = () => setLabel(null);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("scroll", hide);
    };
  }, [enabled, x, y]);

  if (!enabled || !label) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex h-10 items-center justify-center whitespace-nowrap rounded-full bg-white px-[18px] text-xs font-medium text-[#0a0a12] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-135%" }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {label}
    </motion.div>
  );
}
