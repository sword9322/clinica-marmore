"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { projectCategories, type ProjectCategory } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Todos");

  const filtered =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <div className="sticky top-20 z-30 glass-panel py-4 -mx-4 px-4 mb-12">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-all duration-300",
                activeCategory === cat
                  ? "bg-charcoal text-stone-white"
                  : "bg-transparent text-muted hover:text-charcoal"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="masonry-grid">
        {filtered.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.05}>
            <Link
              href={`/projetos/${project.slug}`}
              className="masonry-item group block"
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl bg-light-ivory",
                  project.aspectRatio === "portrait" && "aspect-[3/4]",
                  project.aspectRatio === "landscape" && "aspect-[4/3]",
                  project.aspectRatio === "square" && "aspect-square",
                  !project.aspectRatio && "aspect-[4/3]"
                )}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-natural-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 p-6">
                  <p className="label-upper text-brass mb-1">{project.category}</p>
                  <h3 className="text-lg font-light text-white">{project.title}</h3>
                  <p className="text-xs text-white/60 mt-1">{project.location}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
