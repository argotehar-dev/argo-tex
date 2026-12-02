"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { CalendarCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { useRef, useState, type RefObject } from "react";
import { type CardFlagsPublic, HeroWhatsAppDemo } from "./HeroWhatsAppDemo";
import { useScrollEdgeProgress } from "./useScrollEdgeProgress";

// progress 0 when the section's top reaches the viewport top, 1 when its bottom does
function computeSectionProgress(top: number, _bottom: number, height: number) {
  return height > 0 ? -top / height : 0;
}

function FloatingCard({
  active,
  depth,
  springX,
  springY,
  className,
  icon,
  label,
}: {
  active: boolean;
  depth: number;
  springX: ReturnType<typeof useSpring>;
  springY: ReturnType<typeof useSpring>;
  className: string;
  icon: React.ReactNode;
  label: string;
}) {
  const x = useTransform(springX, [0, 1], [-depth, depth]);
  const y = useTransform(springY, [0, 1], [-depth, depth]);

  return (
    <motion.div
      style={{ x, y }}
      initial={false}
      animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`pointer-events-none absolute z-30 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#0d0e16]/95 px-3.5 py-2.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.85)] backdrop-blur-sm lg:flex ${className}`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
        {icon}
      </span>
      <span className="whitespace-nowrap text-xs font-medium text-white/80">{label}</span>
    </motion.div>
  );
}

export function HeroPhoneStage({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [cardFlags, setCardFlags] = useState<CardFlagsPublic>({
    newMessage: false,
    calendar: false,
    confirmed: false,
  });

  // Resting tilt so the 3D perspective reads even before the cursor moves.
  const BASE_ROTATE_X = -9;
  const BASE_ROTATE_Y = 15;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springX = useSpring(px, { stiffness: 120, damping: 20 });
  const springY = useSpring(py, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [0, 1], [BASE_ROTATE_X + 8, BASE_ROTATE_X - 8]);
  const rotateY = useTransform(springX, [0, 1], [BASE_ROTATE_Y - 10, BASE_ROTATE_Y + 10]);

  const scrollYProgress = useScrollEdgeProgress(sectionRef, computeSectionProgress);
  const scrollRotateY = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const rotateYCombined = useTransform(
    [rotateY, scrollRotateY],
    ([ry, sry]: number[]) => ry + sry,
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const el = stageRef.current;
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
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-sm py-4 lg:py-8"
      style={{ perspective: 1600 }}
    >
      <FloatingCard
        active={cardFlags.newMessage}
        depth={10}
        springX={springX}
        springY={springY}
        className="-left-6 top-6 lg:-left-14"
        icon={<MessageCircle className="h-3.5 w-3.5" />}
        label="Mensaje nuevo"
      />
      <FloatingCard
        active={cardFlags.calendar}
        depth={16}
        springX={springX}
        springY={springY}
        className="-right-4 top-28 lg:-right-12"
        icon={<CalendarCheck className="h-3.5 w-3.5" />}
        label="10:00 · 1:30 · 4:30"
      />
      <FloatingCard
        active={cardFlags.confirmed}
        depth={22}
        springX={springX}
        springY={springY}
        className="-left-4 bottom-8 lg:-left-16"
        icon={<CheckCircle2 className="h-3.5 w-3.5" />}
        label="Cita confirmada"
      />

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateYCombined,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 mx-auto w-[250px] sm:w-[270px]"
      >
        {/* device thickness (side edge, visible as the phone tilts) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3.5 rounded-[2.75rem] bg-gradient-to-br from-[#1c1d28] to-[#020203]"
          style={{ transform: "translateZ(-20px)" }}
        />

        {/* phone body / bezel */}
        <div className="relative rounded-[2.75rem] border border-white/20 bg-gradient-to-br from-[#2c2d3a] via-[#14151d] to-[#07070b] p-3 shadow-[0_50px_90px_-25px_rgba(0,0,0,0.85)]">
          {/* side buttons */}
          <span aria-hidden="true" className="absolute -left-[3px] top-[72px] h-8 w-[4px] rounded-l-full bg-gradient-to-b from-[#6a6c7d] to-[#3a3b47] shadow-[-1px_0_2px_rgba(0,0,0,0.6)]" />
          <span aria-hidden="true" className="absolute -left-[3px] top-[108px] h-12 w-[4px] rounded-l-full bg-gradient-to-b from-[#6a6c7d] to-[#3a3b47] shadow-[-1px_0_2px_rgba(0,0,0,0.6)]" />
          <span aria-hidden="true" className="absolute -right-[3px] top-[90px] h-14 w-[4px] rounded-r-full bg-gradient-to-b from-[#6a6c7d] to-[#3a3b47] shadow-[1px_0_2px_rgba(0,0,0,0.6)]" />

          {/* screen */}
          <div className="relative overflow-hidden rounded-[2.1rem] bg-[#0d0e16]">
            {/* front camera */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2.5 z-30 h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-black ring-[3px] ring-[#07070b]"
            />
            {/* glossy reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-[2.1rem]"
              style={{
                background:
                  "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 26%, transparent 74%, rgba(255,255,255,0.05) 100%)",
              }}
            />
            <HeroWhatsAppDemo onCardFlags={setCardFlags} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
