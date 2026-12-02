import Link from "next/link";
import { Compass, Scale } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { Hero } from "@/components/Hero";
import { CategoryBlocks } from "@/components/CategoryBlocks";
import { FinalCta, Gallery, GeneralJourney, HomeContact, Simulator } from "@/components/HomeSections";
import { Section } from "@/components/ui";
import { SuccessStats } from "@/components/SuccessStats";
import { GuideCards } from "@/components/GuideCards";

export default function Home() {
  return (<main>
    <Hero />
    <Marquee />

    <Section id="formations" eyebrow="Nos formations" title="Choisis ton point de départ.">
      <CategoryBlocks />
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Link href="/orientation" className="group flex items-center gap-5 rounded-3xl border border-gold/30 bg-gold/[.06] p-7 transition hover:border-gold">
          <Compass aria-hidden className="h-10 w-10 shrink-0 text-gold" />
          <span><span className="block text-lg font-bold">Tu hésites ?</span><span className="text-white/60">Quelques questions pour trouver ta formation.</span></span></Link>
        <Link href="/comparateur" className="group flex items-center gap-5 rounded-3xl border border-white/10 bg-anthracite p-7 transition hover:border-gold/40">
          <Scale aria-hidden className="h-10 w-10 shrink-0 text-gold" />
          <span><span className="block text-lg font-bold">Compare les formations</span><span className="text-white/60">Âge, heures et boîte côte à côte.</span></span></Link>
      </div>
    </Section>

    <SuccessStats />
    <Simulator />
    <GeneralJourney />
    <Gallery />
    <Section id="guides" eyebrow="Guides pratiques" title="Avant de te lancer">
      <GuideCards />
      <Link href="/guides" className="mt-8 inline-flex items-center gap-2 font-semibold text-gold hover:underline">Tous les guides</Link>
    </Section>
    <HomeContact />
    <FinalCta />
  </main>);
}
