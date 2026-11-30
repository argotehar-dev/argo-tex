"use client";

import { WHATSAPP_LINK } from "./whatsapp";

const LINKS = [
  { label: "Plataforma", href: "#plataforma" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Impacto", href: "#impacto" },
  { label: "Preguntas", href: "#preguntas" },
];

export function Nav() {
  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="mx-auto flex max-w-[860px] items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0d0e16]/80 px-3 py-2.5 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:px-5">
        <a
          href="#top"
          className="flex items-center gap-2 pl-2 font-semibold tracking-tight text-white"
        >
          <span className="h-2 w-2 rounded-full bg-[#6366ff] shadow-[0_0_12px_2px_rgba(99,102,255,0.7)]" />
          Argo-tex
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#6366ff] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 rounded-full bg-[#3d3dff] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6366ff] sm:inline-block"
        >
          Hablar por WhatsApp
        </a>
      </div>
    </header>
  );
}
