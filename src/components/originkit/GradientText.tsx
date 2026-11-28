"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type GradientTextProps = {
  children: ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
  /** Use the light (bone) sweep instead of the dark (carbon) one — for text on #0E0E0E blocks. */
  invert?: boolean;
};

const CARBON = ["#0E0E0E", "#53524C", "#0E0E0E"];
const BONE = ["#F4F3EF", "#C9C7BE", "#F4F3EF"];

export function GradientText({
  children,
  className = "",
  colors,
  speed = 6,
  invert = false,
}: GradientTextProps) {
  const resolved = colors ?? (invert ? BONE : CARBON);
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
