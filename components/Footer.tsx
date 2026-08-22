import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/velos", label: "Showroom Vélos & VAE" },
  { href: "/atelier", label: "Atelier & Révision" },
  { href: "/cafe", label: "Le Café Cycliste" },
  { href: "/contact", label: "Contact & Accès" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080A0E] text-[#F3F6FC] pt-20 pb-12 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid gap-12 lg:grid-cols-12 pb-16 border-b border-white/10">
          {/* Col 1 : Brand & Bio */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-block group">
              <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                NEW BIKE <span className="text-[#FF7D1A]">·</span>
              </span>
            </Link>

            <p className="font-body text-sm text-white/70 leading-relaxed max-w-md">
              Magasin indépendant de vélos et VAE à Arnas, atelier mécanique toutes marques et café cycliste à Gleizé. Tenu par des passionnés qui roulent toutes les semaines en Beaujolais.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="tel:+33474098068"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7D1A] to-[#E06400] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#080A0E] shadow-md hover:brightness-110 transition-all"
              >
                <span>📞 04 74 09 80 68</span>
              </a>

              <a
                href="mailto:newbikecafe@hotmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/80 hover:bg-white/10 hover:border-white/30 transition-all"
              >
                <span>newbikecafe@hotmail.com</span>
              </a>
            </div>
          </div>

          {/* Col 2 : Arnas */}
          <div className="lg:col-span-3 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF7D1A] font-semibold block mb-2">
              Magasin &amp; Showroom
            </span>
            <h4 className="font-display text-lg font-bold text-white">New Bike Arnas</h4>
            <p className="text-xs text-white/70 leading-relaxed">
              83 Impasse des Barrières<br />
              69400 Arnas
            </p>
            <div className="pt-2 border-t border-white/5 text-xs text-white/60 space-y-1">
              <p>Lun – Ven : 9h30–12h30 · 14h00–19h00</p>
              <p>Samedi : 9h30–12h30 · 14h00–18h00</p>
            </div>
          </div>

          {/* Col 3 : Gleizé */}
          <div className="lg:col-span-2 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF7D1A] font-semibold block mb-2">
              Café Cycliste &amp; Atelier
            </span>
            <h4 className="font-display text-lg font-bold text-white">New Bike Gleizé</h4>
            <p className="text-xs text-white/70 leading-relaxed">
              100 Rue du Tacot<br />
              ZAC d&apos;Épinay<br />
              69400 Gleizé
            </p>
            <div className="pt-2 border-t border-white/5 text-xs text-white/60 space-y-1">
              <p>Du mardi au samedi</p>
              <p>Location VAE &amp; Terrasse</p>
            </div>
          </div>

          {/* Col 4 : Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF7D1A] font-semibold block mb-2">
              Navigation
            </span>
            <ul className="space-y-2 text-xs">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/70 hover:text-[#FF7D1A] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 New Bike. Tous droits réservés.</p>
          <p>
            Démo réalisée par{" "}
            <a
              href="https://corviofr.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF7D1A] font-semibold hover:underline"
            >
              Corvio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
