import type { Metadata } from "next";
import { Frame } from "@/components/Img";
import { Cta, Kicker } from "@/components/ui";
import {
  Check,
  Lightning,
  Mountains,
  Path,
  RoadHorizon,
  Tag,
  Bicycle,
  CalendarBlank,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Vélos & marques — New Bike, Arnas (Beaujolais) | Démo Corvio",
  description:
    "Route, gravel, VTT, VTC, électrique — Merida, KTM, Peugeot, Easybike. Essais au magasin d'Arnas, location courte et longue durée, coin bonnes affaires. Démo non-contractuelle Corvio.",
};

const GAMMES = [
  {
    seed: "wheel-nb-2",
    icon: RoadHorizon,
    title: "Route",
    desc: "Pour avaler les cols du Beaujolais ou tenir la roue en sortie club. Cadres carbone ou alu, groupes adaptés à votre pratique réelle — et un positionnement vérifié avant de partir.",
    points: ["Essai sur route", "Conseil positionnement", "Entretien suivi à l'atelier"],
  },
  {
    seed: "workshop-nb-1",
    icon: Path,
    title: "Gravel",
    desc: "Le vélo qui ne demande pas où vous allez : bitume, chemins de vignes, monotraces roulantes. La géométrie qui pardonne et les pneus qui passent partout.",
    points: ["Polyvalence totale", "Bagagerie possible", "Pneus au choix"],
  },
  {
    seed: "nb-trail-02",
    icon: Mountains,
    title: "VTT",
    desc: "Des sentiers des Pierres Dorées aux monts du Beaujolais — semi-rigides pour rouler efficace, tout-suspendus pour engager. On vous oriente selon vos traces, pas selon le catalogue.",
    points: ["Semi-rigide ou tout-suspendu", "Toutes tailles", "Conseil terrain"],
  },
  {
    seed: "nb-bike-04",
    icon: Bicycle,
    title: "VTC",
    desc: "Le quotidien, la balade en famille, la voie verte. Position confortable, équipement complet — le vélo qu'on prend sans réfléchir et qu'on garde longtemps.",
    points: ["Confort d'abord", "Équipé ville", "Rapport qualité-prix"],
  },
  {
    seed: "ride-nb-1",
    icon: Lightning,
    title: "Électrique",
    desc: "Ville, chemin ou montagne : l'assistance qui élargit vos horizons. Merida, KTM ou Easybike selon l'usage — et un atelier qui sait diagnostiquer les moteurs.",
    points: ["VTC, VTT et ville", "Diagnostic moteur à l'atelier", "Essai avant achat"],
  },
];

const MARQUES = [
  {
    nom: "Merida",
    ligne: "L'un des plus grands constructeurs mondiaux — route, VTT, électrique.",
  },
  {
    nom: "KTM",
    ligne: "La rigueur autrichienne, du VTT engagé au vélo électrique de caractère.",
  },
  {
    nom: "Peugeot",
    ligne: "L'héritage du cycle français, remis au goût du jour.",
  },
  {
    nom: "Easybike",
    ligne: "Le vélo électrique français, pensé pour le quotidien.",
  },
];

export default function VelosPage() {
  return (
    <>
      <section className="px-6 pb-20 pt-[calc(var(--banner-h)+110px)]">
        <div className="mx-auto max-w-6xl">
          <Kicker className="reveal">Les vélos</Kicker>
          <h1 className="reveal mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.05] text-encre sm:text-6xl">
            Des vélos pour <span className="sapin-sheen">toutes les pratiques.</span>
          </h1>
          <p
            className="reveal mt-6 max-w-2xl text-base leading-relaxed text-taupe"
            style={{ transitionDelay: "80ms" }}
          >
            Chez New Bike, ceux qui vous conseillent roulent. Route, gravel,
            VTT, VTC ou électrique — on vous oriente selon votre usage réel,
            et tout se passe au magasin d&apos;Arnas&nbsp;: essai, réglage,
            suivi.
          </p>
        </div>
      </section>

      {/* ---------- 5 gammes ---------- */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl space-y-8">
          {GAMMES.map((g, i) => {
            const Icon = g.icon;
            const invert = i % 2 === 1;
            return (
              <article
                key={g.title}
                className="reveal grid items-stretch overflow-hidden rounded-3xl border border-[rgba(47,93,80,0.16)] bg-surface ring-bezel lg:grid-cols-2"
              >
                <div className={invert ? "lg:order-2" : ""}>
                  <Frame
                    seed={g.seed}
                    alt={`Gamme ${g.title} — New Bike`}
                    aspect="aspect-[16/10] lg:aspect-auto lg:h-full"
                    tone="soft"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className={`p-8 sm:p-10 ${invert ? "lg:order-1" : ""}`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sapin/10 text-sapin">
                    <Icon size={22} weight="light" />
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-bold text-encre">
                    {g.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-taupe sm:text-base">
                    {g.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {g.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm text-encre">
                        <Check size={15} weight="bold" className="shrink-0 text-sapin" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- Marques ---------- */}
      <section className="bg-encre px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Kicker tone="laiton" className="reveal">
            Nos marques
          </Kicker>
          <h2 className="reveal mt-5 max-w-2xl font-display text-3xl font-bold leading-tight text-creme md:text-4xl">
            Quatre marques, choisies par des cyclistes.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-[rgba(246,241,231,0.12)] sm:grid-cols-2 lg:grid-cols-4">
            {MARQUES.map((m, i) => (
              <div
                key={m.nom}
                className="reveal bg-encre-2 p-8"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p className="font-display text-2xl font-bold text-creme">
                  {m.nom}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#CBBFA8]">
                  {m.ligne}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Occasion + location ---------- */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="reveal flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(185,155,95,0.4)] bg-surface ring-bezel">
            <div className="p-8 sm:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-laiton/15 text-laiton">
                <Tag size={22} weight="light" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-encre sm:text-3xl">
                Le coin bonnes affaires.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
                Déstockage, fins de série et occasions révisées par
                l&apos;atelier — le bon vélo au bon prix, avec le même conseil
                et le même suivi qu&apos;un vélo neuf. Le stock change au fil
                des semaines&nbsp;: le mieux est de passer.
              </p>
            </div>
            <Frame
              seed="derailleur-24"
              alt="Chemin de campagne entre les champs du Beaujolais"
              aspect="aspect-[16/7]"
              tone="soft"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div
            className="reveal flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(47,93,80,0.2)] bg-surface ring-bezel"
            style={{ transitionDelay: "80ms" }}
          >
            <div className="p-8 sm:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sapin/10 text-sapin">
                <CalendarBlank size={22} weight="light" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-encre sm:text-3xl">
                Location courte &amp; longue durée.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
                Une journée dans les vignes, un mois d&apos;essai avant
                d&apos;acheter, ou un vélo à l&apos;année&nbsp;: New Bike loue
                en courte comme en longue durée. Tarifs et disponibilités au
                magasin ou par téléphone.
              </p>
              <div className="mt-6">
                <Cta href="/contact" variant="ghost" withArrow>
                  Demander les disponibilités
                </Cta>
              </div>
            </div>
            <Frame
              seed="nb-cafe-02"
              alt="Herbes dorées en contre-jour au bord d'un chemin"
              aspect="aspect-[16/7]"
              tone="soft"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="reveal mx-auto mt-16 max-w-4xl rounded-3xl bg-surface p-10 text-center ring-bezel">
          <h2 className="font-display text-2xl font-bold text-encre sm:text-3xl">
            Le bon vélo s&apos;essaie.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
            Pas de réservation nécessaire — passez au magasin d&apos;Arnas aux
            heures d&apos;ouverture, on vous met en selle.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Cta href="/contact">Nous trouver</Cta>
            <Cta href="tel:+33474098068" variant="ghost" external>
              04 74 09 80 68
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
