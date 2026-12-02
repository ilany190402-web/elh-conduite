"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { FaqGroup } from "@/config/faq";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** FAQ filtrable : recherche dans questions et réponses, regroupées par rubrique. */
export function FaqExplorer({ groups }: { groups: FaqGroup[] }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const n = norm(q.trim());
    return n ? groups.map(g => ({ ...g, items: g.items.filter(i => norm(`${i.q} ${i.a}`).includes(n)) })).filter(g => g.items.length) : groups;
  }, [q, groups]);
  const count = shown.reduce((n, g) => n + g.items.length, 0);

  return (<div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
    <nav aria-label="Rubriques" className="hidden lg:block"><ul className="sticky top-40 space-y-2 text-sm">
      {groups.map(g => <li key={g.id}><a href={`#faq-${g.id}`} className="text-white/60 hover:text-gold">{g.title}</a></li>)}</ul></nav>
    <div>
      <div className="relative">
        <label htmlFor="faq-q" className="sr-only">Rechercher une question</label>
        <input id="faq-q" value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher : âge, heures, code, accompagnateur…"
          className="w-full rounded-2xl border border-white/15 bg-anthracite py-4 pl-5 pr-12 text-white placeholder:text-white/40 focus:border-gold focus:outline-none" />
        <Search aria-hidden className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" />
      </div>
      <p className="mt-3 text-sm text-white/50" aria-live="polite">{count} question{count > 1 ? "s" : ""}</p>
      {shown.map(g => (<section key={g.id} id={`faq-${g.id}`} className="mt-10 scroll-mt-40">
        <h2 className="title-md">{g.title}</h2>
        <div className="mt-4 divide-y divide-white/10 border-y border-white/10">{g.items.map(i => (
          <details key={i.q} className="group py-3" open={!!q.trim()}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center py-2 justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {i.q}<ChevronDown aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" /></summary>
            <p className="mt-3 leading-relaxed text-white/70">{i.a}</p>
            {i.href && <Link href={i.href} className="mt-3 inline-block text-sm text-gold hover:underline">Voir la fiche →</Link>}
          </details>))}</div>
      </section>))}
      {!count && <p className="mt-10 text-white/60">Pas de réponse à « {q} ». <Link href="/contact" className="text-gold underline">Pose-nous ta question</Link>.</p>}
    </div>
  </div>);
}
