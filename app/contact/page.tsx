import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Kicker } from "@/components/ui";
import {
  Clock,
  Coffee,
  MapPin,
  Phone,
  Storefront,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact — New Bike, Arnas & Gleizé | Démo Corvio",
  description:
    "Le Magasin New Bike : 83 impasse des Barrières, Arnas. Le New Bike Café : ZAC d'Épinay, 100 rue du Tacot Beaujolais, Gleizé. Tél 04 74 09 80 68. Démo non-contractuelle Corvio.",
};

export default function ContactPage() {
  return (
    <section className="min-h-[100dvh] px-6 pb-28 pt-[calc(var(--banner-h)+110px)]">
      <div className="mx-auto max-w-6xl">
        <Kicker className="reveal">Contact</Kicker>
        <h1 className="reveal mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.05] text-encre sm:text-6xl">
          Deux adresses, <span className="sapin-sheen">une même maison.</span>
        </h1>
        <p
          className="reveal mt-6 max-w-2xl text-base leading-relaxed text-taupe"
          style={{ transitionDelay: "80ms" }}
        >
          Le magasin et l&apos;atelier sont à Arnas, le café à Gleizé — à
          quelques minutes l&apos;un de l&apos;autre, au nord de
          Villefranche-sur-Saône. Un seul numéro pour tout&nbsp;:{" "}
          <a href="tel:+33474098068" className="u-link font-medium text-sapin">
            04 74 09 80 68
          </a>
          .
        </p>

        {/* ---------- Les deux lieux ---------- */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="reveal overflow-hidden rounded-3xl border border-[rgba(47,93,80,0.2)] bg-surface ring-bezel">
            <div className="p-8">
              <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.25em] text-sapin">
                <Storefront size={16} weight="light" />
                Le Magasin — Arnas
              </p>
              <div className="mt-5 space-y-4 text-sm text-taupe">
                <p className="flex items-start gap-2.5">
                  <MapPin size={17} weight="light" className="mt-0.5 shrink-0 text-sapin" />
                  <span>
                    83 impasse des Barrières
                    <br />
                    69400 Arnas
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock size={17} weight="light" className="mt-0.5 shrink-0 text-sapin" />
                  <span>
                    Lundi – Vendredi · 9h30-12h / 14h-19h
                    <br />
                    Samedi · 9h30-12h / 14h-18h
                    <br />
                    <span className="text-taupe/80">Dimanche fermé</span>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={17} weight="light" className="shrink-0 text-sapin" />
                  <a href="tel:+33474098068" className="u-link hover:text-encre">
                    04 74 09 80 68
                  </a>
                </p>
              </div>
            </div>
            <iframe
              title="Plan — Le Magasin New Bike, 83 impasse des Barrières, Arnas"
              src="https://www.openstreetmap.org/export/embed.html?bbox=4.7130%2C46.0056%2C4.7290%2C46.0176&layer=mapnik&marker=46.0116%2C4.7211"
              className="h-[260px] w-full border-0 grayscale-[35%]"
              loading="lazy"
            />
          </div>

          <div
            className="reveal overflow-hidden rounded-3xl border border-[rgba(185,155,95,0.4)] bg-surface ring-bezel"
            style={{ transitionDelay: "80ms" }}
          >
            <div className="p-8">
              <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.25em] text-laiton">
                <Coffee size={16} weight="light" />
                Le Café — Gleizé
              </p>
              <div className="mt-5 space-y-4 text-sm text-taupe">
                <p className="flex items-start gap-2.5">
                  <MapPin size={17} weight="light" className="mt-0.5 shrink-0 text-laiton" />
                  <span>
                    ZAC d&apos;Épinay — 100 rue du Tacot Beaujolais
                    <br />
                    69400 Gleizé
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock size={17} weight="light" className="mt-0.5 shrink-0 text-laiton" />
                  <span>
                    Lundi – Samedi · 9h15-12h30 / 14h-18h
                    <br />
                    <span className="text-taupe/80">Dimanche fermé</span>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={17} weight="light" className="shrink-0 text-laiton" />
                  <a href="tel:+33474098068" className="u-link hover:text-encre">
                    04 74 09 80 68
                  </a>
                </p>
              </div>
            </div>
            <iframe
              title="Plan — New Bike Café, ZAC d'Épinay, Gleizé"
              src="https://www.openstreetmap.org/export/embed.html?bbox=4.7005%2C45.9988%2C4.7165%2C46.0108&layer=mapnik&marker=46.0048%2C4.7085"
              className="h-[260px] w-full border-0 grayscale-[35%]"
              loading="lazy"
            />
          </div>
        </div>

        {/* ---------- Formulaire ---------- */}
        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="reveal font-display text-3xl font-bold leading-tight text-encre">
              Une question&nbsp;?
            </h2>
            <p
              className="reveal mt-4 max-w-md text-sm leading-relaxed text-taupe sm:text-base"
              style={{ transitionDelay: "60ms" }}
            >
              Conseil vélo, disponibilité d&apos;un modèle, location, atelier
              ou café — écrivez-nous, l&apos;équipe répond vite. Pour une
              réponse immédiate, le téléphone reste le plus direct.
            </p>
            <div
              className="reveal mt-8 rounded-3xl border border-[rgba(47,93,80,0.18)] bg-surface p-6"
              style={{ transitionDelay: "120ms" }}
            >
              <p className="text-sm leading-relaxed text-taupe">
                <span className="font-medium text-encre">
                  Pour une révision ou une réparation&nbsp;:
                </span>{" "}
                le formulaire dédié de la page atelier prépare votre dépôt en
                deux minutes.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="reveal" style={{ transitionDelay: "100ms" }}>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
