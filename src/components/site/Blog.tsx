"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { PhotoBlock } from "@/components/originkit/PhotoBlock";

const EASE = [0.16, 1, 0.3, 1] as const;

const POSTS = [
  {
    date: "Nov 2025",
    tag: "Automatización",
    title: "Cómo convertir visitas en citas agendadas con un flujo claro",
    tone: "cool" as const,
  },
  {
    date: "Nov 2025",
    tag: "WhatsApp",
    title: "Por qué responder en menos de 5 segundos cambia tu tasa de cierre",
    tone: "warm" as const,
  },
  {
    date: "Oct 2025",
    tag: "Negocio local",
    title: "El futuro de la atención al cliente para clínicas y negocios locales",
    tone: "mono" as const,
  },
];

export function Blog() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref}>
      <div className="mb-14 max-w-xl">
        <p className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
          [ Recursos ]
        </p>
        <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">
          Ideas que generan{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal">
            resultados reales
          </span>
        </h2>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
          Claridad práctica, sin ruido, para negocios que quieren dejar de
          perder clientes por falta de respuesta.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {POSTS.map((post, i) => (
          <motion.a
            key={post.title}
            href="#contacto"
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16] transition-colors duration-300 hover:border-[#3d3dff]/40"
          >
            <PhotoBlock tone={post.tone} className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-105" />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.15em] text-white/40">
                {post.date} &middot; {post.tag}
              </p>
              <h3 className="text-base font-semibold leading-snug text-white">{post.title}</h3>
              <span className="mt-auto flex items-center gap-1.5 text-xs font-semibold text-[#8b8dff]">
                Leer más
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
