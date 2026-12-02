import type { Formation } from "@/config/site";
export function TechSheet({ f }: { f: Formation }) {
  const cells = [["Heures", f.hours], ["Âge minimum", f.age], ["Transmission", f.gearbox]].filter(([, v]) => v && v !== "—");
  return (<dl style={{ ["--n" as string]: cells.length }} className="carbon grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gold/30 bg-gold/20 md:grid-cols-[repeat(var(--n),minmax(0,1fr))]">
    {cells.map(([k, v]) => (<div key={k} className="bg-anthracite p-5"><dt className="text-xs text-white/60">{k}</dt><dd className="gold-text font-display text-xl">{v}</dd></div>))}</dl>);
}
