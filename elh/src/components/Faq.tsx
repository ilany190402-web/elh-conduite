import { ChevronDown } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (<div className="mx-auto max-w-3xl divide-y divide-white/10 border-y border-white/10">{items.map(i => (
    <details key={i.q} className="group py-3"><summary className="flex min-h-11 cursor-pointer list-none items-center py-2 justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
      {i.q}<ChevronDown aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" /></summary>
      <p className="mt-3 leading-relaxed text-white/70">{i.a}</p></details>))}</div>);
}
