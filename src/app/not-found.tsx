import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center section-padding">
      <div className="luxury-container text-center">
        <p className="label-upper mb-4">404</p>
        <h1 className="heading-section text-charcoal mb-6">Página não encontrada</h1>
        <p className="prose-luxury mb-10 max-w-md mx-auto">
          A página que procura não existe ou foi movida.
        </p>
        <Button asChild variant="brass">
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </section>
  );
}
