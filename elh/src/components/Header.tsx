"use client";
import Link from "next/link"; import Image from "next/image"; import { usePathname } from "next/navigation"; import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Navigation, Phone, X } from "lucide-react";
import { mapsDirectionsUrl } from "@/components/Directions";
import { categories, formations, home, metaLine, site, type CategoryId } from "@/config/site";
import { isDev } from "@/components/ui";
import { SearchBox } from "@/components/SearchBox";
import { OpenBadge } from "@/components/OpenBadge";
import { Socials } from "@/components/Socials";
import { telHref } from "@/lib/tel";
import { asset } from "@/lib/asset";

// Le lien Simulateur n'apparaît qu'une fois la page remplie (toujours visible en dev).
const pages = [...(home.simulator.text || isDev ? [["/simulateur", "Simulateur"]] : []), ["/orientation", "Quelle formation ?"], ["/comparateur", "Comparateur"], ["/guides", "Guides"], ["/contact", "Contact"]] as [string, string][];
const byCat = (c: CategoryId) => formations.filter(f => f.published && f.category === c);
const pill = "inline-flex items-center gap-2 rounded-full min-h-11 px-5 py-2.5 font-display text-xs uppercase tracking-wider transition";

export function Header() {
  const [menu, setMenu] = useState(false); const [drop, setDrop] = useState<CategoryId | null>(null);
  const path = usePathname(); const navRef = useRef<HTMLElement>(null);
  useEffect(() => { setMenu(false); setDrop(null); }, [path]);
  useEffect(() => {
    const out = (e: MouseEvent) => { if (!navRef.current?.contains(e.target as Node)) setDrop(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrop(null); setMenu(false); } };
    document.addEventListener("mousedown", out); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  return (<header className="sticky top-0 z-50 border-b border-white/10 bg-carbon">
    {/* Ligne 1 : logo, recherche, actions */}
    <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
      <Link href="/" aria-label={`${site.name} : retour à l'accueil`} onClick={() => { if (path === "/") window.scrollTo({ top: 0, behavior: "smooth" }); }} className="shrink-0 transition hover:opacity-80">
        <Image src={asset("/logo-512.png")} alt="" width={60} height={60} priority /></Link>
      <SearchBox className="mx-auto hidden w-full max-w-xl lg:block" />
      <div className="ml-auto flex items-center gap-2 lg:ml-0">
        <OpenBadge className="hidden xl:inline-flex" />
        <a href={telHref(site.phones.fixe)} className={`${pill} hidden border border-white/30 text-white hover:border-gold hover:text-gold md:inline-flex`}><Phone className="h-4 w-4" aria-hidden />{site.phones.fixe}</a>
        <Link href="/inscription" className={`${pill} hidden bg-gold text-black hover:bg-gold-light sm:inline-flex`}>S'inscrire</Link>
        <button type="button" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="menu-complet" className={`${pill} border border-white/25 text-white hover:border-gold hover:text-gold`}><Menu className="h-4 w-4" aria-hidden />Menu</button>
      </div>
    </div>

    {/* Ligne 2 : prestations avec sous-menus (ordinateur) */}
    <nav ref={navRef} aria-label="Nos prestations" className="hidden border-t border-white/10 lg:block">
      <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
        {categories.map(c => { const items = byCat(c.id); if (!items.length) return null; const open = drop === c.id; return (
          <li key={c.id} className="relative" onMouseEnter={() => setDrop(c.id)} onMouseLeave={() => setDrop(null)}>
            <button type="button" aria-expanded={open} aria-controls={`sous-${c.id}`} onClick={() => setDrop(open ? null : c.id)}
              className={`flex items-center gap-1 px-3 py-4 text-[14px] transition hover:text-gold xl:px-4 xl:text-[15px] ${open ? "text-gold" : "text-white"}`}>
              {c.nav}<ChevronDown aria-hidden className={`h-4 w-4 text-gold transition ${open ? "rotate-180" : ""}`} /></button>
            {open && <ul id={`sous-${c.id}`} className="absolute left-0 top-full z-50 min-w-72 overflow-hidden rounded-b-xl border border-white/10 bg-anthracite py-2 shadow-2xl before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-gold">
              {items.map(f => <li key={f.slug}><Link href={`/formations/${f.slug}`} className="block border-l-2 border-transparent px-5 py-2.5 transition hover:border-gold hover:bg-white/5">
                <span className="block">{f.name}</span><span className="text-xs text-white/50">{metaLine(f)}</span></Link></li>)}
            </ul>}
          </li>); })}
        <li aria-hidden className="mx-2 h-5 w-px bg-white/15" />
        {pages.map(([h, l]) => <li key={h} className={["/comparateur", "/faq"].includes(h) ? "hidden xl:block" : ""}><Link href={h} aria-current={path === h ? "page" : undefined} className="block whitespace-nowrap px-3 py-4 text-[14px] text-white/80 hover:text-gold xl:px-4 xl:text-[15px]">{l}</Link></li>)}
        <li><a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 whitespace-nowrap px-3 py-4 text-[14px] text-white/80 hover:text-gold xl:px-4 xl:text-[15px]"><Navigation aria-hidden className="h-3.5 w-3.5 text-gold" />Itinéraire</a></li>
      </ul>
    </nav>

    {/* Menu complet (tous écrans) */}
    {menu && (<div id="menu-complet" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[70] overflow-y-auto bg-carbon">
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between"><Link href="/" onClick={() => setMenu(false)} aria-label="Retour à l'accueil"><Image src={asset("/logo-512.png")} alt="" width={52} height={52} /></Link>
          <button type="button" autoFocus onClick={() => setMenu(false)} className={`${pill} border border-white/25 text-white`}><X className="h-4 w-4" aria-hidden />Fermer</button></div>
        <OpenBadge className="mt-6" />
        <SearchBox className="mt-4 lg:hidden" onGo={() => setMenu(false)} />
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(c => { const items = byCat(c.id); if (!items.length) return null; return (<div key={c.id}>
            <p className="eyebrow mb-4">{c.nav}</p>
            <ul className="space-y-2">{items.map(f => <li key={f.slug}><Link href={`/formations/${f.slug}`} onClick={() => setMenu(false)} className="text-lg font-semibold hover:text-gold">{f.name}</Link></li>)}</ul></div>); })}
        </div>
        <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-8">
          {pages.map(([h, l]) => <Link key={h} href={h} onClick={() => setMenu(false)} className={`${pill} border border-white/30 hover:border-gold hover:text-gold`}>{l}</Link>)}
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className={`${pill} border border-white/30 hover:border-gold hover:text-gold`}><Navigation className="h-4 w-4" aria-hidden />Itinéraire</a>
          <Link href="/inscription" onClick={() => setMenu(false)} className={`${pill} bg-gold text-black`}>S'inscrire</Link>
          <a href={telHref(site.phones.fixe)} className={`${pill} border border-gold text-gold`}><Phone className="h-4 w-4" aria-hidden />{site.phones.fixe}</a>
        </div>
        <Socials labels className="mt-6" />
      </div></div>)}
  </header>);
}
