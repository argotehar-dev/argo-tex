import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Geist_Mono } from "next/font/google";
import { ArchitecturalGrid } from "@/components/site/ArchitecturalGrid";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import "./globals.css";

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Display serif: regular + italic. The italic is the luxury accent in headlines.
const serif = Instrument_Serif({
  variable: "--font-serif",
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
  applicationName: "Cauce Estudio",
  title: "Cauce Estudio — Web de lujo + agente de WhatsApp que agenda solo",
  description:
    "Web editorial, agente de IA en WhatsApp, Google Calendar sincronizado y recordatorios por Gmail y WhatsApp. El sistema completo para clínicas que no quieren perder una cita más.",
  openGraph: { siteName: "Cauce Estudio", locale: "es_CO", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      data-type="service"
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <meta name="theme-color" content="#080808" />
      </head>
      <body className="min-h-full flex flex-col bg-[#080808] text-[#f3eee4]">
        <ArchitecturalGrid />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
