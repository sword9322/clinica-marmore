import type { Metadata } from "next";
import { ProductsCatalog } from "@/components/sections/products/products-catalog";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Produtos profissionais Bellinzoni para limpeza, proteção, polimento e manutenção de pedra natural.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="pt-32 pb-8">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper mb-4">Loja</p>
            <h1 className="heading-display text-charcoal max-w-3xl">
              Produtos profissionais
            </h1>
            <p className="prose-luxury mt-6 max-w-2xl">
              Selecionamos os melhores produtos europeus para tratamento,
              proteção e manutenção de pedra natural.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="pb-24">
        <div className="luxury-container">
          <ProductsCatalog />
        </div>
      </section>
    </>
  );
}
