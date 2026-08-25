"use client";

import { motion } from "framer-motion";
import { RevealBlock, RevealLines } from "@/components/ui/RevealText";
import { ImageCard } from "@/components/ui/ImageCard";
import { useLocale } from "@/components/providers/LocaleProvider";
import { IMAGES } from "@/lib/images";

export function About() {
  const { t, locale } = useLocale();
  const familyCopy = locale === "pt"
    ? "A presença da minha mãe neste espaço representa a origem da minha disciplina. Ladjane de Vasconcelos Ramos foi a primeira engenheira mecânica de aeronaves da Embraer e me ensinou que curiosidade, preparo e coragem também constroem futuros."
    : "My mother's presence here represents where my discipline began. Ladjane de Vasconcelos Ramos was Embraer's first female aeronautical mechanical engineer, and she taught me that curiosity, preparation and courage also build futures.";
  const peanutCopy = locale === "pt"
    ? "O Amendoim aparece porque ele revela o outro lado da medicina que quero praticar. Entre livros, plantões e artigos, ele me lembra que cuidado também é vínculo, atenção e presença."
    : "Amendoim is here because he reveals the other side of the medicine I want to practice. Between books, shifts and papers, he reminds me that care is also connection, attention and presence.";

  return (
    <section id="manifesto" className="relative overflow-hidden border-t border-navy/20 bg-sand/70 py-20 md:py-28">
      <div aria-hidden className="absolute -right-8 top-16 h-36 w-36 rounded-full border border-cobalt/30 md:right-16 md:h-56 md:w-56" />
      <div aria-hidden className="absolute right-16 top-28 h-3 w-3 rounded-full bg-cobalt md:right-40" />
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-4">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-8 bg-cobalt" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">{t.manifesto.index} {t.manifesto.label}</span>
          </div>
          <h2 className="max-w-[11ch] font-display text-display-md font-light leading-[0.94] tracking-[-0.05em] text-navy">
            <RevealLines lines={t.manifesto.lines} lineClassName="[&:last-child]:italic [&:last-child]:text-cobalt" />
          </h2>
        </div>

        <div className="md:col-span-7 md:col-start-6 md:pt-2">
          <div className="grid grid-cols-2 gap-4 border-b border-navy/20 pb-8 sm:gap-6">
            <ImageCard src={IMAGES.mother.src} alt={IMAGES.mother.alt} meta={IMAGES.mother.meta} aspect="portrait" treatment="portrait" parallax={24} sizes="(max-width: 768px) 50vw, 25vw" />
            <ImageCard src={IMAGES.peanut.src} alt={IMAGES.peanut.alt} meta={IMAGES.peanut.meta} aspect="portrait" treatment="portrait" parallax={16} sizes="(max-width: 768px) 50vw, 25vw" />
          </div>

          <div className="mt-8 max-w-[48rem]">
            <p className="mb-5 font-display text-lead font-light leading-[1.45] text-navy">
              {locale === "pt" ? "A medicina também é feita das pessoas que nos ensinam a cuidar." : "Medicine is also shaped by the people who teach us how to care."}
            </p>
          {t.manifesto.body.map((paragraph, index) => (
            <RevealBlock key={paragraph} delay={index * 0.08}>
              <p className={index === 0 ? "mb-5 font-sans text-body leading-[1.7] text-navy/85" : "mb-5 font-sans text-body leading-[1.7] text-navy/75"}>{paragraph}</p>
            </RevealBlock>
          ))}

          <RevealBlock delay={0.24}>
            <p className="mt-8 border-t border-navy/20 pt-6 font-display text-lead italic leading-[1.35] text-olive">{familyCopy}</p>
          </RevealBlock>

          <RevealBlock delay={0.3}>
            <p className="mt-6 border-t border-navy/20 pt-6 font-display text-lead italic leading-[1.35] text-olive">{peanutCopy}</p>
          </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
