import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";
import { home, site } from "@/config/site";
import { StartLights } from "@/components/StartLights";
import { MapEmbed } from "@/components/MapEmbed";
import { OpenBadge } from "@/components/OpenBadge";
import { Directions } from "@/components/Directions";
import { Socials } from "@/components/Socials";
import { ShapedPhoto } from "@/components/FormationBlocks";
import { Section, ToFill, btn, btnGhost, isDev } from "@/components/ui";
import { telHref } from "@/lib/tel";

export function Simulator() {
  const s = home.simulator;
  if (!s.text && !s.photos.length && !isDev) return null;
  const [main, ...rest] = s.photos;
  return (<section id="simulateur" className="carbon relative overflow-hidden border-y border-white/10 bg-anthracite">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
      <div>
        <p className="eyebrow">Notre simulateur</p>
        <h2 className="title-lg mt-4">{s.title}</h2>
        {s.text ? <p className="mt-6 text-lg leading-relaxed text-white/75">{s.text}</p> : <div className="mt-6"><ToFill label="texte de présentation du simulateur" /></div>}
        <Link href={s.text || isDev ? "/simulateur" : "/contact"} className={`mt-8 ${btnGhost}`}>Découvrir le simulateur</Link>
      </div>
      <div>
        {main ? <ShapedPhoto img={main} round="left" className="h-80 md:h-[460px]" /> : <ToFill label="photos du simulateur (home.simulator.photos)" />}
        {rest.length > 0 && <div className="mt-4 grid grid-cols-3 gap-3">{rest.slice(0, 3).map(p => (
          <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={p.src} alt={p.alt} fill sizes="200px" className="object-cover" /></div>))}</div>}
      </div>
    </div></section>);
}

export function Gallery() {
  if (!home.gallery.length && !isDev) return null;
  return (<Section id="galerie" eyebrow="En images" title="La vie de l'auto-école">
    {home.gallery.length
      ? <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">{home.gallery.map((p, i) => (
          <div key={p.src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" style={{ objectPosition: p.position }} /></div>))}</div>
      : <ToFill label="photos de la galerie, dont le formateur (home.gallery)" />}
  </Section>);
}

export function GeneralJourney() {
  return (<Section id="parcours" eyebrow="Le parcours" title={`${home.journey.length} étapes jusqu'au permis`} center
    intro="Les étapes varient selon la formation : le détail est sur chaque fiche.">
    <StartLights steps={home.journey} />
  </Section>);
}

export function ContactInfo() {
  const row = "flex gap-4", ico = "mt-0.5 h-5 w-5 shrink-0 text-gold";
  return (<div><OpenBadge className="mb-6" /><ul className="space-y-5 text-white/80">
    <li className={row}><MapPin aria-hidden className={ico} /><span>{site.address}</span></li>
    <li className={row}><Phone aria-hidden className={ico} /><span>
      <a className="hover:text-gold" href={telHref(site.phones.fixe)}>{site.phones.fixe}</a> · <a className="hover:text-gold" href={telHref(site.phones.mobile)}>{site.phones.mobile}</a></span></li>
    {whatsappHref() && <li className={row}><MessageCircle aria-hidden className={ico} /><a className="hover:text-gold" href={whatsappHref()!} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a></li>}
    <li className={row}><Mail aria-hidden className={ico} /><a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a></li>
    <li className={row}><Clock aria-hidden className={ico} /><ul className="space-y-1">{site.hours.map(h => <li key={h}>{h}</li>)}</ul></li>
  </ul><Directions className="mt-8" /><Socials labels className="mt-4" /></div>);
}

export function HomeContact() {
  return (<Section id="contact" eyebrow="Contact" title={`Passe nous voir à ${site.addr.locality}`}>
    <div className="grid gap-10 md:grid-cols-2">
      <div><ContactInfo /><div className="mt-10 flex flex-wrap gap-3"><Link href="/inscription" className={btn}>S'inscrire</Link><Link href="/contact" className={btnGhost}>Nous écrire</Link></div></div>
      <MapEmbed />
    </div></Section>);
}

/** Bandeau final d'appel à l'action, avec liseré damier. */
export function FinalCta() {
  return (<section className="mx-auto max-w-6xl px-4 pb-24">
    <div className="relative overflow-hidden rounded-3xl bg-gold p-10 text-black md:p-16">
      <div aria-hidden className="checker-dark absolute inset-x-0 top-0" />
      <p className="font-display text-[11px] uppercase tracking-[0.28em]">Prêt ?</p>
      <h2 className="mt-4 max-w-2xl font-body text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">Ta route. Ton permis. Ton départ.</h2>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/inscription" className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-3.5 font-semibold text-white transition hover:-translate-y-0.5">Je m'inscris <ArrowRight aria-hidden className="h-4 w-4" /></Link>
        <a href={telHref(site.phones.fixe)} className="inline-flex items-center gap-2 rounded-full border border-black/30 px-8 py-3.5 font-semibold transition hover:bg-black/10"><Phone aria-hidden className="h-4 w-4" />{site.phones.fixe}</a>
      </div>
    </div></section>);
}
