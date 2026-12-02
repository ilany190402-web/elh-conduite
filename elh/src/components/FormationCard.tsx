import Link from "next/link";
import type { Formation } from "@/config/site";
export function FormationCard({ f }: { f: Formation }) {
  return (<Link href={`/formations/${f.slug}`} className="group block rounded-2xl border border-white/10 bg-anthracite p-6 transition hover:-translate-y-1 hover:border-gold">
    <h3 className="font-display text-base  uppercase">{f.name}</h3><p className="mt-1 text-white/70">{f.short}</p>
    <p className="gold-text mt-4 font-display text-xl ">{f.hours}</p><p className="text-sm text-white/60">Dès {f.age} · {f.gearbox}</p></Link>);
}
