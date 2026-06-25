"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

export function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <section className="section-padding bg-stone-white">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Portfolio"
            title="Projetos selecionados"
            description="Cada superfície conta uma história de precisão, dedicação e materiais excecionais."
          />
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <StaggerItem key={project.slug}>
              <Link
                href={`/projetos/${project.slug}`}
                className="group block"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-light-ivory">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover image-zoom"
                  />
                  <div className="absolute inset-0 image-overlay-bottom" />
                  <div className="absolute inset-0 bg-gradient-to-t from-natural-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="label-upper-on-image mb-2">{project.category}</p>
                    <h3 className="text-xl font-light text-white tracking-tight flex items-center gap-2">
                      {project.title}
                      <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-white/60 mt-1">{project.location}</p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-12 text-center">
          <Link
            href="/projetos"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-charcoal hover:text-brass transition-colors"
          >
            Ver todos os projetos
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
