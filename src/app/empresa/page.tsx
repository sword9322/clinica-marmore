import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { values, timeline, processSteps } from "@/data/content";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "Mais de 25 anos de experiência em pedra natural. Conheça a história, valores e processo da Clínica do Mármore.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[500px]">
        <Image
          src="/images/projects/standard-bank.jpg"
          alt="Clínica do Mármore"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-natural-black/70 via-natural-black/30 to-natural-black/20" />
        <div className="absolute bottom-0 luxury-container pb-16">
          <p className="label-upper text-brass mb-4">Desde 1998</p>
          <h1 className="heading-display text-white max-w-4xl">
            A arte de tratar bem a sua pedra
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-sub text-charcoal mb-6">A nossa história</h2>
            <div className="prose-luxury space-y-4">
              <p>
                Fundada em 1998 em Lisboa, a Clínica do Mármore nasceu da paixão
                pela pedra natural e do compromisso com a excelência técnica.
              </p>
              <p>
                Mais de duas décadas no mercado nacional e internacional,
                com showroom em Lisboa e mais de 200 tipos de pedra natural.
                Prestamos consultadoria, importação, corte personalizado e
                restauro para os projetos mais exigentes.
              </p>
              <p>
                Somos parceiros exclusivos Bellinzoni, utilizando os melhores
                produtos europeus para cada intervenção.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/projects/luxury-bathroom.jpg"
                alt="Projeto de luxo"
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="valores" className="section-padding bg-light-ivory">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper mb-4">Valores</p>
            <h2 className="heading-section text-charcoal mb-16">O que nos define</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-medium text-charcoal mb-3">{v.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="processo" className="section-padding bg-charcoal text-stone-white">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper text-brass mb-4">Metodologia</p>
            <h2 className="heading-section mb-16">O nosso processo</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.1}>
                <div className="border-t border-stone-white/10 pt-6">
                  <span className="text-3xl font-light text-brass">{step.step}</span>
                  <h3 className="text-lg font-medium mt-4 mb-2">{step.title}</h3>
                  <p className="text-sm text-stone-white/50">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container max-w-3xl mx-auto">
          <Reveal>
            <p className="label-upper mb-4 text-center">Cronologia</p>
            <h2 className="heading-section text-charcoal mb-16 text-center">Marcos</h2>
          </Reveal>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.05}>
                <div className="flex gap-8 py-8 border-b border-border">
                  <span className="text-2xl font-light text-brass w-20 shrink-0">{item.year}</span>
                  <p className="text-sm text-muted leading-relaxed pt-1">{item.event}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-white">
        <div className="luxury-container">
          <Reveal>
            <h2 className="heading-sub text-charcoal mb-8 text-center">Galeria</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "/images/projects/standard-bank.jpg",
              "/images/projects/luxury-bathroom.jpg",
              "/images/projects/kitchen-marble.png",
            ].map((src, i) => (
              <Reveal key={src} delay={i * 0.1}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image src={src} alt="" fill sizes="33vw" className="object-cover image-zoom" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="luxury-container">
          <Reveal>
            <h2 className="heading-sub text-charcoal mb-6">Pronto para começar?</h2>
            <Button asChild variant="brass" size="lg">
              <Link href="/contacto">Pedir orçamento grátis</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
