"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Shield, Gem } from "lucide-react";
import { treatments } from "@/data/treatments";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

const icons = [Shield, Gem, Clock, Shield, Clock];

export function TreatmentsEditorial() {
  return (
    <div className="space-y-32">
      {treatments.map((treatment, index) => {
        const Icon = icons[index % icons.length];
        const isEven = index % 2 === 0;

        return (
          <section key={treatment.id} id={treatment.id} className="scroll-mt-28">
            <div
              className={`grid gap-12 lg:grid-cols-2 lg:gap-20 items-center ${
                isEven ? "" : "lg:[direction:rtl]"
              }`}
            >
              <Reveal className={isEven ? "" : "lg:[direction:ltr]"}>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                  <Image
                    src={treatment.image}
                    alt={treatment.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.15} className={isEven ? "" : "lg:[direction:ltr]"}>
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-5 w-5 text-brass" />
                  <p className="label-upper">{treatment.subtitle}</p>
                </div>
                <h2 className="heading-sub text-charcoal mb-6">{treatment.title}</h2>
                <p className="prose-luxury mb-8">{treatment.description}</p>

                <div className="grid gap-6 sm:grid-cols-2 mb-8">
                  <div className="glass-panel rounded-xl p-5">
                    <p className="label-upper mb-2">Duração</p>
                    <p className="text-sm text-charcoal">{treatment.duration}</p>
                  </div>
                  <div className="glass-panel rounded-xl p-5">
                    <p className="label-upper mb-2">Manutenção</p>
                    <p className="text-sm text-charcoal line-clamp-2">{treatment.maintenance}</p>
                  </div>
                </div>

                <h3 className="text-sm font-medium uppercase tracking-widest text-charcoal mb-4">
                  Benefícios
                </h3>
                <ul className="space-y-2 mb-8">
                  {treatment.benefits.map((b) => (
                    <li key={b} className="text-sm text-muted flex items-start gap-2">
                      <span className="text-brass mt-1">—</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <h3 className="text-sm font-medium uppercase tracking-widest text-charcoal mb-4">
                  Processo
                </h3>
                <div className="space-y-4 mb-8">
                  {treatment.process.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <span className="text-brass text-sm font-medium">{step.step}</span>
                      <div>
                        <p className="text-sm font-medium text-charcoal">{step.title}</p>
                        <p className="text-sm text-muted">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted mb-6">
                  Pedras indicadas: {treatment.suitableStones.join(", ")}
                </p>

                {treatment.faq.length > 0 && (
                  <Accordion type="single" collapsible className="mb-8">
                    {treatment.faq.map((item, i) => (
                      <AccordionItem key={i} value={`faq-${i}`}>
                        <AccordionTrigger className="text-base">
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent>{item.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}

                <Button asChild variant="brass">
                  <Link href="/contacto">Pedir orçamento</Link>
                </Button>
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}
