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
  /** "dark": ink block, bone text (default, for light grounds). "light": bone block, ink text (for #0E0E0E blocks). */
  variant?: "dark" | "light";
};

export function MagneticHoverButton({
  children,
  onClick,
  href,
  className = "",
  strength = 0.35,
  variant = "dark",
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
    "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-none border px-8 py-4 text-[0.95rem] font-semibold uppercase tracking-[0.04em] transition-colors duration-200";
  const palette = isDark
    ? "border-[#0E0E0E] bg-[#0E0E0E] text-[#F4F3EF]"
    : "border-[#F4F3EF] bg-[#F4F3EF] text-[#0E0E0E]";
  const sweep = isDark ? "bg-[#33322C]" : "bg-[#C9C7BE]";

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
    return (
      <motion.a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: springX, y: springY }}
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
      className={`${base} ${palette} ${className}`}
    >
      {content}
    </motion.button>
  );
}
