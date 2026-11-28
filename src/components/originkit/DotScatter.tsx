"use client";

import { useRef } from "react";

type DotScatterProps = {
  className?: string;
  dotColor?: string;
  spacing?: number;
  radius?: number;
  /** Use light (bone) dots instead of dark (ink) ones — for use on #0E0E0E blocks. */
  invert?: boolean;
};

export function DotScatter({
  className = "",
  dotColor,
  spacing = 22,
  radius = 220,
  invert = false,
}: DotScatterProps) {
  const resolvedColor = dotColor ?? (invert ? "244,243,239" : "14,14,14");
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  function handleMouseLeave() {
    ref.current?.style.setProperty("--x", "-9999px");
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`pointer-events-auto absolute inset-0 ${className}`}
      style={
        {
          "--x": "-9999px",
          "--y": "-9999px",
          backgroundImage: `radial-gradient(circle, rgba(${resolvedColor},0.5) 1px, transparent 1px)`,
          backgroundSize: `${spacing}px ${spacing}px`,
          maskImage: `radial-gradient(${radius}px ${radius}px at var(--x) var(--y), black, transparent)`,
          WebkitMaskImage: `radial-gradient(${radius}px ${radius}px at var(--x) var(--y), black, transparent)`,
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(${resolvedColor},0.22) 1px, transparent 1px)`,
          backgroundSize: `${spacing}px ${spacing}px`,
        }}
      />
    </div>
  );
}
