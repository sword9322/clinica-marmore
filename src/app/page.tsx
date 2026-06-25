import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/home/hero";
import { FeaturedProjectsSection } from "@/components/sections/home/featured-projects";
import { StoneCategoriesSection } from "@/components/sections/home/stone-categories";
import { ServicesSection } from "@/components/sections/home/services";
import { ProcessSection } from "@/components/sections/home/process";
import { WhyUsSection } from "@/components/sections/home/why-us";
import { TestimonialsSection, PartnersSection } from "@/components/sections/home/testimonials";
import { BeforeAfterSection } from "@/components/sections/home/before-after";
import { FeaturedProductsSection } from "@/components/sections/home/featured-products";
import { CtaSection } from "@/components/sections/home/cta";

export const metadata: Metadata = {
  title: "Clínica do Mármore — Excelência em Pedra Natural",
  description:
    "Restauro, polimento e tratamento de mármore, granito e pedras naturais. Mais de 25 anos de experiência em Lisboa, Portugal.",
  openGraph: {
    title: "Clínica do Mármore — Excelência em Pedra Natural",
    description:
      "Restauro, polimento e tratamento de pedra natural para projetos residenciais e comerciais de luxo.",
    images: ["/images/projects/standard-bank.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <StoneCategoriesSection />
      <ServicesSection />
      <ProcessSection />
      <WhyUsSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <PartnersSection />
      <FeaturedProductsSection />
      <CtaSection />
    </>
  );
}
