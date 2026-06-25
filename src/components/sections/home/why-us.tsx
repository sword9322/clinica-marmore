"use client";

import { stats } from "@/data/content";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

const reasons = [
  {
    title: "Mais de 25 anos",
    description: "Experiência comprovada no mercado nacional e internacional de pedras naturais.",
  },
  {
    title: "Produtos Bellinzoni",
    description: "Parceiro exclusivo das melhores marcas europeias de tratamento de pedra.",
  },
  {
    title: "Equipa certificada",
    description: "Técnicos formados e especializados em cada tipo de pedra e tratamento.",
  },
  {
    title: "Garantia de resultado",
    description: "Compromisso com a excelência em cada projeto, residencial ou comercial.",
  },
];

export function WhyUsSection() {
  return (
    <section className="section-padding bg-light-ivory">
      <div className="luxury-container">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <SectionHeader
              label="Porquê nós"
              title="A referência em pedra natural"
              description="Combinamos tradição artesanal com tecnologia de ponta para resultados que superam expectativas."
            />
          </Reveal>

          <StaggerContainer className="grid gap-8 sm:grid-cols-2">
            {reasons.map((reason) => (
              <StaggerItem key={reason.title}>
                <h3 className="text-lg font-medium text-charcoal mb-2">{reason.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{reason.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <StaggerContainer className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-light text-charcoal tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-muted mt-2">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
