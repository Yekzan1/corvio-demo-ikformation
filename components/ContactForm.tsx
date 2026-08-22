"use client";

import { useState } from "react";
import { Check } from "@/components/Icons";

const field =
  "w-full rounded-xl border border-[rgba(47,93,80,0.22)] bg-[rgba(47,93,80,0.05)] px-4 py-3 text-sm text-encre placeholder:text-taupe outline-none transition-colors focus:border-sapin";
const labelCls = "mb-2 block text-[11px] uppercase tracking-[0.2em] text-taupe";

const SUJETS = [
  "Le magasin — conseil vélo",
  "L'atelier — réparation / révision",
  "Le café — question ou groupe",
  "Location courte ou longue durée",
  "Autre demande",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-[rgba(47,93,80,0.22)] bg-[rgba(47,93,80,0.05)] p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-sapin/60 text-sapin">
          <Check size={26} weight="light" />
        </span>
        <p className="mt-5 font-display text-2xl font-semibold text-encre">
          Message envoyé.
        </p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          Merci, l&apos;équipe New Bike vous répond rapidement.
        </p>
        <p className="mt-5 text-[11px] text-taupe">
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
          <label htmlFor="c-sujet" className={labelCls}>
            Sujet
          </label>
          <select id="c-sujet" required className={field} defaultValue="">
            <option value="" disabled className="bg-creme">
              Choisir…
            </option>
            {SUJETS.map((s) => (
              <option key={s} value={s} className="bg-creme">
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="c-prenom" className={labelCls}>
              Prénom
            </label>
            <input
              id="c-prenom"
              type="text"
              required
              placeholder="Votre prénom"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="c-email" className={labelCls}>
              Email
            </label>
            <input
              id="c-email"
              type="email"
              required
              placeholder="vous@exemple.fr"
              className={field}
            />
          </div>
        </div>

        <div>
          <label htmlFor="c-msg" className={labelCls}>
            Message
          </label>
          <textarea
            id="c-msg"
            rows={5}
            required
            placeholder="Votre question…"
            className={`${field} resize-none`}
          />
        </div>

        <button
          type="submit"
          className="mt-1 w-full rounded-full bg-sapin px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-creme transition-colors hover:bg-sapin-h"
        >
          Envoyer
        </button>
      </div>
    </form>
  );
}
