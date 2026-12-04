"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Menu, X, ChevronRight, Globe, ShieldCheck, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Stato per il toggle
  const pathname = usePathname();
  const logo = PlaceHolderImages.find((img) => img.id === "logo-aziendale");

  // Solo la home ha un hero scuro: le pagine /servizi/[city] hanno sfondo chiaro (bg-slate-100)
  const isDarkHeroPage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Chiudi il menu mobile al cambio di rotta
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Chiudi il menu mobile con tasto Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const checkIsActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const isTransparent = isDarkHeroPage && !isScrolled && !isMobileMenuOpen;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Servizi", href: "/servizi" },
    { name: "Progetti", href: "/progetti" },
    { name: "Chi Siamo", href: "/chi-siamo" },
    { name: "Contatti", href: "/contatti" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav
        aria-label="Navigazione Principale"
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 sm:px-6 w-full max-w-[100vw]",
          isTransparent
            ? "bg-gradient-to-b from-black/50 to-transparent py-4 sm:py-5"
            : "bg-white/90 backdrop-blur-xl border-b border-slate-200/50 shadow-md py-3",
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group shrink min-w-0 pr-4"
            aria-label="Torna alla Home"
          >
            <div
              className={cn(
                "relative rounded-xl overflow-hidden shadow-md ring-1 ring-slate-200/50 group-hover:scale-105 transition-all duration-300 bg-white shrink-0",
                isTransparent
                  ? "h-11 w-11 sm:h-12 sm:w-12"
                  : "h-10 w-10 sm:h-11 sm:w-11",
              )}
            >
              {logo && (
                <Image
                  src={logo.imageUrl}
                  alt="L.I-Costruzioni"
                  fill
                  sizes="(max-width: 640px) 44px, 48px"
                  className="object-contain p-1.5"
                  priority
                />
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <span
                className={cn(
                  "font-black tracking-tight transition-all leading-tight truncate",
                  isTransparent
                    ? "text-base sm:text-lg md:text-xl text-white"
                    : "text-base sm:text-lg text-slate-900",
                )}
              >
                L.I-Costruzioni <span className="text-amber-500">SRL</span>
              </span>

              <div
                className={cn(
                  "flex items-center gap-2 transition-all duration-300",
                  isTransparent ? "text-slate-300 mt-0.5" : "text-slate-500 mt-0.5",
                  isScrolled && "opacity-0 h-0 invisible",
                )}
              >
                {/* Elemento Visivo: Una linea dorata e il nuovo claim */}
                <span className="hidden sm:block h-[1px] w-4 bg-amber-500/50 shrink-0" />

                <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] flex items-center gap-1.5 truncate">
                  <Globe size={10} className="text-amber-500 shrink-0" />
                  <span className="truncate">General Contractor · Costruzioni &amp; Ristrutturazioni</span>
                </span>

                {/* SEO SAFE-GUARD: Google legge questo, l'utente vede il brand sopra */}
                <span className="sr-only">
                  Impresa edile e General Contractor operante in tutto il Lazio: Roma, Latina, Terracina, Sabaudia, San Felice Circeo e Fondi.
                </span>
              </div>
            </div>
          </Link>

          {/* MENU DESKTOP */}
          <ul
            className={cn(
              "hidden md:flex items-center gap-10 font-bold",
              isTransparent ? "text-white/95" : "text-slate-700",
            )}
          >
            {navLinks.map((link) => {
              const isActive = checkIsActive(link.href);
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-sm uppercase tracking-wide relative py-1 transition-colors hover:text-amber-500 group/link",
                      isActive &&
                      (isTransparent ? "text-amber-400" : "text-amber-600"),
                    )}
                  >
                    {link.name}
                    <span
                      className={cn(
                        "absolute -bottom-1 left-0 h-[2px] bg-amber-500 transition-all duration-300",
                        isActive ? "w-full" : "w-0 group-hover/link:w-full",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA & TOGGLE MOBILE */}
          <div className="flex items-center gap-4 shrink-0">
            <Button
              asChild
              className={cn(
                "hidden sm:flex font-black text-[10px] uppercase tracking-[0.2em] shadow-md transition-all active:scale-95 rounded-full px-6 h-10",
                isTransparent
                  ? "bg-amber-500 text-slate-900 hover:bg-white hover:text-slate-900"
                  : "bg-slate-900 text-white hover:bg-amber-600 hover:text-white shadow-slate-200",
              )}
            >
              <Link href="/contatti">Richiedi un preventivo</Link>
            </Button>

            {/* BOTTONE HAMBURGER */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "p-2 rounded-lg md:hidden transition-colors shrink-0",
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-slate-900 hover:bg-slate-100",
              )}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMobileMenuOpen ? "Chiudi menu" : "Apri menu"}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
      {/* MENU MOBILE OVERLAY */}
      <div
        id="mobile-nav-menu"
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          "fixed inset-0 z-[90] bg-white transition-all duration-500 ease-in-out md:hidden flex flex-col pt-32 px-6 sm:px-8 overflow-y-auto overflow-x-hidden w-full max-w-[100vw]",
          isMobileMenuOpen
            ? "translate-x-0 visible pointer-events-auto"
            : "translate-x-full invisible pointer-events-none",
        )}
      >
        <ul className="flex flex-col gap-8">
          {navLinks.map((link) => {
            const isActive = checkIsActive(link.href);
            return (
              <li key={link.href} className="border-b border-slate-100 pb-4">
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className="flex items-center justify-between group"
                >
                  <span
                    className={cn(
                      "text-3xl font-black tracking-tighter transition-colors",
                      isActive ? "text-amber-600" : "text-slate-900",
                    )}
                  >
                    {link.name}
                  </span>
                  <ChevronRight className="text-amber-500 group-hover:translate-x-2 transition-transform" />
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/certificazione-soa"
          className="mt-6 inline-flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-950 text-white border border-amber-500/40 active:scale-[0.98] transition-all"
        >
          <span className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Certificazione SOA • N. 8148/69/07</span>
          </span>
          <ArrowUpRight className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
        </Link>

        <div className="mt-auto mb-12 pt-6 space-y-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
            Contatti Diretti
          </p>
          <div className="flex flex-col gap-2">
            <a
              href="tel:+393248643886"
              className="text-xl font-bold text-slate-900"
            >
              Cell: 324.8643886 Luca
            </a>
            <a
              href="mailto:licostruzioni.luca@gmail.com"
              className="text-slate-600 hover:text-amber-600 transition-colors"
            >
              licostruzioni.luca@gmail.com
            </a>
          </div>
          <Button
            className="w-full bg-amber-500 text-slate-950 font-bold h-12 rounded-xl text-sm shadow-md hover:bg-amber-400 hover:text-slate-950 active:scale-95 transition-all duration-300 border-none flex items-center justify-center"
            asChild
          >
            <Link href="/contatti">Richiedi Sopralluogo</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
