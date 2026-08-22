"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/velos", label: "Vélos & VAE" },
  { href: "/atelier", label: "L'Atelier" },
  { href: "/cafe", label: "Le Café" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const fermerEtRendreFocus = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const focusables = () =>
      Array.from(
        overlay.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fermerEtRendreFocus();
        return;
      }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (f.length === 0) return;
      const premier = f[0];
      const dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault();
        premier.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, fermerEtRendreFocus]);

  const Wordmark = (
    <Link
      href="/"
      onClick={() => setMenuOpen(false)}
      className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white whitespace-nowrap group"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF7D1A]/15 border border-[#FF7D1A]/40 text-[#FF7D1A] text-xs font-mono transition-transform group-hover:scale-105">
        NB
      </span>
      <span>
        New Bike <span className="text-[#FF7D1A]">·</span>
      </span>
    </Link>
  );

  return (
    <>
      {/* ── Floating glass island nav (modèle exact Brasserie du Théâtre) ── */}
      <div className="fixed top-[var(--banner-h)] left-0 right-0 z-[90] flex justify-center px-4 pointer-events-none">
        <div
          className={`pointer-events-auto mt-4 flex items-center rounded-full bg-[#080A0E]/80 backdrop-blur-xl ring-1 ring-white/10 shadow-[0_12px_45px_-10px_rgba(0,0,0,0.85)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled ? "py-1.5 pl-5 pr-1.5" : "py-2 pl-6 pr-2"
          }`}
        >
          {Wordmark}

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center" aria-label="Menu principal">
            <span className="mx-5 h-5 w-px bg-white/10" />
            <div className="flex items-center gap-6">
              {NAV_LINKS.map((l) => {
                const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-[28px] items-center font-body text-[13px] tracking-wide uppercase transition-colors duration-300 ${
                      active ? "text-[#FF7D1A] font-semibold" : "text-white/70 hover:text-[#FF7D1A]"
                    }`}
                  >
                    {l.label}
                    {active && (
                      <span className="absolute bottom-1 left-0 h-px w-full bg-[#FF7D1A]" />
                    )}
                  </Link>
                );
              })}
            </div>

            <a
              href="tel:+33474098068"
              className="ml-6 hidden xl:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-body text-xs text-white/80 hover:text-[#FF7D1A] hover:border-[#FF7D1A]/40 transition-colors"
            >
              <span>📞 04 74 09 80 68</span>
            </a>

            <Link
              href="/atelier"
              className="group ml-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7D1A] to-[#E06400] pl-5 pr-1.5 py-1.5 font-body text-[13px] font-bold uppercase tracking-wide text-[#080A0E] ring-1 ring-inset ring-black/10 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:brightness-110 active:scale-[0.97]"
            >
              Prendre RDV
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </Link>
          </nav>

          {/* Mobile hamburger (morphs to X) */}
          <button
            ref={burgerRef}
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-haspopup="dialog"
            onClick={() => (menuOpen ? fermerEtRendreFocus() : setMenuOpen(true))}
            className="lg:hidden relative ml-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 block h-[1.5px] w-5 bg-[#FF7D1A] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-[1.5px] w-5 -translate-y-1/2 bg-[#FF7D1A] transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-5 bg-[#FF7D1A] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* ── Full-screen overlay menu (modèle exact Brasserie du Théâtre) ── */}
      {menuOpen && (
        <div
          ref={overlayRef}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-[80] flex flex-col justify-center overflow-y-auto bg-[#080A0E]/98 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Navigation principale" className="px-8 py-24">
            {NAV_LINKS.map((l, i) => (
              <div
                key={l.href}
                className="border-b border-white/10"
              >
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={l.href === pathname ? "page" : undefined}
                  className="flex items-baseline justify-between gap-4 py-5"
                >
                  <span
                    className={`font-display text-[clamp(1.9rem,9vw,2.5rem)] font-bold ${
                      l.href === pathname ? "text-[#FF7D1A]" : "text-white"
                    }`}
                  >
                    {l.label}
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs text-[#FF7D1A]/50">
                    0{i + 1}
                  </span>
                </Link>
              </div>
            ))}

            <div className="mt-10 space-y-4">
              <Link
                href="/atelier"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7D1A] to-[#E06400] px-8 py-4 font-body text-sm font-bold uppercase tracking-wider text-[#080A0E]"
              >
                Prendre rendez-vous atelier
              </Link>

              <a
                href="tel:+33474098068"
                className="flex items-center justify-center gap-2 text-sm text-[#FF7D1A] font-semibold py-2"
              >
                <span>📞 Appeler le 04 74 09 80 68</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
