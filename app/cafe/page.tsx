import type { Metadata } from "next";
import { Frame } from "@/components/Img";
import { Cta, Kicker } from "@/components/ui";
import { Bicycle, Clock, Coffee, MapPin, Users } from "@/components/Icons";

export const metadata: Metadata = {
  title: "New Bike Café — café cycliste à Gleizé (Beaujolais) | Démo Corvio",
  description:
    "Le New Bike Café, ZAC d'Épinay à Gleizé : le rendez-vous des cyclistes du Beaujolais, avant, pendant ou après la sortie. Lun-Sam 9h15-12h30 / 14h-18h. Démo non-contractuelle Corvio.",
};

export default function CafePage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-20 pt-[calc(var(--banner-h)+110px)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker tone="laiton" className="reveal">
              New Bike Café — Gleizé
            </Kicker>
            <h1 className="reveal mt-5 font-display text-5xl font-bold leading-[1.05] text-encre sm:text-6xl">
              La pause qui fait partie{" "}
              <span className="sapin-sheen">du parcours.</span>
            </h1>
            <p
              className="reveal mt-6 max-w-xl text-base leading-relaxed text-taupe sm:text-lg"
              style={{ transitionDelay: "80ms" }}
            >
              Un café tenu par des cyclistes, pour des cyclistes — et pour
              tous ceux qui aiment l&apos;ambiance. On s&apos;y donne
              rendez-vous avant la sortie, on y refait l&apos;étape après, on
              y passe simplement pour un bon café.
            </p>
            <div
              className="reveal mt-9 flex flex-wrap items-center gap-4"
              style={{ transitionDelay: "140ms" }}
            >
              <Cta href="/contact" variant="laiton" withArrow>
                Nous trouver
              </Cta>
              <Cta href="tel:+33474098068" variant="ghost" external>
                04 74 09 80 68
              </Cta>
            </div>
          </div>
          <div
            className="reveal-fade lg:col-span-5"
            style={{ transitionDelay: "160ms" }}
          >
            <Frame
              seed="cup-nb-1"
              alt="Café chaud entre les mains au comptoir"
              tone="soft"
              priority
              className="rounded-3xl ring-bezel shadow-luxe"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- Le concept ---------- */}
      <section className="border-y border-[rgba(47,93,80,0.12)] bg-surface px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Kicker className="reveal">Le concept</Kicker>
          <h2 className="reveal mt-5 max-w-2xl font-display text-3xl font-bold leading-tight text-encre md:text-4xl">
            Un « bike café » comme dans les grandes régions du vélo.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Bicycle,
                t: "Point de départ",
                d: "Parking facile en ZAC, café avalé, groupe au complet — et la route des vignes commence à deux coups de pédale.",
              },
              {
                icon: Coffee,
                t: "Vrai comptoir",
                d: "Café, boissons et petite pause sucrée — le ravitaillement d'avant ou d'après sortie, assis ou en terrasse selon la saison.",
              },
              {
                icon: Users,
                t: "Entre pratiquants",
                d: "On y parle matériel, parcours et météo de dimanche. Les conseils du magasin d'Arnas ne sont jamais loin.",
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.t}
                  className="reveal rounded-3xl border border-[rgba(47,93,80,0.16)] bg-creme p-8 ring-bezel"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-laiton/15 text-laiton">
                    <Icon size={22} weight="light" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-encre">
                    {c.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">
                    {c.d}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Infos pratiques ---------- */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="reveal-fade">
            <Frame
              seed="nb-cafe-02"
              alt="Lumière dorée de fin de sortie dans la campagne du Beaujolais"
              tone="warm"
              className="rounded-3xl shadow-luxe"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <div>
            <Kicker className="reveal">Infos pratiques</Kicker>
            <h2 className="reveal mt-5 font-display text-3xl font-bold leading-tight text-encre md:text-4xl">
              Facile à trouver, facile à repartir.
            </h2>
            <div className="mt-8 space-y-6">
              <div className="reveal flex items-start gap-4">
                <MapPin size={20} weight="light" className="mt-1 shrink-0 text-laiton" />
                <div>
                  <h3 className="text-base font-medium text-encre">Adresse</h3>
                  <p className="mt-1 text-sm leading-relaxed text-taupe">
                    ZAC d&apos;Épinay — 100 rue du Tacot Beaujolais
                    <br />
                    69400 Gleizé
                  </p>
                </div>
              </div>
              <div
                className="reveal flex items-start gap-4"
                style={{ transitionDelay: "60ms" }}
              >
                <Clock size={20} weight="light" className="mt-1 shrink-0 text-laiton" />
                <div>
                  <h3 className="text-base font-medium text-encre">
                    Horaires du café
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-taupe">
                    Lundi – Samedi · 9h15-12h30 / 14h-18h
                  </p>
                </div>
              </div>
              <div
                className="reveal rounded-3xl border border-[rgba(185,155,95,0.4)] bg-surface p-6"
                style={{ transitionDelay: "120ms" }}
              >
                <p className="text-sm leading-relaxed text-taupe">
                  <span className="font-medium text-encre">
                    Besoin du magasin ou de l&apos;atelier&nbsp;?
                  </span>{" "}
                  Ils sont à Arnas, 83 impasse des Barrières — à quelques
                  minutes du café. Les deux adresses sont détaillées sur la
                  page contact.
                </p>
                <div className="mt-4">
                  <Cta href="/contact" variant="ghost" withArrow>
                    Les deux adresses
                  </Cta>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA final ---------- */}
      <section className="bg-encre px-6 py-24 text-creme">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="reveal font-display text-4xl font-bold leading-[1.05] md:text-5xl">
            On garde une place au comptoir.
          </h2>
          <p
            className="reveal mt-5 text-base leading-relaxed text-[#CBBFA8]"
            style={{ transitionDelay: "80ms" }}
          >
            Lundi au samedi, ZAC d&apos;Épinay, Gleizé — casque autorisé à
            l&apos;intérieur.
          </p>
          <div
            className="reveal mt-9 flex flex-wrap items-center justify-center gap-4"
            style={{ transitionDelay: "140ms" }}
          >
            <Cta href="/contact" variant="laiton">
              Plan d&apos;accès
            </Cta>
            <Cta href="tel:+33474098068" variant="ghost-creme" external>
              04 74 09 80 68
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
