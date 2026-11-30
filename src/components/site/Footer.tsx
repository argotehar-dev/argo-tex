"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail } from "lucide-react";
import { WHATSAPP_LINK } from "./whatsapp";

const NAV_LINKS = [
  { label: "Inicio", href: "#top" },
  { label: "Plataforma", href: "#plataforma" },
  { label: "Proyectos", href: "#proyectos" },
];

const USEFUL_LINKS = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Privacidad", href: "/privacidad" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="relative mx-auto max-w-[1300px]">
      <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 sm:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight text-white">
            <span className="h-2 w-2 rounded-full bg-[#6366ff] shadow-[0_0_12px_2px_rgba(99,102,255,0.7)]" />
            Argo-tex
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            Automatización web y agentes de WhatsApp para negocios que no
            quieren perder un cliente más por falta de respuesta.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
            className="mt-6 flex max-w-sm items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5"
          >
            <Mail className="ml-3 h-4 w-4 shrink-0 text-white/40" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu correo"
              className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#3d3dff] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#6366ff]"
            >
              Suscribirme
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 text-xs text-[#8b8dff]">Gracias, te avisaremos con novedades.</p>
          )}
        </div>

        <div>
          <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/40 whitespace-nowrap">
            [ Navegación ]
          </p>
          <ul className="flex flex-col gap-3 text-sm text-white/60">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/40 whitespace-nowrap">
            [ Enlaces útiles ]
          </p>
          <ul className="flex flex-col gap-3 text-sm text-white/60">
            {USEFUL_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/40 whitespace-nowrap">
            [ Contáctanos ]
          </p>
          <ul className="flex flex-col gap-3 text-sm text-white/60">
            <li>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>hola@argo-tex.com</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-white/35">
        <span>© Argo-tex &middot; Automatización web + WhatsApp IA.</span>
        <Link href="/privacidad" className="underline underline-offset-2 hover:text-white">
          Política de privacidad
        </Link>
      </div>
    </div>
  );
}
