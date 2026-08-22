"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "corvio-ikformation-welcome-dismissed";

export function DemoWelcomeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const alreadySeen = sessionStorage.getItem(STORAGE_KEY);
      if (!alreadySeen) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {}
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-welcome-title"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 md:p-8"
    >
      {/* Backdrop sombre flouté */}
      <div
        className="absolute inset-0 bg-[#080A0E]/85 backdrop-blur-xl transition-opacity"
        onClick={handleClose}
      />

      {/* Boîte Modale */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-[2.2rem] border border-[#FF7D1A]/40 bg-gradient-to-b from-[#121620] via-[#0D1017] to-[#080A0E] p-7 sm:p-9 text-[#F3F6FC] shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#FF7D1A]/15 blur-[60px]" />

        {/* Bouton fermeture */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer la fenêtre"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F3F6FC]/70 transition-all hover:border-[#FF7D1A]/40 hover:bg-white/10 hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="flex flex-col items-center text-center">
          {/* Logo / Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-2.5 shadow-inner">
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              i.K. FORMATION <span className="text-[#8ED0FF]">·</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#8ED0FF]/40 bg-[#8ED0FF]/10 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8ED0FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8ED0FF] animate-pulse" />
            Démonstration non contractuelle
          </span>

          <h2
            id="modal-welcome-title"
            className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
          >
            i.K. formation — Assistance numérique à domicile
          </h2>

          <div className="my-4 h-px w-20 bg-gradient-to-r from-transparent via-[#8ED0FF] to-transparent" />

          <p className="font-body text-xs sm:text-[13.5px] leading-relaxed text-[#F3F6FC]/90">
            <strong className="text-[#8ED0FF] font-bold">À partir de l&apos;audit que nous vous avons remis</strong>, l&apos;agence <strong className="text-white font-bold">Corvio</strong> a conçu cette démonstration non contractuelle pour présenter une proposition d&apos;expérience digitale sur-mesure pour valoriser l&apos;accompagnement de <strong className="text-white font-bold">i.K. formation</strong>. Les informations présentées sont issues du site officiel et des canaux publics de l&apos;entreprise.
          </p>

          <div className="mt-7 flex w-full flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:flex-1 rounded-full bg-gradient-to-r from-[#8ED0FF] to-[#3977A5] py-3.5 px-5 font-body text-xs font-bold uppercase tracking-[0.16em] text-[#10233E] shadow-[0_8px_25px_-5px_rgba(142,208,255,0.35)] transition-all hover:brightness-110 active:scale-95"
            >
              Découvrir la démo
            </button>

            <a
              href="https://corviofr.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto rounded-full border border-[#FF7D1A]/40 bg-white/[0.04] py-3.5 px-5 font-body text-xs font-semibold text-[#F3F6FC] transition-all hover:border-[#FF7D1A] hover:bg-white/10"
            >
              Agence Corvio ↗
            </a>
          </div>

          <p className="mt-4 text-[10px] text-[#F3F6FC]/50">
            Démonstration non contractuelle · Service à la personne · Intervention à domicile
          </p>
        </div>
      </div>
    </div>
  );
}
export default DemoWelcomeModal;
