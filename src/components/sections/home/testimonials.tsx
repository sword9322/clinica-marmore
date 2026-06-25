"use client";

import { testimonials, partners } from "@/data/content";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

export function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Testemunhos"
            title="O que dizem os nossos clientes"
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <blockquote className="glass-panel rounded-2xl p-8 h-full flex flex-col">
                <p className="text-charcoal leading-relaxed flex-1 font-light">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-medium text-charcoal">{t.author}</p>
                  <p className="text-xs text-muted mt-1">{t.company}</p>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function PartnersSection() {
  return (
    <section className="py-16 border-y border-border bg-warm-white">
      <div className="luxury-container">
        <Reveal>
          <p className="label-upper text-center mb-10">Parceiros premium</p>
        </Reveal>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((partner) => (
            <span
              key={partner}
              className="text-lg font-light text-stone-grey tracking-wide"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
