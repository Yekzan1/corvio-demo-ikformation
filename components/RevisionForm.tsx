"use client";

import { useState } from "react";
import { Check } from "@/components/Icons";

const field =
  "w-full rounded-xl border border-[rgba(47,93,80,0.22)] bg-[rgba(47,93,80,0.05)] px-4 py-3 text-sm text-encre placeholder:text-taupe outline-none transition-colors focus:border-sapin";
const labelCls = "mb-2 block text-[11px] uppercase tracking-[0.2em] text-taupe";

const PRESTATIONS = [
  "Forfait révision 14 points — 35 €",
  "Crevaison / chambre à air — 8 €",
  "Dévoilage de roue — 12 €",
  "Purge de freins — 25 €",
  "Diagnostic vélo électrique",
  "Montage d'accessoires",
  "Autre — je décris mon besoin",
];

export function RevisionForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex min-h-[440px] flex-col items-center justify-center rounded-3xl border border-[rgba(47,93,80,0.22)] bg-[rgba(47,93,80,0.05)] p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-sapin/60 text-sapin">
          <Check size={30} weight="light" />
        </span>
        <p className="mt-6 font-display text-3xl font-semibold text-encre">
          Demande envoyée.
        </p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          Merci. L&apos;atelier vous rappelle pour confirmer le dépôt de votre
          vélo. En direct&nbsp;:{" "}
          <a href="tel:+33474098068" className="text-sapin">
            04 74 09 80 68
          </a>
          .
        </p>
        <p className="mt-6 text-[11px] text-taupe">
          Démo — aucune donnée n&apos;a réellement été transmise.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-3xl border border-[rgba(47,93,80,0.22)] bg-[rgba(47,93,80,0.05)] p-6 sm:p-8"
    >
      <div className="grid gap-5">
        <div>
          <label htmlFor="rev-prestation" className={labelCls}>
            Intervention souhaitée
          </label>
          <select id="rev-prestation" required className={field} defaultValue="">
            <option value="" disabled className="bg-creme">
              Choisir…
            </option>
            {PRESTATIONS.map((p) => (
              <option key={p} value={p} className="bg-creme">
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rev-prenom" className={labelCls}>
              Prénom
            </label>
            <input
              id="rev-prenom"
              type="text"
              required
              placeholder="Votre prénom"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="rev-tel" className={labelCls}>
              Téléphone
            </label>
            <input
              id="rev-tel"
              type="tel"
              required
              placeholder="06 00 00 00 00"
              className={field}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rev-velo" className={labelCls}>
              Votre vélo (marque, modèle)
            </label>
            <input
              id="rev-velo"
              type="text"
              placeholder="Ex. Merida Big Nine, KTM Macina…"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="rev-date" className={labelCls}>
              Date de dépôt souhaitée
            </label>
            <input id="rev-date" type="date" required className={field} />
          </div>
        </div>

        <div>
          <label htmlFor="rev-msg" className={labelCls}>
            Message
          </label>
          <textarea
            id="rev-msg"
            rows={4}
            placeholder="Symptôme, bruit, usage du vélo, urgence…"
            className={`${field} resize-none`}
          />
        </div>

        <button
          type="submit"
          className="mt-1 w-full rounded-full bg-sapin px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-creme transition-colors hover:bg-sapin-h"
        >
          Envoyer ma demande
        </button>

        <p className="text-[11px] leading-relaxed text-taupe">
          Démo — aucune donnée n&apos;est transmise. L&apos;atelier en
          direct&nbsp;:{" "}
          <a href="tel:+33474098068" className="text-encre">
            04 74 09 80 68
          </a>
          .
        </p>
      </div>
    </form>
  );
}
