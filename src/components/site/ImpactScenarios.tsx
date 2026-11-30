"use client";

import { motion, useInView } from "framer-motion";
import { BellRing, Clock3, MoonStar, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { RollingCounter } from "@/components/originkit/RollingCounter";
import { Spotlight } from "@/components/originkit/Spotlight";

const EASE = [0.16, 1, 0.3, 1] as const;

function useCardInView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return { ref, inView };
}

function Card({
  wide,
  children,
}: {
  wide?: boolean;
  children: React.ReactNode;
}) {
  const { ref, inView } = useCardInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, ease: EASE }}
      className={wide ? "sm:col-span-2" : ""}
    >
      <Spotlight className="flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(140%_100%_at_8%_0%,rgba(61,61,255,0.1),transparent_60%),linear-gradient(170deg,#12131e,#0a0b12)] p-8 transition-colors duration-300 hover:border-[#3d3dff]/35">
        {children}
      </Spotlight>
    </motion.div>
  );
}

export function ImpactScenarios() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <Card wide>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
            <Clock3 className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <span className="flex items-baseline gap-1">
            <RollingCounter target={5} prefix="< " suffix="s" className="text-4xl text-white" />
          </span>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/55">
          Tiempo real de respuesta del agente de WhatsApp frente a una
          pregunta de precio, horario o disponibilidad.
        </p>
      </Card>
      <Card>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
          <MoonStar className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div>
          <p className="flex items-baseline gap-1 text-4xl text-white">
            <RollingCounter target={24} className="text-4xl text-white" />
            <span>/7</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Atención continua, sin perder pacientes que escriben fuera de
            horario de atención.
          </p>
        </div>
      </Card>
      <Card>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
          <BellRing className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div>
          <p className="text-4xl text-white">Automáticos</p>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Recordatorios enviados antes de cada cita, para que nadie la
            olvide ni te deje la silla vacía.
          </p>
        </div>
      </Card>
      <Card wide>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3d3dff]/15 text-[#8b8dff]">
            <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <span className="text-4xl text-white">
            <RollingCounter target={0} className="text-4xl text-white" />
          </span>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/55">
          Citas perdidas por demora en la respuesta: cada contacto queda
          filtrado, respondido y registrado al instante.
        </p>
      </Card>
    </div>
  );
}
