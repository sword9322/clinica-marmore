"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      <Image
        src="/images/projects/standard-bank.jpg"
        alt="Projeto Standard Bank — mármore polido"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-natural-black/40 via-natural-black/20 to-natural-black/60" />

      <div className="relative z-10 flex h-full items-end">
        <div className="luxury-container pb-20 md:pb-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-4xl"
          >
            <p className="label-upper text-brass mb-6">A arte de tratar bem a sua pedra</p>
            <h1 className="heading-display text-white text-balance mb-8">
              Excelência em pedra natural desde 1998
            </h1>
            <p className="text-lg text-white/70 max-w-xl mb-10 leading-relaxed">
              Restauro, polimento e tratamento de mármore, granito e pedras naturais
              para os projetos mais exigentes de Portugal e internacionalmente.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="brass" size="lg">
                <Link href="/projetos">
                  Ver Projetos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white hover:text-charcoal"
              >
                <Link href="/contacto">Orçamento Grátis</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
        <div className="h-12 w-px bg-white/30 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
