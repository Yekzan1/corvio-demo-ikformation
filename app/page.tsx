import Image from "next/image";
import Link from "next/link";

const CONTACT = "tel:0648588881";
const EMAIL = "mailto:ikformation@outlook.fr";

const SERVICES = [
  ["Installer du matériel", "Ordinateur, tablette, smartphone, imprimante, TV connectée, box opérateur et objets connectés."],
  ["Apprendre à utiliser", "Logiciels, applications, Internet en sécurité, emails, WhatsApp, photos, sauvegarde et intelligence artificielle."],
  ["Se faire dépanner", "Ordinateur lent, tablette déconnectée, mails illisibles, virus, mises à jour, maintenance et conseils de sécurité."],
];

const STEPS = [
  ["01", "Un expert chez vous", "i.K. formation intervient directement à domicile, avec une assistance adaptée à votre matériel et à votre niveau."],
  ["02", "Des explications claires", "L’objectif est de vous rendre autonome dans l’usage quotidien de vos équipements numériques."],
  ["03", "Un accompagnement de proximité", "Basée à Villefranche-sur-Saône, l’entreprise intervient dans un rayon annoncé de 50 km."],
];

export default function Home() {
  return (
    <main className="bg-[#F5F7FA] text-[#15233B]">
      <section className="relative min-h-[88vh] overflow-hidden bg-[#10233E] px-5 pb-24 pt-28 text-white sm:px-8 lg:px-12">
        <Image src="/ik/hero.jpg" alt="Intervention informatique à domicile i.K. Formation" fill priority className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#10233E]/95 via-[#10233E]/80 to-[#0C1729]/80" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Image src="/ik/logo.png" alt="Logo i.K. formation" width={250} height={69} className="mb-10 h-auto w-44 brightness-0 invert sm:w-56" />
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.25em] text-[#8ED0FF]">Service à la personne · Intervention à domicile</p>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">Le numérique, <span className="text-[#8ED0FF]">enfin simple.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">Un expert chez vous en moins de 48h. Installation, apprentissage et dépannage informatique à domicile autour de Villefranche-sur-Saône.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row"><a href={CONTACT} className="rounded-full bg-[#8ED0FF] px-7 py-4 text-center text-xs font-bold uppercase tracking-[.16em] text-[#10233E] transition hover:bg-white">Appeler le 06 48 58 88 81</a><Link href="/contact" className="rounded-full border border-white/25 px-7 py-4 text-center text-xs font-semibold uppercase tracking-[.16em] transition hover:border-white/70 hover:bg-white/10">Être rappelé</Link></div>
          </div>
          <div className="lg:col-span-4 lg:pb-3"><div className="rounded-[2rem] border border-white/15 bg-white/[.08] p-7 backdrop-blur-xl"><p className="font-display text-6xl font-extrabold text-[#8ED0FF]">50%</p><p className="mt-2 text-sm leading-relaxed text-white/80">Déduction d’impôt annoncée sur les prestations éligibles de service à la personne.</p><p className="mt-5 border-t border-white/15 pt-5 text-xs text-white/55">Vérifiez les conditions applicables à votre situation.</p></div></div>
        </div>
      </section>

      <section className="border-b border-[#15233B]/10 bg-white px-5 py-14 sm:px-8"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">{STEPS.map(([num, title, desc]) => <article key={num} className="border-l-2 border-[#8ED0FF] pl-5"><p className="font-mono text-xs font-bold text-[#3977A5]">{num}</p><h2 className="mt-3 font-display text-2xl font-bold">{title}</h2><p className="mt-2 text-sm leading-relaxed text-[#526176]">{desc}</p></article>)}</div></section>

      <section className="px-5 py-24 sm:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="font-mono text-[10px] font-bold uppercase tracking-[.24em] text-[#3977A5]">Ce que nous faisons</p><h2 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-6xl">Une aide concrète, à votre porte.</h2><p className="mt-5 text-base leading-relaxed text-[#526176]">i.K. formation accompagne les particuliers et les indépendants dans l’installation, l’apprentissage et le dépannage de leurs équipements connectés.</p></div><div className="mt-14 grid gap-5 lg:grid-cols-3">{SERVICES.map(([title, desc], index) => <article key={title} className="rounded-[2rem] border border-[#15233B]/10 bg-white p-8 shadow-[0_20px_50px_-35px_rgba(21,35,59,.5)]"><span className="font-display text-5xl font-extrabold text-[#8ED0FF]">0{index + 1}</span><h3 className="mt-8 font-display text-2xl font-bold">{title}</h3><p className="mt-4 text-sm leading-relaxed text-[#526176]">{desc}</p><Link href="/atelier" className="mt-7 inline-flex text-xs font-bold uppercase tracking-[.16em] text-[#3977A5]">En savoir plus <span className="ml-2">→</span></Link></article>)}</div></div></section>

      <section className="bg-[#10233E] px-5 py-24 text-white sm:px-8 lg:py-32"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.24em] text-[#8ED0FF]">Une présence locale</p><h2 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-6xl">Du premier branchement à la confiance.</h2><p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">Avec plus de 10 ans d’expérience annoncés sur la présentation de l’entreprise, i.K. formation adapte son accompagnement à votre niveau, chez vous, sans jargon inutile.</p><div className="mt-9 flex flex-wrap gap-3"><span className="rounded-full border border-white/20 px-4 py-2 text-xs text-white/75">Villefranche-sur-Saône</span><span className="rounded-full border border-white/20 px-4 py-2 text-xs text-white/75">Rayon de 50 km</span><span className="rounded-full border border-white/20 px-4 py-2 text-xs text-white/75">Intervention 7j/7</span></div></div><div className="rounded-[2rem] border border-[#8ED0FF]/30 bg-[#8ED0FF]/10 p-8"><p className="font-display text-3xl font-bold">Besoin d’aide aujourd’hui&nbsp;?</p><p className="mt-4 text-sm leading-relaxed text-white/70">Appelez directement i.K. formation ou écrivez pour décrire votre équipement et votre besoin.</p><div className="mt-8 flex flex-col gap-3"><a href={CONTACT} className="rounded-full bg-[#8ED0FF] px-6 py-3.5 text-center text-sm font-bold text-[#10233E]">06 48 58 88 81</a><a href={EMAIL} className="rounded-full border border-white/25 px-6 py-3.5 text-center text-sm font-semibold text-white">ikformation@outlook.fr</a></div></div></div></section>

      <section className="bg-[#8ED0FF] px-5 py-24 text-center sm:px-8"><div className="mx-auto max-w-3xl"><p className="font-mono text-[10px] font-bold uppercase tracking-[.24em] text-[#10233E]">Contact</p><h2 className="mt-5 font-display text-5xl font-extrabold leading-tight text-[#10233E] sm:text-7xl">On commence par votre besoin.</h2><p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#10233E]/70">Installation, cours, dépannage ou conseil : l’équipe i.K. formation intervient à domicile dans la région annoncée.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><a href={CONTACT} className="rounded-full bg-[#10233E] px-7 py-4 text-xs font-bold uppercase tracking-[.16em] text-white">Appeler maintenant</a><a href={EMAIL} className="rounded-full border border-[#10233E]/30 px-7 py-4 text-xs font-bold uppercase tracking-[.16em] text-[#10233E]">Écrire un email</a></div></div></section>
    </main>
  );
}
