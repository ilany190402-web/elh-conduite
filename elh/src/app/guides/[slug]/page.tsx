import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, ExternalLink, Info } from "lucide-react";
import { formations, metaLine, site } from "@/config/site";
import { guides } from "@/config/guides";
import { ShapedPhoto } from "@/components/FormationBlocks";
import { GuideCards } from "@/components/GuideCards";
import { FinalCta } from "@/components/HomeSections";
import { btn } from "@/components/ui";

type P = { params: Promise<{ slug: string }> };
const find = (slug: string) => guides.find(g => g.slug === slug);
const anchor = (h: string) => h.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const generateStaticParams = () => guides.map(g => ({ slug: g.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = find((await params).slug); if (!g) return {};
  return { title: `${g.title} | ${site.name}`, description: g.lead, alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.title, description: g.lead } };
}

export default async function Page({ params }: P) {
  const g = find((await params).slug); if (!g) notFound();
  const related = g.related.map(s => formations.find(f => f.slug === s && f.published)).filter(Boolean) as typeof formations;
  const others = guides.filter(x => x.slug !== g.slug);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.lead,
    image: `${new URL(site.url).origin}${g.image.src}`, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name } };

  return (<main>
    <section className="carbon relative overflow-hidden bg-carbon">
      <ShapedPhoto img={g.image} priority className="h-56 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[40%]" />
      <div className="relative mx-auto max-w-6xl px-4 py-10 lg:min-h-[420px] lg:py-16">
        <Link href="/guides" className="group mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-carbon/60 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-gold hover:text-gold">
          <ArrowLeft aria-hidden className="h-4 w-4 transition group-hover:-translate-x-0.5" />Tous les guides</Link>
        <p className="eyebrow">{g.eyebrow}</p>
        <h1 className="title-xl mt-4 max-w-2xl !text-[36px] sm:!text-5xl lg:!text-6xl">{g.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-white/75">{g.lead}</p>
        <p className="mt-6 flex items-center gap-2 text-sm text-white/50"><Clock aria-hidden className="h-4 w-4" />{g.readMin} min de lecture · mis à jour en {g.updated}</p>
      </div>
    </section>
    <div aria-hidden className="checker-sm" />

    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:py-24">
      <article>
        {g.sections.map(s => (<section key={s.h} id={anchor(s.h)} className="scroll-mt-40 border-b border-white/10 py-8 first:pt-0 last:border-0">
          <h2 className="title-md">{s.h}</h2>
          {s.p?.map(t => <p key={t} className="mt-4 text-lg leading-relaxed text-white/80">{t}</p>)}
          {s.list && <ul className="mt-5 space-y-3">{s.list.map(t => (
            <li key={t} className="flex gap-3 text-white/85"><span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" />{t}</li>))}</ul>}
          {s.note && <p className="mt-6 flex gap-3 rounded-2xl border-l-4 border-gold bg-gold/[.06] p-5 text-white/80"><Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{s.note}</p>}
        </section>))}

        <div className="mt-10 rounded-2xl border border-white/10 p-6">
          <p className="eyebrow">Sources officielles</p>
          <ul className="mt-4 space-y-2 text-sm">{g.sources.map(s => (<li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/70 underline decoration-white/20 underline-offset-4 hover:text-gold">{s.label}<ExternalLink aria-hidden className="h-3.5 w-3.5" /></a></li>))}</ul>
          <p className="mt-4 text-xs text-white/40">La réglementation évolue : en cas de doute, la source officielle fait foi.</p>
        </div>
      </article>

      <aside className="space-y-5 lg:sticky lg:top-40 lg:self-start">
        <nav aria-label="Sommaire" className="hidden rounded-2xl border border-white/10 bg-anthracite p-6 lg:block">
          <p className="eyebrow">Sommaire</p>
          <ol className="mt-4 space-y-2 text-sm">{g.sections.map(s => <li key={s.h}><a href={`#${anchor(s.h)}`} className="text-white/70 hover:text-gold">{s.h}</a></li>)}</ol>
        </nav>
        {related.length > 0 && <div className="rounded-2xl border border-gold/30 bg-anthracite p-6">
          <p className="eyebrow">Formations liées</p>
          <ul className="mt-4 divide-y divide-white/10">{related.map(f => (<li key={f.slug}><Link href={`/formations/${f.slug}`} className="flex items-center justify-between gap-3 py-3 hover:text-gold">
            <span><span className="block font-semibold">{f.name}</span><span className="text-xs text-white/50">{metaLine(f)}</span></span><ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-gold" /></Link></li>))}</ul>
          <Link href="/inscription" className={`mt-4 w-full text-center ${btn}`}>S'inscrire</Link>
        </div>}
      </aside>
    </div>

    {others.length > 0 && <section className="mx-auto max-w-6xl px-4 pb-20">
      <h2 className="title-md mb-8">À lire aussi</h2><GuideCards items={others} /></section>}
    <FinalCta />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
  </main>);
}
