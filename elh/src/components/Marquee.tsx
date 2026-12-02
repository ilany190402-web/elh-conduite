import Link from "next/link";
import { formations } from "@/config/site";

// Libellés tirés de la config (champ `marquee`) : une seule source à maintenir.
const items = formations.filter(f => f.published && f.marquee).map(f => [f.slug, f.marquee!] as const);

export function Marquee() {
  const row = (hidden: boolean) => items.map(([s, l]) => (<Link key={s + hidden} href={`/formations/${s}`} tabIndex={hidden ? -1 : 0} className="whitespace-nowrap px-6 py-3 font-display text-xs uppercase tracking-wider text-black after:ml-6 after:inline-block after:h-[7px] after:w-[7px] after:rotate-45 after:bg-black">{l}</Link>));
  return (<nav aria-label="Nos prestations" className="mq overflow-hidden bg-gold"><div className="mq-track flex w-max">{row(false)}<span aria-hidden className="contents">{row(true)}</span></div></nav>);
}
