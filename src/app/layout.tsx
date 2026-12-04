import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Playfair_Display, Geist_Mono } from "next/font/google";
import { ArchitecturalGrid } from "@/components/site/ArchitecturalGrid";
import { CustomCursor } from "@/components/site/CustomCursor";
import { Scene3D } from "@/components/site/Scene3D";
import { SmoothScroll } from "@/components/site/SmoothScroll";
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

// Dedicated to the new video Hero's pretitle only — keeps --font-serif (Playfair)
// untouched everywhere else in the site.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400"],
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
      className={`${sans.variable} ${serif.variable} ${instrumentSerif.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <meta name="theme-color" content="#080808" />
      </head>
      <body className="min-h-full flex flex-col bg-[#080808] text-[#F5F5F5]">
        <Scene3D />
        <ArchitecturalGrid />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
