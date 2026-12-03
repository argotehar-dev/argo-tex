import Link from "next/link";
import { WHATSAPP_LINK } from "./whatsapp";

// Placeholder handle — swap for the agency's real Instagram profile.
const INSTAGRAM_LINK = "https://instagram.com/argotex";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: "Inicio", href: "#top" },
  { label: "Sistema", href: "#sistema" },
  { label: "Demos", href: "#proyectos" },
];

const USEFUL_LINKS = [
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Privacidad", href: "/privacidad" },
];

export function Footer() {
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
          <p className="mt-4 max-w-xs font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-white/35">
            Medellín, Colombia · Implementaciones para clínicas y empresas en toda Latinoamérica
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#3d3dff] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#6366ff]"
            >
              Escríbenos por WhatsApp
            </a>
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Argo-tex"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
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
