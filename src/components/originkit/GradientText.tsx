"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type GradientTextProps = {
  children: ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
  /** Use the plain white sweep instead of the default blue one. */
  invert?: boolean;
};

const BLUE = ["#3d3dff", "#8b8dff", "#2927e4", "#3d3dff"];
const WHITE = ["#F3F4FB", "#C9CBE0", "#F3F4FB"];

export function GradientText({
  children,
  className = "",
  colors,
  speed = 6,
  invert = false,
}: GradientTextProps) {
  const resolved = colors ?? (invert ? WHITE : BLUE);
  const gradient = `linear-gradient(90deg, ${resolved.join(", ")})`;

  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: gradient,
        backgroundSize: "200% 100%",
      }}
      animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    >
      {children}
    </motion.span>
  );
}
