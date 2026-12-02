import "./globals.css"; import type { Metadata, Viewport } from "next"; import { Michroma, Inter } from "next/font/google";
import { Header } from "@/components/Header"; import { Footer } from "@/components/Footer"; import { MobileBar } from "@/components/MobileBar"; import { site } from "@/config/site";
import { localBusinessJsonLd } from "@/lib/seo";
// next/font héberge les polices sur le site : aucune requête vers Google côté visiteur.
const display = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const title = `Auto-école ${site.city} | ${site.name}`;
const description = `Permis B manuel et automatique, conduite accompagnée et supervisée, permis AM et code de la route à ${site.city}.`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: { default: title, template: `%s` }, description,
  alternates: { canonical: "/" },
  // Icônes (favicon.ico, icon.png, apple-icon.png) et image de partage (opengraph-image.png) : fichiers dans src/app, pris en compte automatiquement.
  openGraph: { type: "website", locale: "fr_FR", siteName: site.name, title, description },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0a0a0a", viewportFit: "cover" };
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="fr" className={`${display.variable} ${body.variable}`}><body className="font-body pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
    <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-black">Aller au contenu</a>
    <Header /><div id="contenu">{children}</div><Footer />
    <MobileBar />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
  </body></html>);
}
