import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { faqGroups } from "@/config/faq";
import { FaqExplorer } from "@/components/FaqExplorer";
import { FinalCta } from "@/components/HomeSections";

export const metadata: Metadata = { title: `Questions fréquentes | ${site.name}`,
  description: `Âge, heures de conduite, code, conduite accompagnée, permis AM : les réponses aux questions fréquentes, par ${site.name} à ${site.city}.`,
  alternates: { canonical: "/faq" } };

export default function Page() {
  const groups = faqGroups();
  const ld = { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: groups.flatMap(g => g.items).map(i => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) };
  return (<main>
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-16 md:pt-24">
      <p className="eyebrow">FAQ</p>
      <h1 className="title-xl mt-4">Questions fréquentes</h1>
      <p className="mt-6 max-w-2xl text-lg text-white/70">Tu ne trouves pas ta réponse ? <Link href="/contact" className="text-gold underline underline-offset-4">Écris-nous</Link> ou consulte nos <Link href="/guides" className="text-gold underline underline-offset-4">guides pratiques</Link>.</p>
    </section>
    <section className="mx-auto max-w-6xl px-4 pb-24"><FaqExplorer groups={groups} /></section>
    <FinalCta />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
  </main>);
}
