"use client";

import { ArrowRight } from "lucide-react";
import { GradientText } from "@/components/originkit/GradientText";
import { WhatsAppCalendarDemo } from "@/components/site/WhatsAppCalendarDemo";

const STEPS = ["Lead entra por web/WhatsApp", "IA califica", "Cita agendada", "Registro en Sheets"];

export function FlowSection() {
  return (
    <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
      <div>
        <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">
          Un flujo que trabaja{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            <GradientText>mientras duermes</GradientText>
          </span>
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-white/55">
          Cada lead que llega por tu web o tu WhatsApp pasa por el mismo
          camino: se califica solo, queda agendado y se registra sin que
          nadie tenga que hacerlo a mano.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {STEPS.map((step, i) => (
            <li
              key={step}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/70"
            >
              {step}
              {i < STEPS.length - 1 && <ArrowRight className="h-3 w-3 text-[#6366ff]" />}
            </li>
          ))}
        </ul>
      </div>
      <WhatsAppCalendarDemo />
    </div>
  );
}
