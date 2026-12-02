import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, formations, metaLine } from "@/config/site";

/** Les 4 rubriques de l'auto-école, chacune avec ses formations (remplace la grille de 10 cartes). */
export function CategoryBlocks() {
  const cats = categories.map(c => ({ ...c, items: formations.filter(f => f.published && f.category === c.id) })).filter(c => c.items.length)
    .sort((a, b) => b.items.length - a.items.length); // la plus fournie en premier, sur toute la hauteur à gauche
  const span = cats.length >= 3 ? "md:row-span-3" : "";
  return (<div className="grid gap-5 md:grid-cols-2">
    {cats.map((c, i) => (<article key={c.id} className={`group relative ${i === 0 ? span : ""} overflow-hidden rounded-3xl border border-white/10 bg-anthracite p-7 transition hover:border-gold/40 md:p-9`}>
      <span aria-hidden className="num pointer-events-none absolute -right-2 -top-6 text-[120px] leading-none text-white/[.04] transition group-hover:text-gold/10">{String(i + 1).padStart(2, "0")}</span>
      <p className="eyebrow">{String(i + 1).padStart(2, "0")} · {c.items.length} formation{c.items.length > 1 ? "s" : ""}</p>
      <h3 className="title-md mt-3">{c.nav}</h3>
      <p className="mt-2 max-w-sm text-white/60">{c.blurb}</p>
      <ul className="mt-7 divide-y divide-white/10 border-t border-white/10">
        {c.items.map(f => (<li key={f.slug}><Link href={`/formations/${f.slug}`} className="flex items-center justify-between gap-4 py-4 transition hover:pl-2">
          <span><span className="block font-semibold">{f.name}</span><span className="text-sm text-white/50">{metaLine(f)}</span></span>
          <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-gold transition group-hover:translate-x-0.5" /></Link></li>))}
      </ul>
    </article>))}
  </div>);
}
