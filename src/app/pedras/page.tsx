import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { stones } from "@/data/stones";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Pedras Naturais",
  description:
    "Mármore, granito, travertino, calcário e ardósia. Conheça as pedras naturais que tratamos e restauramos.",
};

export default function StonesPage() {
  return (
    <>
      <section className="pt-32 pb-8">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper mb-4">Materiais</p>
            <h1 className="heading-display text-charcoal max-w-3xl">
              Pedras naturais
            </h1>
            <p className="prose-luxury mt-6 max-w-2xl">
              Cada pedra tem características únicas. Conheça os materiais
              que transformamos em superfícies de luxo.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="luxury-container space-y-6">
          {stones.map((stone, i) => (
            <Reveal key={stone.slug} delay={i * 0.1}>
              <Link
                href={`/pedras/${stone.slug}`}
                className="group grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden glass-panel hover:shadow-lift transition-shadow"
              >
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px]">
                  <Image
                    src={stone.image}
                    alt={stone.name}
                    fill
                    sizes="50vw"
                    className="object-cover image-zoom"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <p className="label-upper mb-3">{stone.subtitle}</p>
                  <h2 className="heading-sub text-charcoal group-hover:text-brass transition-colors">
                    {stone.name}
                  </h2>
                  <p className="prose-luxury mt-4 line-clamp-3">{stone.description}</p>
                  <span className="text-sm uppercase tracking-widest text-brass mt-6">
                    Explorar →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
