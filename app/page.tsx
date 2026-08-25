import { Nav } from "@/components/layout/Nav";
import { HeroSection } from "@/components/sections/HeroSection";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { Disciplines } from "@/components/sections/Disciplines";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        <HeroSection />
        <About />
        <Timeline />
        <Disciplines />
        <Contact />
      </main>
      <footer className="bg-navy px-6 pb-10 md:px-10">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/10 pt-8">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-white/40">
            São José dos Campos · SP
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-white/40">
            2026
          </span>
        </div>
      </footer>
    </>
  );
}
