import type { Metadata } from "next"; import Link from "next/link"; import { ArrowLeft, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation"; import { ageLabel, categories, formations, home, site } from "@/config/site";
import { contenus } from "@/config/contenus";
import { TechSheet } from "@/components/TechSheet"; import { Faq } from "@/components/Faq";
import { ContentBlock, ShapedPhoto, StepCards } from "@/components/FormationBlocks";
import { AgeCheck } from "@/components/AgeCheck"; import { FinalCta } from "@/components/HomeSections"; import { SearchBox } from "@/components/SearchBox";
import { btn, btnGhost } from "@/components/ui";

type P = { params: Promise<{ slug: string }> };
/** Bouton « Toutes les formations », en haut à gauche de la fiche (mobile : au-dessus de la photo). */
const BackLink = ({ className = "" }: { className?: string }) => (
  <Link href="/#formations" className={`group items-center gap-2 rounded-full border border-white/20 bg-carbon/60 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-gold hover:text-gold ${className}`}>
    <ArrowLeft aria-hidden className="h-4 w-4 transition group-hover:-translate-x-0.5" />Toutes les formations</Link>);
const find = (slug: string) => formations.find(x => x.slug === slug && x.published);
export const generateStaticParams = () => formations.filter(f => f.published).map(f => ({ slug: f.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const f = find((await params).slug); if (!f) return {};
  const title = `${f.name} à ${site.city} | ${site.name}`;
  const description = `${contenus[f.slug]?.lead ?? f.short} Dès ${f.age}, ${f.hours}. Auto-école ${site.name}, ${site.address}.`.replace(/\s+/g, " ");
  return { title, description, alternates: { canonical: `/formations/${f.slug}` }, openGraph: { title, description } };
}

export default async function Page({ params }: P) {
  const f = find((await params).slug); if (!f) notFound();
  const c = contenus[f.slug] ?? { lead: f.short, hero: home.heroImage, sections: [], faq: [] };
  const cat = categories.find(x => x.id === f.category);
  const faq = [...f.faq, ...c.faq];
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: site.url }, { "@type": "ListItem", position: 2, name: f.name, item: `${site.url}/formations/${f.slug}` }] };

  return (<main>
    {/* En-tête de fiche : fil d'Ariane, titre, accroche, photo arrondie */}
    <section className="carbon relative overflow-hidden bg-carbon">
      <div className="relative z-10 px-4 pt-4 lg:hidden"><BackLink className="inline-flex" /></div>
      <ShapedPhoto img={c.hero} priority className="h-56 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]" />
      <div className="relative mx-auto max-w-6xl px-4 py-10 lg:min-h-[420px] lg:py-16">
        <BackLink className="mb-6 hidden lg:inline-flex" />
        <nav aria-label="Fil d'Ariane"><ol className="flex flex-wrap items-center gap-2 text-sm text-white/60">
          <li><Link href="/" className="inline-block py-2 underline underline-offset-4 hover:text-gold">Accueil</Link></li>
          {cat && <li className="flex items-center gap-2"><ChevronRight aria-hidden className="h-4 w-4 text-gold" />{cat.nav}</li>}
          <li aria-current="page" className="flex items-center gap-2 text-white"><ChevronRight aria-hidden className="h-4 w-4 text-gold" />{f.name}</li></ol></nav>
        <p className="eyebrow mt-8">{[cat?.nav ?? "Formation", ageLabel(f)].filter(Boolean).join(" · ")}</p>
        <h1 className="title-xl mt-4 max-w-2xl">{f.name}</h1>
        <p className="mt-6 max-w-xl text-lg text-white/75 md:text-xl">{c.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href={`/inscription?formation=${f.slug}`} className={btn}>S'inscrire</Link><Link href="/comparateur" className={btnGhost}>Comparer</Link></div>
      </div>
    </section>

    {/* Bandeau doré de recherche */}
    <div aria-hidden className="checker-sm" />
    <section className="border-b border-white/10 bg-anthracite"><div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-6 md:flex-row md:justify-center md:gap-8">
      <p className="font-semibold text-white/80">Pas la bonne formation ?</p><SearchBox className="w-full max-w-md" /></div></section>

    <div className="mx-auto max-w-6xl px-4 pt-16"><TechSheet f={f} /></div>

    {/* Étapes */}
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow">Le parcours</p><h2 className="title-lg mt-4">{f.name}, comment ça se passe ?</h2></div>
      <StepCards steps={f.steps} />
    </section>

    {c.sections.map((s, i) => <ContentBlock key={s.title} s={s} flip={i % 2 === 1} />)}

    <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 md:py-24">
      {faq.length > 0 && <div><div className="mb-10 text-center"><p className="eyebrow">FAQ</p><h2 className="title-lg mt-4">Nos réponses à tes questions</h2></div><Faq items={faq} /></div>}
      <AgeCheck />
    </section>
    <FinalCta />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
  </main>);
}
