"use client";

import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/shared/reveal";

export function FeaturedProductsSection() {
  const featured = getFeaturedProducts();

  return (
    <section className="section-padding">
      <div className="luxury-container">
        <Reveal>
          <SectionHeader
            label="Loja"
            title="Produtos premium"
            description="Produtos profissionais Bellinzoni para tratamento e manutenção de pedra natural."
          />
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <StaggerItem key={product.slug}>
              <Link
                href={`/produtos/${product.slug}`}
                className="group block"
              >
                <div className="glass-panel rounded-2xl overflow-hidden transition-shadow duration-500 hover:shadow-lift">
                  <div className="relative aspect-square bg-light-ivory overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover image-zoom"
                    />
                  </div>
                  <div className="p-6">
                    <p className="label-upper mb-2">{product.category}</p>
                    <h3 className="text-lg font-medium text-charcoal group-hover:text-brass transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted mt-2 line-clamp-2">
                      {product.excerpt}
                    </p>
                    <p className="text-sm font-medium text-charcoal mt-4">
                      {product.priceMax
                        ? `${formatPrice(product.price)} – ${formatPrice(product.priceMax)}`
                        : formatPrice(product.price)}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-12 text-center">
          <Link
            href="/produtos"
            className="text-sm uppercase tracking-[0.15em] text-charcoal hover:text-brass transition-colors"
          >
            Ver todos os produtos →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
