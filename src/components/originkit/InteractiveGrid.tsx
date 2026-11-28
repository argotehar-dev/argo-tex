"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useState } from "react";
import { Tilt } from "./Tilt";

export type GridItem = {
  title: string;
  description: string;
  icon?: ReactNode;
  index?: string;
};

type InteractiveGridProps = {
  items: GridItem[];
  className?: string;
};

export function InteractiveGrid({ items, className = "" }: InteractiveGridProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className={`grid gap-px bg-[#0E0E0E]/10 sm:grid-cols-3 ${className}`}>
      {items.map((item, i) => {
        const isHovered = hovered === i;
        const isNeighborHovered = hovered !== null && hovered !== i;

        return (
          <motion.div
            key={item.title}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            animate={{ scale: isNeighborHovered ? 0.98 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="bg-[#F4F3EF]"
          >
            <Tilt maxTilt={6} className="h-full">
              <div
                className={`relative flex h-full flex-col overflow-hidden border border-transparent p-8 transition-shadow duration-300 ${
                  isHovered ? "shadow-[0_24px_48px_-24px_rgba(14,14,14,0.35)]" : ""
                }`}
              >
                {item.index && (
                  <span className="mb-6 font-[family-name:var(--font-display)] text-sm tabular-nums text-[#8A897F]">
                    {item.index}
                  </span>
                )}
                {item.icon && <div className="mb-6 h-10 w-10">{item.icon}</div>}
                <h3 className="mb-3 font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-[#0E0E0E]">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-[#53524C]">
                  {item.description}
                </p>
                <motion.span
                  className="mt-6 h-px w-10 bg-[#0E0E0E]"
                  animate={{ width: isHovered ? 48 : 40 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </Tilt>
          </motion.div>
        );
      })}
    </div>
  );
}
