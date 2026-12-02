"use client";
import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { formations, metaLine } from "@/config/site";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const list = formations.filter(f => f.published);

/** Recherche parmi les formations de l'auto-école (combobox accessible). */
export function SearchBox({ className = "", onGo }: { className?: string; onGo?: () => void }) {
  const [q, setQ] = useState(""); const [open, setOpen] = useState(false); const [i, setI] = useState(0);
  const router = useRouter(); const id = useId();
  const res = useMemo(() => { const n = norm(q.trim()); return n ? list.filter(f => norm(`${f.name} ${f.short} ${f.gearbox}`).includes(n)) : list; }, [q]);
  const go = (slug: string) => { setOpen(false); setQ(""); onGo?.(); router.push(`/formations/${slug}`); };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setI(x => Math.min(x + 1, res.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI(x => Math.max(x - 1, 0)); }
    else if (e.key === "Enter" && open && res[i]) { e.preventDefault(); go(res[i].slug); }
    else if (e.key === "Escape") setOpen(false);
  };
  return (<div className={`relative ${className}`}>
    <label htmlFor={`${id}-q`} className="sr-only">Rechercher une formation</label>
    <input id={`${id}-q`} role="combobox" aria-expanded={open} aria-controls={`${id}-l`} aria-autocomplete="list"
      aria-activedescendant={open && res[i] ? `${id}-${res[i].slug}` : undefined}
      value={q} placeholder="Trouve ta formation" autoComplete="off"
      onChange={e => { setQ(e.target.value); setOpen(true); setI(0); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} onKeyDown={key}
      className="w-full rounded-lg border border-white/20 bg-anthracite py-3 pl-4 pr-11 text-white placeholder:text-white/50 focus:border-gold focus:outline-none" />
    <Search aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" />
    {open && (<ul id={`${id}-l`} role="listbox" className="absolute inset-x-0 top-full z-50 mt-1 max-h-80 overflow-auto rounded-lg border border-white/15 bg-anthracite py-1 shadow-2xl">
      {res.length ? res.map((f, k) => (
        <li key={f.slug} id={`${id}-${f.slug}`} role="option" aria-selected={k === i} onMouseDown={e => { e.preventDefault(); go(f.slug); }} onMouseEnter={() => setI(k)}
          className={`cursor-pointer px-4 py-2 ${k === i ? "bg-gold text-black" : "text-white"}`}>
          <span className="block text-sm font-semibold">{f.name}</span><span className={`text-xs ${k === i ? "text-black/70" : "text-white/50"}`}>{metaLine(f, f.gearbox)}</span></li>))
        : <li className="px-4 py-3 text-sm text-white/60">Aucune formation trouvée.</li>}
    </ul>)}
  </div>);
}
