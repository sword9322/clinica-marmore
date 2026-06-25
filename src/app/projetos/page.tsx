import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/projects/projects-grid";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Portfolio de projetos residenciais, comerciais e de luxo em pedra natural. Clínica do Mármore, Lisboa.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pt-32 pb-8 bg-stone-white">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper mb-4">Portfolio</p>
            <h1 className="heading-display text-charcoal max-w-4xl">
              Projetos que definem espaços
            </h1>
            <p className="prose-luxury mt-6 max-w-2xl">
              De receções corporativas a interiores residenciais de luxo,
              cada projeto reflete o nosso compromisso com a excelência.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="pb-24">
        <div className="luxury-container">
          <ProjectsGrid />
        </div>
      </section>
    </>
  );
}
