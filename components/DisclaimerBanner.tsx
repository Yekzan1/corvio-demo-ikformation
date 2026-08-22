"use client";

import { useState } from "react";

export function DisclaimerBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <aside className="fixed inset-x-0 top-0 z-[100] flex h-9 items-center justify-center bg-[#F28C28] px-4 text-[10px] font-bold uppercase tracking-[.14em] text-[#24150B] sm:text-[11px] sm:tracking-[.18em]" role="note" aria-label="Avertissement démonstration">
      <p className="truncate text-center">Démonstration conçue par Corvio — <a href="https://corviofr.vercel.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70">Découvrir l’agence</a></p>
      <button type="button" aria-label="Fermer le bandeau" onClick={() => { setOpen(false); document.documentElement.style.setProperty("--banner-h", "0px"); }} className="absolute right-2 flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10">×</button>
    </aside>
  );
}
