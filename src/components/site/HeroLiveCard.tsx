"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { Calendar, Check, Globe, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

const PILLARS = [
  { icon: Globe, label: "Web" },
  { icon: MessageCircle, label: "WhatsApp IA" },
  { icon: Calendar, label: "Agenda Automática" },
];

type Step = 0 | 1 | 2;

// Loops a tiny WhatsApp exchange — question in, confirmation out, booked
// chip — so the Hero shows the product actually doing the thing it promises.
function ChatLoop({ active }: { active: boolean }) {
  const [step, setStep] = useState<Step>(active ? 0 : 2);

  useEffect(() => {
    if (!active) return;
    const sequence: Array<{ step: Step; delay: number }> = [
      { step: 1, delay: 900 },
      { step: 2, delay: 1800 },
      { step: 0, delay: 3600 },
    ];
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const { step: nextStep, delay } = sequence[index];
      timer = setTimeout(() => {
        setStep(nextStep);
        index = (index + 1) % sequence.length;
        tick();
      }, delay);
    }
    tick();
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex justify-start">
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 6 }}
          transition={{ duration: 0.35 }}
          className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2 text-[13px] leading-snug text-white/85"
        >
          ¿Tienen cita hoy a las 11:00 am?
        </motion.div>
      </div>
      <div className="flex justify-end">
        <motion.div
          initial={false}
          animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 6 }}
          transition={{ duration: 0.35 }}
          className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#3d3dff] px-3.5 py-2 text-[13px] leading-snug text-white"
        >
          ¡Sí! Te la reservo ahora
        </motion.div>
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.92 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="mt-1 flex items-center gap-2 self-start rounded-full border border-[#6366ff]/30 bg-[#3d3dff]/15 px-3 py-1.5 text-[11px] font-medium text-[#b4c0ff]"
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
        Reservado · 11:00 am
      </motion.div>
    </div>
  );
}

/**
 * Floating live-product card for the Hero. With no `morph` value it just
 * loops the chat forever (static Hero / reduced motion). Fed the Hero's
 * scroll `dissolve` progress, it scales up and cross-fades from the chat
 * demo into the three product pillars, so it reads as the thing that turns
 * into "Un solo sistema" rather than something that just fades to black.
 */
export function HeroLiveCard({
  morph,
  reducedMotion = false,
}: {
  morph?: MotionValue<number>;
  reducedMotion?: boolean;
}) {
  const fallback = useMotionValue(0);
  const m = morph ?? fallback;

  const scale = useTransform(m, [0, 1], [1, 1.1]);
  const opacity = useTransform(m, [0, 0.55, 1], [1, 1, 0]);
  const chatOpacity = useTransform(m, [0, 0.45], [1, 0]);
  const pillarsOpacity = useTransform(m, [0.3, 0.75], [0, 1]);

  return (
    <div className="relative z-10 mx-auto mt-2 w-full max-w-[300px] xl:absolute xl:right-12 xl:top-1/2 xl:mx-0 xl:mt-0 xl:w-[300px] xl:-translate-y-1/2">
      <motion.div
        style={{ scale, opacity }}
        className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
      >
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="text-xs font-medium text-white/70">Tu agente de WhatsApp</span>
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#25D366]" />
        </div>

        <div className="relative min-h-[108px]">
          <motion.div style={{ opacity: chatOpacity }} className="absolute inset-0">
            <ChatLoop active={!reducedMotion} />
          </motion.div>
          <motion.div
            style={{ opacity: pillarsOpacity }}
            className="absolute inset-0 flex flex-col justify-center gap-2.5"
          >
            {PILLARS.map((p) => (
              <div
                key={p.label}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3d3dff]/20 text-[#8b8dff]">
                  <p.icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
                <span className="text-[12.5px] font-medium text-white/85">{p.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
