import Link from "next/link";
import { formations, site } from "@/config/site";
import { mapsDirectionsUrl } from "@/components/Directions";
import { Socials } from "@/components/Socials";
import { telHref } from "@/lib/tel";

export function Footer() {
  return (<footer className="carbon bg-anthracite"><div aria-hidden className="checker" /><div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 text-sm text-white/70 md:grid-cols-3">
    <div><p className="title-md">{site.name}</p><p className="mt-3">{site.address}</p>
      <p className="mt-2"><a href={telHref(site.phones.fixe)} className="inline-block py-2.5 hover:text-gold md:py-0.5">{site.phones.fixe}</a> · <a href={telHref(site.phones.mobile)} className="inline-block py-2.5 hover:text-gold md:py-0.5">{site.phones.mobile}</a><br />
        <a href={`mailto:${site.email}`} className="inline-block py-2.5 hover:text-gold md:py-0.5">{site.email}</a></p>
      {site.agrement && <p className="mt-2">Agrément n° {site.agrement}</p>}
      <Socials className="mt-5" /></div>
    <div><p className="eyebrow">Formations</p><ul className="mt-3 md:space-y-1">{formations.filter(f => f.published).map(f => <li key={f.slug}><Link href={`/formations/${f.slug}`} className="inline-block py-2.5 hover:text-gold md:py-0.5">{f.name}</Link></li>)}</ul></div>
    <div><p className="eyebrow">Horaires</p><ul className="mt-3 md:space-y-1">{site.hours.map(h => <li key={h}>{h}</li>)}</ul>
      <ul className="mt-6 md:space-y-1"><li><Link href="/inscription" className="inline-block py-2.5 hover:text-gold md:py-0.5">Inscription</Link></li><li><Link href="/guides" className="inline-block py-2.5 hover:text-gold md:py-0.5">Guides pratiques</Link></li><li><Link href="/faq" className="inline-block py-2.5 hover:text-gold md:py-0.5">Questions fréquentes</Link></li><li><Link href="/comparateur" className="inline-block py-2.5 hover:text-gold md:py-0.5">Comparateur</Link></li><li><Link href="/contact" className="inline-block py-2.5 hover:text-gold md:py-0.5">Contact</Link></li><li><a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 hover:text-gold md:py-0.5">Itinéraire</a></li>
        <li><Link href="/mentions-legales" className="inline-block py-2.5 hover:text-gold md:py-0.5">Mentions légales</Link></li><li><Link href="/confidentialite" className="inline-block py-2.5 hover:text-gold md:py-0.5">Confidentialité</Link></li></ul></div>
  </div><p className="border-t border-white/10 py-4 text-center text-xs text-white/40">© {new Date().getFullYear()} {site.name}</p></footer>);
}
