"use client";

import Link from "next/link";
import { treatments } from "@/data/treatments";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";
import { ArrowUpRight } from "lucide-react";

export function ServicesSection() {
  return (
    <section className="section-padding">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Serviços"
            title="Tratamento especializado"
            description="Do diagnóstico à entrega, cada intervenção é executada com produtos premium e equipa certificada."
          />
        </Reveal>

        <StaggerContainer className="mt-16 divide-y divide-border">
          {treatments.map((treatment) => (
            <StaggerItem key={treatment.id}>
              <Link
                href={`/tratamentos#${treatment.id}`}
                className="group flex items-center justify-between py-8 transition-colors hover:text-brass"
              >
                <div className="flex items-baseline gap-6 md:gap-12">
                  <span className="text-xs text-stone-grey uppercase tracking-widest hidden sm:block">
                    {String(treatments.indexOf(treatment) + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-light tracking-tight text-charcoal group-hover:text-brass transition-colors">
                      {treatment.title}
                    </h3>
                    <p className="text-sm text-muted mt-2">{treatment.subtitle}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-stone-grey group-hover:text-brass transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
