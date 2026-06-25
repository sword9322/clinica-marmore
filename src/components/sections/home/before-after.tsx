"use client";

import Image from "next/image";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";

export function BeforeAfterSection() {
  return (
    <section className="section-padding bg-stone-white overflow-hidden">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Transformação"
            title="Antes & Depois"
            description="A diferença entre uma pedra desgastada e uma superfície restaurada ao esplendor original."
          />
        </Reveal>

        <Reveal delay={0.2} className="mt-16">
          <div className="grid md:grid-cols-2 gap-4 rounded-2xl overflow-hidden">
            <div className="relative aspect-[4/3] group">
              <Image
                src="/images/projects/interior-luxury.png"
                alt="Antes — pedra desgastada"
                fill
                sizes="50vw"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 flex items-end p-6">
                <span className="glass-panel rounded-full px-4 py-2 text-xs uppercase tracking-widest">
                  Antes
                </span>
              </div>
            </div>
            <div className="relative aspect-[4/3] group">
              <Image
                src="/images/projects/standard-bank.jpg"
                alt="Depois — mármore polido"
                fill
                sizes="50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-end p-6">
                <span className="glass-panel rounded-full px-4 py-2 text-xs uppercase tracking-widest text-stone-white">
                  Depois
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
