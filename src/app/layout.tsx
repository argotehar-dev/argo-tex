import type { Metadata } from "next";
import { Oswald, Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Argo-tex — Tu clínica o restaurante, atendido 24/7",
  description:
    "Páginas web que convierten visitas en clientes, un agente de WhatsApp que responde en segundos y citas que se agendan solas en tu calendario.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-type="service"
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
      </head>
      <body className="min-h-full flex flex-col bg-[#F4F3EF] text-[#0E0E0E]">
        {children}
      </body>
    </html>
  );
}
