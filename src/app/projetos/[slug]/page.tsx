import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { projects, getProjectBySlug, getRelatedProjects } from "@/data/projects";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projeto não encontrado" };
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: [project.image] },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(slug);

  return (
    <>
      <section className="relative h-[70vh] min-h-[500px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-natural-black/60 to-transparent" />
        <div className="absolute bottom-0 luxury-container pb-12">
          <p className="label-upper text-brass mb-3">{project.category}</p>
          <h1 className="heading-section text-white">{project.title}</h1>
          <div className="flex items-center gap-2 mt-4 text-white/70 text-sm">
            <MapPin className="h-4 w-4" />
            {project.location} · {project.year}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container">
          <div className="grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="heading-sub text-charcoal mb-6">Sobre o projeto</h2>
              <p className="prose-luxury">{project.description}</p>

              {project.gallery.length > 1 && (
                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                  {project.gallery.slice(1).map((img, i) => (
                    <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                      <Image src={img} alt="" fill sizes="50vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-8">
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="label-upper mb-4">Materiais</h3>
                <ul className="space-y-2">
                  {project.materials.map((m) => (
                    <li key={m} className="text-sm text-charcoal">{m}</li>
                  ))}
                </ul>
              </div>
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="label-upper mb-4">Serviços</h3>
                <ul className="space-y-2">
                  {project.services.map((s) => (
                    <li key={s} className="text-sm text-charcoal">{s}</li>
                  ))}
                </ul>
              </div>
              <Button asChild variant="brass" className="w-full">
                <Link href="/contacto">Pedir orçamento similar</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding bg-warm-white">
          <div className="luxury-container">
            <h2 className="heading-sub text-charcoal mb-12">Projetos relacionados</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <Link key={p.slug} href={`/projetos/${p.slug}`} className="group">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover image-zoom" />
                  </div>
                  <h3 className="text-lg font-light mt-4 flex items-center gap-2 group-hover:text-brass transition-colors">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="luxury-container pb-12">
        <Link
          href="/projetos"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-charcoal transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar aos projetos
        </Link>
      </div>
    </>
  );
}
