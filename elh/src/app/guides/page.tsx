import type { Metadata } from "next";
import { site } from "@/config/site";
import { GuideCards } from "@/components/GuideCards";
import { FinalCta } from "@/components/HomeSections";

export const metadata: Metadata = { title: `Guides pratiques du permis | ${site.name}`,
  description: `Inscription au permis, documents à fournir, conduite accompagnée : nos guides pratiques, par l'auto-école ${site.name} à ${site.city}.`,
  alternates: { canonical: "/guides" } };

export default function Page() {
  return (<main>
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-16 md:pt-24">
      <p className="eyebrow">Guides pratiques</p>
      <h1 className="title-xl mt-4 max-w-3xl">Tout comprendre avant de te lancer</h1>
      <p className="mt-6 max-w-2xl text-lg text-white/70">Les démarches, les documents et les règles, expliqués simplement. Chaque guide cite ses sources officielles.</p>
    </section>
    <section className="mx-auto max-w-6xl px-4 pb-24"><GuideCards /></section>
    <FinalCta />
  </main>);
}
