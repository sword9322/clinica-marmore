"use client";

import Link from "next/link";
import Image from "next/image";
import { stones } from "@/data/stones";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

export function StoneCategoriesSection() {
  return (
    <section className="section-padding bg-warm-white">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Materiais"
            title="Pedras naturais"
            description="Conheça as pedras que transformamos em superfícies de luxo."
          />
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stones.slice(0, 5).map((stone) => (
            <StaggerItem key={stone.slug}>
              <Link
                href={`/pedras/${stone.slug}`}
                className="group relative block overflow-hidden rounded-2xl aspect-[3/4]"
              >
                <Image
                  src={stone.image}
                  alt={stone.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-natural-black/70 via-natural-black/10 to-transparent" />
                <div className="absolute bottom-0 p-8">
                  <p className="label-upper text-brass mb-2">{stone.subtitle}</p>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    {stone.name}
                  </h3>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
