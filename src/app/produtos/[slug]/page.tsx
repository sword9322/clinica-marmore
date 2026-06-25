import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produto não encontrado" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug);

  return (
    <>
      <section className="pt-32 pb-16">
        <div className="luxury-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-light-ivory">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="label-upper mb-3">{product.category}</p>
              <h1 className="heading-section text-charcoal">{product.name}</h1>
              <p className="text-2xl font-light text-charcoal mt-4">
                {product.priceMax
                  ? `${formatPrice(product.price)} – ${formatPrice(product.priceMax)}`
                  : formatPrice(product.price)}
              </p>
              <p className="prose-luxury mt-6">{product.description}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant="brass" size="lg" disabled={!product.inStock}>
                  {product.inStock ? "Adicionar ao carrinho" : "Indisponível"}
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contacto">Pedir informação</Link>
                </Button>
              </div>

              {product.inStock && product.stockCount && (
                <p className="text-sm text-muted mt-4">{product.stockCount} unidades em stock</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-white">
        <div className="luxury-container max-w-3xl">
          <h2 className="heading-sub text-charcoal mb-8">Especificações</h2>
          <dl className="divide-y divide-border">
            {product.specifications.map((spec) => (
              <div key={spec.label} className="flex justify-between py-4">
                <dt className="text-sm text-muted">{spec.label}</dt>
                <dd className="text-sm font-medium text-charcoal">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding">
          <div className="luxury-container">
            <h2 className="heading-sub text-charcoal mb-12">Produtos relacionados</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link key={p.slug} href={`/produtos/${p.slug}`} className="group">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-light-ivory">
                    <Image src={p.image} alt={p.name} fill sizes="25vw" className="object-cover image-zoom" />
                  </div>
                  <h3 className="text-sm font-medium mt-3 group-hover:text-brass transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted">{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="luxury-container pb-12">
        <Link href="/produtos" className="inline-flex items-center gap-2 text-sm text-muted hover:text-charcoal">
          <ArrowLeft className="h-4 w-4" />
          Voltar aos produtos
        </Link>
      </div>
    </>
  );
}
