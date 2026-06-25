"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import { productCategories, type ProductCategory } from "@/data/navigation";
import { formatPrice, cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

export function ProductsCatalog() {
  const [category, setCategory] = useState<ProductCategory>("Todos");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "Todos" || p.category === category;
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, search]);

  return (
    <div className="flex flex-col lg:flex-row gap-12">
      <aside className="lg:w-64 shrink-0">
        <div className="sticky top-24 space-y-8">
          <div>
            <label className="label-upper mb-3 block">Pesquisar</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                type="search"
                placeholder="Nome ou descrição..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-border bg-transparent py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brass/30"
              />
            </div>
          </div>
          <div>
            <label className="label-upper mb-3 block">Categoria</label>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs text-left transition-all",
                    category === cat
                      ? "bg-charcoal text-stone-white"
                      : "text-muted hover:text-charcoal"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1">
        <p className="text-sm text-muted mb-8">
          {filtered.length} produto{filtered.length !== 1 ? "s" : ""}
        </p>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.05}>
              <Link href={`/produtos/${product.slug}`} className="group block h-full">
                <div className="glass-panel rounded-2xl overflow-hidden h-full transition-shadow hover:shadow-lift">
                  <div className="relative aspect-[4/5] bg-light-ivory overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover image-zoom"
                    />
                    {!product.inStock && (
                      <span className="absolute top-4 right-4 glass-panel rounded-full px-3 py-1 text-xs">
                        Esgotado
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="label-upper mb-2">{product.category}</p>
                    <h3 className="text-lg font-medium group-hover:text-brass transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm font-medium mt-3">
                      {product.priceMax
                        ? `${formatPrice(product.price)} – ${formatPrice(product.priceMax)}`
                        : formatPrice(product.price)}
                    </p>
                    {product.inStock && product.stockCount && (
                      <p className="text-xs text-muted mt-1">Em stock</p>
                    )}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
