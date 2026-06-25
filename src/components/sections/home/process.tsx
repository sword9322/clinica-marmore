"use client";

import { processSteps } from "@/data/content";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

export function ProcessSection() {
  return (
    <section className="section-padding bg-charcoal text-stone-white">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Metodologia"
            title="O nosso processo"
            description="Transparência e rigor técnico em cada fase do projeto."
            className="[&_h2]:text-stone-white [&_p]:text-stone-white/60"
          />
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <StaggerItem key={step.step}>
              <div className="border-t border-stone-white/10 pt-6">
                <span className="text-4xl font-light text-brass">{step.step}</span>
                <h3 className="text-lg font-medium mt-4 mb-2">{step.title}</h3>
                <p className="text-sm text-stone-white/50 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
