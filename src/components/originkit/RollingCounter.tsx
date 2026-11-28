"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type RollingCounterProps = {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block h-[1.1em] w-[0.62em] overflow-hidden tabular-nums">
      <motion.span
        key={value}
        className="absolute inset-0 flex items-center justify-center"
        initial={{ y: "60%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {value}
      </motion.span>
    </span>
  );
}

export function RollingCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 1.4,
  className = "",
}: RollingCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, duration]);

  const digits = String(display).split("");

  return (
    <span ref={ref} className={`inline-flex items-baseline font-semibold ${className}`}>
      {prefix}
      {digits.map((d, i) => (
        <Digit key={i} value={d} />
      ))}
      {suffix}
    </span>
  );
}
