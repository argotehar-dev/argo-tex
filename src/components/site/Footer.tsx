import Link from "next/link";
import { WHATSAPP_LINK } from "./whatsapp";

// Placeholder handle — swap for the agency's real Instagram profile.
const INSTAGRAM_LINK = "https://instagram.com/argotex";

const NAV_LINKS = [
  { label: "Inicio", href: "#top" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Demo", href: "#demos" },
];

const USEFUL_LINKS = [
  { label: "Ecosistema", href: "#ecosistema" },
  { label: "Diagnóstico", href: "#cierre" },
  { label: "Privacidad", href: "/privacidad" },
];

export function Footer() {
  return (
    <div className="relative mx-auto max-w-[1300px]">
      <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 sm:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight text-white">
            <span className="h-2 w-2 rounded-full bg-[#c9a66b] shadow-[0_0_12px_2px_rgba(201,166,107,0.7)]" />
            Argo-tex
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            Automatización web y agentes de WhatsApp para negocios que no
            quieren perder un cliente más por falta de respuesta.
          </p>
          <p className="mt-4 max-w-xs font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-white/35">
            Medellín, Colombia · Implementaciones para clínicas y empresas en toda Latinoamérica
          </p>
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
            <li>
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Instagram @argotex
              </a>
            </li>
            <li>
              <a href="mailto:hola@argo-tex.com" className="hover:text-white">
                hola@argo-tex.com
              </a>
            </li>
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
