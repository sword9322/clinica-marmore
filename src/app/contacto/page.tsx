import type { Metadata } from "next";
import { ContactForm, ContactInfo, ContactMap } from "@/components/sections/contact/contact-form";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacte a Clínica do Mármore. Rua dos Industriais, 29A, Lisboa. Orçamento grátis para tratamento de pedra natural.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-8">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper mb-4">Contacto</p>
            <h1 className="heading-display text-charcoal max-w-3xl">
              Vamos conversar
            </h1>
            <p className="prose-luxury mt-6 max-w-2xl">
              Tem um projeto em mente? A nossa equipa está pronta para
              ajudar. Orçamento grátis e sem compromisso.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-12">
        <div className="luxury-container">
          <Reveal>
            <ContactMap />
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-warm-white">
        <div className="luxury-container grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-sub text-charcoal mb-8">Diga olá</h2>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="heading-sub text-charcoal mb-8">Informações</h2>
            <ContactInfo />
          </Reveal>
        </div>
      </section>
    </>
  );
}
