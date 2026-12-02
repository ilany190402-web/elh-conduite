"use client";
import Link from "next/link";
import { useState } from "react";
import type { Formation } from "@/config/site";

const MAX = 3;

export function Comparator({ list }: { list: Formation[] }) {
  const [sel, setSel] = useState<string[]>(list.slice(0, 2).map(f => f.slug));
  const toggle = (s: string) => setSel(v => v.includes(s) ? v.filter(x => x !== s) : v.length < MAX ? [...v, s] : v);
  const chosen = sel.map(s => list.find(f => f.slug === s)!).filter(Boolean);
  const rows: [string, (f: Formation) => string][] = [
    ["Âge minimum", f => f.age], ["Heures", f => f.hours], ["Transmission", f => f.gearbox],
    ["Étapes", f => String(f.steps.length)],
  ];
  return (<div>
    <fieldset><legend className="mb-4 text-white/70">Choisis jusqu'à {MAX} formations :</legend>
      <div className="flex flex-wrap gap-2">{list.map(f => { const on = sel.includes(f.slug); const off = !on && sel.length >= MAX; return (
        <label key={f.slug} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold ${on ? "border-gold bg-gold text-black" : "border-white/20 text-white/80"} ${off ? "cursor-not-allowed opacity-40" : ""}`}>
          <input type="checkbox" className="sr-only" checked={on} disabled={off} onChange={() => toggle(f.slug)} />{f.name}</label>); })}</div>
    </fieldset>
    {chosen.length === 0 ? <p className="mt-10 text-white/60">Sélectionne au moins une formation.</p> :
    <><div className="mt-10 grid gap-5 md:hidden">{chosen.map(f => (
      <div key={f.slug} className="rounded-3xl border border-gold/30 bg-anthracite p-6"><h3 className="text-lg font-bold">{f.name}</h3>
        <dl className="mt-3 divide-y divide-white/10">{rows.map(([k, get]) => (<div key={k} className="flex justify-between gap-4 py-3">
          <dt className="text-sm text-white/60">{k}</dt><dd className="text-right font-semibold">{get(f)}</dd></div>))}</dl>
        <div className="mt-4 flex gap-3"><Link href={`/formations/${f.slug}`} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-white/25 text-sm font-semibold">Voir la fiche</Link>
          <Link href={`/inscription?formation=${f.slug}`} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-gold text-sm font-semibold text-black">S'inscrire</Link></div></div>))}</div>
    <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-gold/30 md:block">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead><tr className="bg-anthracite"><th scope="col" className="p-4 text-xs font-normal text-white/50"><span className="sr-only">Critère</span></th>
          {chosen.map(f => <th key={f.slug} scope="col" className="p-4 text-base font-bold">{f.name}</th>)}</tr></thead>
        <tbody>{rows.map(([k, get]) => (<tr key={k} className="border-t border-white/10">
          <th scope="row" className="p-4 text-sm font-normal text-white/60">{k}</th>
          {chosen.map(f => <td key={f.slug} className="p-4 font-semibold">{get(f)}</td>)}</tr>))}
          <tr className="border-t border-white/10"><td />{chosen.map(f => (<td key={f.slug} className="p-4"><div className="flex flex-col gap-2 text-sm">
            <Link href={`/formations/${f.slug}`} className="text-gold hover:underline">Voir la fiche</Link>
            <Link href={`/inscription?formation=${f.slug}`} className="text-gold hover:underline">S'inscrire</Link></div></td>))}</tr>
        </tbody></table></div></>}
    <p className="mt-6 text-sm text-white/60">Les durées sont des minimums réglementaires, pas des forfaits : le nombre réel d'heures dépend de l'évaluation initiale et de ta progression.</p>
  </div>);
}
