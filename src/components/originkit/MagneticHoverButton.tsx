"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useRef } from "react";

type MagneticHoverButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  strength?: number;
  /** "dark": solid blue fill, primary CTA (default). "light": outline blue, secondary CTA. */
  variant?: "dark" | "light";
  /** Label shown by the custom cursor while hovering this button. */
  dataCursor?: string;
};

export function MagneticHoverButton({
  children,
  onClick,
  href,
  className = "",
  strength = 0.35,
  variant = "dark",
  dataCursor,
}: MagneticHoverButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const isDark = variant === "dark";
  const base =
    "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full border px-8 py-4 text-[0.95rem] font-semibold tracking-tight transition-colors duration-200";
  const palette = isDark
    ? "border-[#3d3dff] bg-[#3d3dff] text-white"
    : "border-white/20 bg-transparent text-[#F3F4FB] hover:border-[#6366ff]";
  const sweep = isDark ? "bg-[#6366ff]" : "bg-[#3d3dff]/15";

  const content = (
    <>
      <motion.span
        className={`absolute inset-0 ${sweep}`}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{ originX: 0 }}
      />
      <span className="relative z-10">{children}</span>
    </>
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <motion.a
        ref={ref}
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: springX, y: springY }}
        data-cursor={dataCursor}
        className={`${base} ${palette} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      data-cursor={dataCursor}
      className={`${base} ${palette} ${className}`}
    >
      {content}
    </motion.button>
  );
}
