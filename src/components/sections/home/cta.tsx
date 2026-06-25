"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function CtaSection() {
  return (
    <section className="section-padding bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,var(--brass)_0%,transparent_50%)]" />
      </div>
      <div className="luxury-container relative">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="label-upper text-brass mb-6">Vamos conversar</p>
          <h2 className="heading-section text-stone-white mb-6">
            Tem um projeto?
          </h2>
          <p className="prose-luxury text-stone-white/60 mb-10 max-w-xl mx-auto">
            Somos uma equipa de profissionais com ideias exclusivas e ajudamos
            empresas e particulares a criar espaços únicos em pedra natural.
          </p>
          <Button asChild variant="brass" size="lg">
            <Link href="/contacto">
              Contate-nos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
