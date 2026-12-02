"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { questions, recommend, type Answers } from "@/lib/orientation";
import { metaLine } from "@/config/site";
import { btn, btnGhost } from "@/components/ui";

/** Tranche d'âge à partir d'un âge saisi (carte « Renseigne ton âge » des fiches). */
const bucket = (n?: number): Answers["age"] => n === undefined || isNaN(n) ? undefined : n < 14 ? "u14" : n === 14 ? "14" : n <= 16 ? "15-16" : n === 17 ? "17" : "18+";

export function Orientation({ initialAge }: { initialAge?: number }) {
  const start = bucket(initialAge);
  const [a, setA] = useState<Answers>(start ? { age: start } : {});
  const [order, setOrder] = useState<(keyof Answers)[]>(start ? ["age"] : []);
  const qs = questions(a);
  const current = qs.find(q => !a[q.key]);
  const headRef = useRef<HTMLHeadingElement>(null);
  // Focus sur le titre une fois l'animation finie (lecteurs d'écran), sauf au premier affichage.
  const focusHead = () => { if (order.length) headRef.current?.focus(); };

  const answer = (k: keyof Answers, v: string) => { setA(p => ({ ...p, [k]: v })); setOrder(o => [...o, k]); };
  const back = () => { const last = order[order.length - 1]; if (!last) return;
    setA(p => { const n = { ...p }; delete n[last]; return n; }); setOrder(o => o.slice(0, -1)); };
  const reset = () => { setA({}); setOrder([]); };
  const res = current ? null : recommend(a);

  return (<div className="mx-auto max-w-2xl">
    <div className="mb-6 h-1 overflow-hidden rounded bg-white/10" aria-hidden><div className="h-full bg-gold transition-all" style={{ width: `${current ? (order.length / qs.length) * 100 : 100}%` }} /></div>
    <AnimatePresence mode="wait">
      {current ? (
        <motion.fieldset key={current.key} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onAnimationComplete={focusHead}>
          <legend className="sr-only">{current.label}</legend>
          <h2 ref={headRef} tabIndex={-1} className="title-md mb-8 outline-none">{current.label}</h2>
          <div className="grid gap-3">{current.options.map(([v, l]) => (
            <button key={v} type="button" onClick={() => answer(current.key, v)} className="rounded-2xl border border-white/15 bg-anthracite px-6 py-5 text-left text-lg font-semibold transition hover:border-gold hover:bg-gold/[.06]">{l}</button>))}</div>
          {order.length > 0 && <button type="button" onClick={back} className="mt-6 text-gold">← Question précédente</button>}
        </motion.fieldset>
      ) : (
        <motion.div key="res" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onAnimationComplete={focusHead}>
          <h2 ref={headRef} tabIndex={-1} className="title-md mb-8 outline-none">{res!.items.length ? "Nos suggestions" : "Résultat"}</h2>
          <div className="grid gap-3">{res!.items.map(f => (
            <div key={f.slug} className="rounded-2xl border border-gold/30 bg-anthracite p-5">
              <h3 className="text-lg font-bold">{f.name}</h3><p className="mt-1 text-white/70">{f.short}</p>
              <p className="mt-2 text-sm text-white/60">{metaLine(f, f.gearbox)}</p>
              <div className="mt-3 flex gap-4 text-sm"><Link href={`/formations/${f.slug}`} className="text-gold hover:underline">Voir la fiche</Link><Link href={`/inscription?formation=${f.slug}`} className="text-gold hover:underline">S'inscrire</Link></div>
            </div>))}</div>
          {res!.notes.map(n => <p key={n} className="mt-4 text-white/70">{n}</p>)}
          <p className="mt-6 text-sm text-white/50">Suggestion indicative : on confirme la formation adaptée lors de l'évaluation.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className={btn}>Poser une question</Link><button type="button" onClick={reset} className={btnGhost}>Recommencer</button></div>
        </motion.div>)}
    </AnimatePresence>
  </div>);
}
