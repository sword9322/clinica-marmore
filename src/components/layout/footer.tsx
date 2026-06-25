import Link from "next/link";
import Image from "next/image";
import { footerNav } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="bg-charcoal text-stone-white">
      <div className="luxury-container section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image
              src="/images/brand/logo.png"
              alt="Clínica do Mármore"
              width={160}
              height={48}
              className="h-10 w-auto brightness-0 invert mb-6"
            />
            <p className="text-sm text-stone-white/60 leading-relaxed max-w-xs">
              Mais de duas décadas a tratar pedra natural com excelência.
              Lisboa, Portugal.
            </p>
          </div>

          <div>
            <h4 className="label-upper text-stone-white/40 mb-6">Empresa</h4>
            <ul className="space-y-3">
              {footerNav.empresa.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone-white/70 hover:text-brass transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-upper text-stone-white/40 mb-6">Serviços</h4>
            <ul className="space-y-3">
              {footerNav.servicos.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone-white/70 hover:text-brass transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-upper text-stone-white/40 mb-6">Contacto</h4>
            <address className="not-italic space-y-3 text-sm text-stone-white/70">
              <p>
                Rua dos Industriais, 29A
                <br />
                1200-685 Lisboa
              </p>
              <p>
                <a href="tel:+351213256829" className="hover:text-brass transition-colors">
                  +351 213 256 829
                </a>
              </p>
              <p>
                <a
                  href="mailto:geral@clinicadomarmore.pt"
                  className="hover:text-brass transition-colors"
                >
                  geral@clinicadomarmore.pt
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-stone-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-stone-white/40">
            © {new Date().getFullYear()} Clínica do Mármore. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/contacto" className="text-xs text-stone-white/40 hover:text-brass transition-colors">
              Privacidade
            </Link>
            <Link href="/contacto" className="text-xs text-stone-white/40 hover:text-brass transition-colors">
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
