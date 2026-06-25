import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { stones, getStoneBySlug } from "@/data/stones";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return stones.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const stone = getStoneBySlug(slug);
  if (!stone) return { title: "Pedra não encontrada" };
  return {
    title: stone.name,
    description: stone.description,
    openGraph: { images: [stone.image] },
  };
}

export default async function StoneDetailPage({ params }: Props) {
  const { slug } = await params;
  const stone = getStoneBySlug(slug);
  if (!stone) notFound();

  const recommended = stone.recommendedProducts
    .map((s) => getProductBySlug(s))
    .filter(Boolean);

  return (
    <>
      <section className="relative h-[60vh] min-h-[400px]">
        <Image src={stone.image} alt={stone.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-natural-black/60 to-transparent" />
        <div className="absolute bottom-0 luxury-container pb-12">
          <p className="label-upper text-brass mb-3">{stone.subtitle}</p>
          <h1 className="heading-section text-white">{stone.name}</h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="prose-luxury">{stone.description}</p>

            <h2 className="heading-sub text-charcoal mt-12 mb-6">Características</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              {stone.characteristics.map((c) => (
                <div key={c.label} className="glass-panel rounded-xl p-5">
                  <dt className="label-upper mb-1">{c.label}</dt>
                  <dd className="text-sm text-charcoal">{c.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="heading-sub text-charcoal mt-12 mb-6">Vantagens</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {stone.advantages.map((a) => (
                <li key={a} className="text-sm text-muted flex gap-2">
                  <span className="text-brass">—</span>{a}
                </li>
              ))}
            </ul>

            <h2 className="heading-sub text-charcoal mt-12 mb-6">Aplicações</h2>
            <div className="flex flex-wrap gap-2">
              {stone.applications.map((a) => (
                <span key={a} className="glass-panel rounded-full px-4 py-2 text-xs">{a}</span>
              ))}
            </div>

            <h2 className="heading-sub text-charcoal mt-12 mb-6">Manutenção</h2>
            <p className="prose-luxury">{stone.maintenance}</p>
          </div>

          <div>
            <div className="sticky top-24 glass-panel rounded-2xl p-8">
              <h3 className="label-upper mb-6">Produtos recomendados</h3>
              <ul className="space-y-4">
                {recommended.map((p) => p && (
                  <li key={p.slug}>
                    <Link href={`/produtos/${p.slug}`} className="group block">
                      <p className="text-sm font-medium group-hover:text-brass transition-colors">{p.name}</p>
                      <p className="text-xs text-muted">{formatPrice(p.price)}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <Button asChild variant="brass" className="w-full mt-8">
                <Link href="/contacto">Consultar especialista</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {stone.gallery.length > 1 && (
        <section className="section-padding bg-warm-white">
          <div className="luxury-container">
            <h2 className="heading-sub text-charcoal mb-8">Galeria</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {stone.gallery.map((img, i) => (
                <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image src={img} alt="" fill sizes="50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="luxury-container pb-12">
        <Link href="/pedras" className="inline-flex items-center gap-2 text-sm text-muted hover:text-charcoal">
          <ArrowLeft className="h-4 w-4" />
          Voltar às pedras
        </Link>
      </div>
    </>
  );
}
