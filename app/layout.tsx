import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Albert_Sans } from "next/font/google";
import "./globals.css";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { DemoWelcomeModal } from "@/components/DemoWelcomeModal";
import { PageTransitionModal } from "@/components/PageTransitionModal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const bricolage = Bricolage_Grotesque({
  variable: "--ff-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const albertSans = Albert_Sans({
  variable: "--ff-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "i.K. formation — Assistance informatique à domicile autour de Villefranche-sur-Saône",
  description:
    "i.K. formation accompagne les particuliers et les indépendants à domicile : installation, apprentissage et dépannage informatique autour de Villefranche-sur-Saône. Service à la personne.",
};

export const viewport: Viewport = {
  themeColor: "#10233E",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${bricolage.variable} ${albertSans.variable}`}>
      <body className="bg-ink-950 font-body text-white antialiased">
        <DisclaimerBanner />
        <DemoWelcomeModal />
        <PageTransitionModal />
        <Header />
        <main className="pt-[var(--banner-h)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
