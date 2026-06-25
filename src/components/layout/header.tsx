"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const useLightHeader = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          useLightHeader
            ? "glass-panel shadow-soft py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="luxury-container flex items-center justify-between">
          <Link href="/" className="relative z-50 shrink-0">
            <Image
              src="/images/brand/logo.png"
              alt="Clínica do Mármore"
              width={140}
              height={40}
              className={cn(
                "h-8 w-auto transition-all duration-300",
                useLightHeader ? "brightness-0" : "brightness-0 invert"
              )}
              priority
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-300",
                  pathname === item.href
                    ? "text-brass"
                    : useLightHeader
                      ? "text-charcoal/70 hover:text-charcoal"
                      : "text-white/80 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              aria-label="Pesquisar"
              className={cn(
                "hidden p-2 transition-colors sm:block",
                useLightHeader ? "text-charcoal/70 hover:text-charcoal" : "text-white/80 hover:text-white"
              )}
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/produtos"
              aria-label="Carrinho"
              className={cn(
                "hidden items-center gap-1.5 p-2 text-xs transition-colors sm:flex",
                useLightHeader ? "text-charcoal/70 hover:text-charcoal" : "text-white/80 hover:text-white"
              )}
            >
              <ShoppingBag className="h-4 w-4" />
            </Link>
            <Button
              asChild
              variant={useLightHeader ? "default" : "outline"}
              size="sm"
              className={cn(
                "hidden md:inline-flex",
                !useLightHeader && "border-white/30 text-white hover:bg-white hover:text-charcoal"
              )}
            >
              <Link href="/contacto">Orçamento</Link>
            </Button>
            <button
              aria-label="Menu"
              onClick={() => setMobileOpen(true)}
              className={cn(
                "p-2 lg:hidden",
                useLightHeader ? "text-charcoal" : "text-white"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-natural-black/95 backdrop-blur-xl"
          >
            <div className="luxury-container flex h-full flex-col pt-24">
              <button
                aria-label="Fechar menu"
                onClick={() => setMobileOpen(false)}
                className="absolute right-6 top-6 p-2 text-white"
              >
                <X className="h-6 w-6" />
              </button>
              <nav className="flex flex-col gap-6">
                {mainNav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className="text-3xl font-light tracking-tight text-white hover:text-brass transition-colors"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pb-12">
                <Button asChild variant="brass" size="lg" className="w-full">
                  <Link href="/contacto">Pedir Orçamento</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
