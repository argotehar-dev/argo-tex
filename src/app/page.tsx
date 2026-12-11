import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { Closing } from "@/components/studio/Closing";
import { Ecosystem } from "@/components/studio/Ecosystem";
import { Hero } from "@/components/studio/Hero";
import { PhoneScene } from "@/components/studio/PhoneScene";
import { Portfolio } from "@/components/studio/Portfolio";

export default function Home() {
  return (
    <div className="relative z-10 flex flex-1 flex-col">
      <Nav />
      {/* 1. Hero de autoridad */}
      <Hero />
      {/* 2. Escena protagonista: el recorrido del paciente (pin + scrub) */}
      <PhoneScene />
      {/* 3. Portafolio: Aura Dental Studio */}
      <Portfolio />
      {/* 4. Ecosistema de automatización */}
      <Ecosystem />
      {/* 5. Garantías y cierre */}
      <Closing />

      <footer className="relative isolate overflow-hidden border-t border-[#f3eee4]/10 bg-[#080808]/90 px-6 py-16 sm:px-12">
        <Footer />
      </footer>
    </div>
  );
}
