import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Solar NewTech — Équipement Solaire Professionnel",
    template: "%s | Solar NewTech",
  },
  description:
    "Découvrez notre gamme complète de panneaux solaires, onduleurs et batteries. Solutions photovoltaïques pour particuliers et professionnels.",
  keywords: ["panneaux solaires", "photovoltaïque", "énergie solaire", "onduleur", "batterie solaire"],
  openGraph: {
    siteName: "Solar NewTech",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-slate-950 text-slate-100 font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
