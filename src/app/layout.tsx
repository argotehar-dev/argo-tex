import type { Metadata } from "next";
import { Instrument_Sans, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Argo-tex — Automatización web + WhatsApp IA 24/7",
  description:
    "Páginas web que convierten visitas en clientes, un agente de WhatsApp que responde en segundos y citas que se agendan solas en tu calendario.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-type="service"
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <meta name="theme-color" content="#07070d" />
      </head>
      <body className="min-h-full flex flex-col bg-[#07070d] text-[#F3F4FB]">
        {children}
      </body>
    </html>
  );
}
