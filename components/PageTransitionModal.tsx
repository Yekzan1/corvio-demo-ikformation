"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const TRANSITION_KEY = "corvio-newbike-transition-done";

export function PageTransitionModal() {
  const [targetHref, setTargetHref] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Interception des clics sur la page d'accueil ou partout sur le site
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      try {
        if (sessionStorage.getItem(TRANSITION_KEY) === "1") return;
      } catch {}

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("#") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href === "/" ||
        href === pathname
      ) {
        return;
      }

      if (href.startsWith("/")) {
        e.preventDefault();
        e.stopPropagation();
        setTargetHref(href);
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, [pathname]);

  // Si l'utilisateur arrive directement sur une page secondaire
  useEffect(() => {
    if (pathname && pathname !== "/") {
      try {
        if (sessionStorage.getItem(TRANSITION_KEY) !== "1") {
          setTargetHref(pathname);
        }
      } catch {}
    }
  }, [pathname]);

  const resterSurAccueil = () => {
    try {
      sessionStorage.setItem(TRANSITION_KEY, "1");
    } catch {}
    setTargetHref(null);
    if (pathname !== "/") {
      router.push("/");
    }
  };

  const continuerVersPage = () => {
    try {
      sessionStorage.setItem(TRANSITION_KEY, "1");
    } catch {}
    if (targetHref && targetHref !== pathname) {
      const destination = targetHref;
      setTargetHref(null);
      router.push(destination);
    } else {
      setTargetHref(null);
    }
  };

  if (!targetHref) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#080A0E]/85 backdrop-blur-xl transition-opacity"
        onClick={resterSurAccueil}
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-[2.2rem] border border-[#FF7D1A]/35 bg-gradient-to-b from-[#121620] via-[#0D1017] to-[#080A0E] p-7 sm:p-8 text-center text-[#F3F6FC] shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#FF7D1A]/15 blur-[50px]" />

        <button
          type="button"
          onClick={resterSurAccueil}
          aria-label="Fermer et rester sur la page d'accueil"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F3F6FC]/70 transition-all hover:bg-white/10 hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF7D1A]/40 bg-[#FF7D1A]/10 px-3.5 py-1 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#FF9E4A] mb-4 font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF7D1A]" />
          Note de démonstration
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
          Aperçu de page secondaire
        </h3>

        <div className="relative mx-auto my-3.5 h-px w-20 bg-gradient-to-r from-transparent via-[#FF7D1A] to-transparent" />

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#F3F6FC]/80 max-w-sm mx-auto">
          Seule la <strong className="text-[#FF9E4A] font-semibold">page d&apos;accueil</strong> a bénéficié de la refonte complète. Les autres pages sont de simples maquettes de démonstration.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={resterSurAccueil}
            className="w-full sm:flex-1 py-3 px-4 rounded-full text-xs font-bold uppercase tracking-[0.14em] text-[#080A0E] bg-gradient-to-r from-[#FF7D1A] to-[#E06400] shadow-[0_6px_20px_rgba(255,125,26,0.35)] transition-all hover:brightness-110 active:scale-95"
          >
            Rester sur l&apos;accueil
          </button>

          <button
            type="button"
            onClick={continuerVersPage}
            className="w-full sm:flex-1 py-3 px-4 rounded-full text-xs font-semibold text-[#F3F6FC] border border-white/20 bg-white/[0.04] hover:bg-white/10 transition-all active:scale-95"
          >
            Voir quand même →
          </button>
        </div>
      </div>
    </div>
  );
}
