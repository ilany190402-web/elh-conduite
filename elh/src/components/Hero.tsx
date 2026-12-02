"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { categories, formations, home, metaLine, site, type CategoryId } from "@/config/site";
import { asset } from "@/lib/asset";

const byCat = (c: CategoryId) => formations.filter(f => f.published && f.category === c);
const cats = categories.filter(c => byCat(c.id).length);
const select = "w-full appearance-none rounded-lg border border-white/20 bg-carbon py-3.5 pl-4 pr-11 text-white transition focus:border-gold focus:outline-none";

/** Accueil : grande photo arrondie + sélecteur « Je veux … » qui mène à la fiche choisie. */
export function Hero() {
  const router = useRouter();
  const [cat, setCat] = useState<CategoryId>(cats.find(c => c.id === "voiture")?.id ?? cats[0].id);
  const [slug, setSlug] = useState(""); // vide = « Choisis ta formation »
  const [hint, setHint] = useState(false);
  const c = cats.find(x => x.id === cat)!;
  const f = formations.find(x => x.slug === slug);
  const second = useRef<HTMLSelectElement>(null);
  // Au clavier, les flèches changent la valeur d'une liste fermée : on n'ouvre alors la fiche qu'avec Entrée ou Valider.
  const kb = useRef(false);
  const go = (s: string) => router.push(`/formations/${s}`);

  const changeCat = (id: CategoryId) => {
    setCat(id); setSlug("");
    const list = byCat(id);
    if (list.length === 1 && !kb.current) return go(list[0].slug); // une seule formation : on y va directement
    setHint(true); second.current?.focus();
  };
  const changeSlug = (s: string) => { setSlug(s); setHint(false); if (s && !kb.current) go(s); };
  const submit = () => { if (slug) go(slug); else { setHint(true); second.current?.focus(); } };
  const keys = (e: React.KeyboardEvent) => { kb.current = true; if (e.key === "Enter") { e.preventDefault(); submit(); } };
  const pointer = () => { kb.current = false; };

  return (<section className="carbon relative overflow-hidden bg-carbon">
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,#E0950522,transparent_55%)]" />
    {/* Photo : en haut sur mobile, à droite avec bord arrondi sur grand écran */}
    <div className="relative h-60 overflow-hidden rounded-bl-[70%_30%] sm:h-80 lg:absolute lg:inset-y-12 lg:right-0 lg:h-auto lg:w-[50%] lg:rounded-l-[42%_50%]">
      <Image src={home.heroImage.src} alt={home.heroImage.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: home.heroImage.position }} />
      {/* Vidéo par-dessus la photo si fournie ; masquée si l'utilisateur limite les animations */}
      {home.heroVideo && <video src={asset(home.heroVideo)} poster={home.heroImage.src} autoPlay muted loop playsInline aria-hidden
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" style={{ objectPosition: home.heroImage.position }} />}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-carbon/50" />
    </div>

    <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 lg:flex lg:min-h-[660px] lg:flex-col lg:justify-center lg:py-20">
      <p className="eyebrow">Auto-école · {site.city}</p>
      <h1 className="mt-4 max-w-3xl font-display text-[28px] uppercase leading-[1.15] tracking-wide sm:text-4xl lg:text-[52px]">Ta route. Ton permis. Ton départ.</h1>
      <p className="mt-6 text-3xl font-light sm:text-4xl lg:text-5xl">Apprends</p>
      <div className="relative mt-2 h-[2.6em] overflow-hidden text-3xl sm:h-[1.4em] sm:text-4xl lg:text-5xl" aria-live="polite">
        <AnimatePresence mode="wait"><motion.p key={c.id} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.35 }}
          className="gold-text font-semibold">{c.highlight}</motion.p></AnimatePresence>
      </div>

      {/* Carte « Je veux » */}
      <form onSubmit={e => { e.preventDefault(); submit(); }}
        className="mt-10 rounded-2xl border border-white/10 bg-anthracite/95 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,.8)] backdrop-blur sm:p-7 lg:max-w-[72%]">
        <div className="grid items-center gap-3 md:grid-cols-[auto_minmax(0,.85fr)_minmax(0,1.15fr)_auto] md:gap-4">
          <label htmlFor="je-veux" className="font-display text-sm uppercase text-white">Je veux</label>
          <div className="relative"><select id="je-veux" value={cat} onChange={e => changeCat(e.target.value as CategoryId)} onKeyDown={keys} onPointerDown={pointer} className={select}>
            {cats.map(x => <option key={x.id} value={x.id}>{x.intent}</option>)}</select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" /></div>
          <div className="relative"><label htmlFor="formation-choisie" className="sr-only">Formation</label>
            <select id="formation-choisie" ref={second} value={slug} onChange={e => changeSlug(e.target.value)} onKeyDown={keys} onPointerDown={pointer}
              aria-describedby="choix-aide" className={`${select} ${hint ? "border-gold ring-2 ring-gold/40" : ""}`}>
              <option value="" disabled>Choisis ta formation</option>
              {byCat(cat).map(x => <option key={x.slug} value={x.slug}>{x.pick}</option>)}</select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" /></div>
          <button type="submit" className="rounded-full bg-gold px-8 py-3.5 font-display text-sm uppercase tracking-wider text-black transition hover:bg-gold-light">Valider</button>
        </div>
        <p id="choix-aide" className={`mt-3 text-sm ${hint && !f ? "text-gold" : "text-white/50"}`} aria-live="polite">
          {f ? `${f.name} · ${metaLine(f)}` : `Choisis ta formation : ${byCat(cat).length} possibilité${byCat(cat).length > 1 ? "s" : ""}, tu arrives directement sur sa fiche.`}</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 text-[15px] text-white/80"><span>Accès rapides :</span>
          {home.quickLinks.map(([h, l]) => <Link key={h} href={h} className="inline-flex min-h-11 items-center whitespace-nowrap text-white/85 underline decoration-gold/60 underline-offset-4 hover:text-gold">{l}</Link>)}</p>
      </form>
    </div>
  </section>);
}
