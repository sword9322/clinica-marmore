import type { Metadata } from "next";
import { TreatmentsEditorial } from "@/components/sections/treatments/treatments-editorial";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Tratamentos",
  description:
    "Lavagem, impermeabilização, polimento, cristalização e recuperação de pedra natural. Tratamentos profissionais Clínica do Mármore.",
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-stone-white">
        <div className="luxury-container">
          <Reveal>
            <p className="label-upper mb-4">Serviços</p>
            <h1 className="heading-display text-charcoal max-w-4xl">
              Tratamentos de excelência
            </h1>
            <p className="prose-luxury mt-6 max-w-2xl">
              Cada pedra merece um protocolo específico. Descubra os nossos
              tratamentos profissionais para preservar e realçar a beleza natural.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section-padding">
        <div className="luxury-container">
          <TreatmentsEditorial />
        </div>
      </section>
    </>
  );
}
