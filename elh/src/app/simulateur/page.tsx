import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { home, site } from "@/config/site";
import { ShapedPhoto, StepCards } from "@/components/FormationBlocks";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/HomeSections";
import { Section, ToFill, btn, btnGhost, isDev } from "@/components/ui";
import { asset } from "@/lib/asset";

const sim = home.simulator;

export const metadata: Metadata = { title: `Le simulateur de conduite | ${site.name}`,
  description: sim.text || `Le simulateur de conduite de l'auto-école ${site.name} à ${site.city}.`, alternates: { canonical: "/simulateur" } };

/**
 * Page Simulateur. Structure prête ; tous les contenus viennent de home.simulator (site.ts).
 * En production, la page n'existe que lorsque la présentation (text) est remplie.
 */
export default function Page() {
  if (!sim.text && !isDev) notFound();
  const [main, ...rest] = sim.photos;
  return (<main>
    {/* En-tête : vidéo en boucle si fournie, sinon photo principale */}
    <section className="carbon relative overflow-hidden bg-carbon">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Notre simulateur</p>
          <h1 className="title-xl mt-4">{sim.title}</h1>
          {sim.text ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{sim.text}</p> : <div className="mt-6"><ToFill label="présentation du simulateur (home.simulator.text)" /></div>}
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/inscription" className={btn}>S'inscrire</Link><Link href="/contact" className={btnGhost}>Poser une question</Link></div>
        </div>
        <div>
          {sim.video
            ? <video src={asset(sim.video)} poster={main?.src} autoPlay muted loop playsInline aria-label="Le simulateur en vidéo" className="aspect-video w-full rounded-3xl border border-white/10 object-cover" />
            : main ? <ShapedPhoto img={main} round="left" priority className="h-80 md:h-[440px]" />
            : <ToFill label="vidéo (home.simulator.video) ou photo principale (home.simulator.photos)" />}
        </div>
      </div>
    </section>
    <div aria-hidden className="checker-sm" />

    {sim.specs.length > 0 && <Section eyebrow="Fiche technique" title="Un vrai poste de conduite">
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-gold/30 bg-gold/20 sm:grid-cols-2 lg:grid-cols-5">
        {sim.specs.map(x => (<div key={x.k} className="bg-anthracite p-6"><dt className="eyebrow">{x.k}</dt><dd className="mt-3 font-semibold text-white">{x.v}</dd></div>))}
      </dl>
    </Section>}

    {(sim.benefits.length > 0 || isDev) && <Section eyebrow="Pourquoi un simulateur" title="Ce qu'il t'apporte">
      {sim.benefits.length
        ? <ul className="grid gap-4 md:grid-cols-2">{sim.benefits.map((b, i) => (<li key={b} className="flex gap-5 rounded-3xl border border-white/10 bg-anthracite p-7">
            <span className="num text-2xl text-gold">{String(i + 1).padStart(2, "0")}</span><span className="text-lg text-white/85">{b}</span></li>))}</ul>
        : <ToFill label="les avantages du simulateur, 3 à 5 points (home.simulator.benefits)" />}
    </Section>}

    {(sim.session.length > 0 || isDev) && <Section eyebrow="Une séance" title="Comment ça se passe ?" center>
      {sim.session.length ? <StepCards steps={sim.session} /> : <ToFill label="le déroulé d'une séance, étape par étape (home.simulator.session)" />}
    </Section>}

    {(rest.length > 0 || isDev) && <Section eyebrow="En images" title="Le simulateur de près">
      {rest.length
        ? <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{rest.map(p => (<div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover" style={{ objectPosition: p.position }} /></div>))}</div>
        : <ToFill label="photos de détail du simulateur (home.simulator.photos, après la première)" />}
    </Section>}

    {(sim.faq.length > 0 || isDev) && <Section eyebrow="FAQ" title="Questions sur le simulateur" center>
      {sim.faq.length ? <Faq items={sim.faq} /> : <ToFill label="questions fréquentes (home.simulator.faq)" />}
    </Section>}

    <FinalCta />
  </main>);
}
