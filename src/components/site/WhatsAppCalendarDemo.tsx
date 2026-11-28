"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GoogleCalendarIcon, WhatsAppIcon } from "./icons";

const STEP_MS = 3400;

export function WhatsAppCalendarDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springX = useSpring(px, { stiffness: 150, damping: 20 });
  const springY = useSpring(py, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [0, 1], [8, -8]);
  const rotateY = useTransform(springX, [0, 1], [-10, 10]);

  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 4), STEP_MS);
    return () => clearInterval(id);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1400 }}
      className="mx-auto w-full max-w-sm"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-none border border-[#0E0E0E]/15 bg-white shadow-[0_40px_80px_-30px_rgba(14,14,14,0.45)]"
      >
        <div className="flex items-center gap-3 border-b border-[#0E0E0E]/10 bg-[#0E0E0E] px-5 py-4">
          <WhatsAppIcon className="h-7 w-7 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-[#F4F3EF]">Clínica Dental Rivas</p>
            <p className="text-xs text-[#8A897F]">Agente activo &middot; en línea</p>
          </div>
        </div>

        <div className="flex min-h-[260px] flex-col justify-end gap-3 bg-[#ECEADF] p-5">
          <AnimatePresence initial={false}>
            {step >= 0 && (
              <Bubble key="patient" align="left" delay={0}>
                Hola, me duele una muela. ¿Tienen cita para mañana?
              </Bubble>
            )}
            {step >= 1 && (
              <Bubble key="agent" align="right" delay={0.1}>
                Claro, María. Tengo disponible mañana 4:30 pm con el Dr. Rivas. ¿Te la reservo?
              </Bubble>
            )}
            {step >= 2 && (
              <Bubble key="confirm" align="left" delay={0.1}>
                Sí, por favor 🙏
              </Bubble>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex items-center gap-3 border border-[#0E0E0E]/15 bg-white px-4 py-3"
              >
                <GoogleCalendarIcon className="h-8 w-8 shrink-0" />
                <div className="leading-tight">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#34A853]">
                    Cita confirmada
                  </p>
                  <p className="text-sm font-medium text-[#0E0E0E]">
                    Mañana &middot; 4:30 pm &middot; Dr. Rivas
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function Bubble({
  children,
  align,
  delay,
}: {
  children: React.ReactNode;
  align: "left" | "right";
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className={`max-w-[80%] px-4 py-2.5 text-sm leading-snug ${
        align === "right"
          ? "ml-auto bg-[#0E0E0E] text-[#F4F3EF]"
          : "bg-white text-[#0E0E0E] shadow-sm"
      }`}
    >
      {children}
    </motion.div>
  );
}
