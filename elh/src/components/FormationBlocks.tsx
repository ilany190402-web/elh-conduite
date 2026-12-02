import Image from "next/image";
import Link from "next/link";
import type { Img, Step } from "@/config/site";
import type { ContentSection } from "@/config/contenus";

/** Photo découpée avec un grand arrondi + cercle doré décoratif (esprit « page formation »). */
export function ShapedPhoto({ img, round = "left", priority = false, className = "" }: { img: Img; round?: "left" | "right"; priority?: boolean; className?: string }) {
  const shape = round === "left" ? "rounded-l-[50%_55%]" : "rounded-r-[50%_55%]";
  const ring = round === "left" ? "-left-6 -top-6" : "-right-6 -top-6";
  return (<div className={`relative ${className}`}>
    <span aria-hidden className={`absolute ${ring} h-40 w-40 rounded-full border-2 border-gold/70 md:h-56 md:w-56`} />
    <div className={`relative h-full min-h-[240px] overflow-hidden ${shape}`}>
      <Image src={img.src} alt={img.alt} fill priority={priority} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: img.position }} />
    </div></div>);
}

/** Étapes numérotées en cartes (pastille dorée qui déborde en haut de la carte). */
export function StepCards({ steps }: { steps: Step[] }) {
  // Colonnes équilibrées sur grand écran : 6 étapes → 3 + 3, 7 → 4 + 3, 5 → une ligne.
  const n = steps.length, cols = n <= 5 ? n : n === 6 ? 3 : 4;
  return (<ol style={{ ["--c" as string]: cols }} className="grid gap-x-5 gap-y-12 pt-8 sm:grid-cols-2 lg:grid-cols-[repeat(var(--c),minmax(0,1fr))]">
    {steps.map((s, i) => (<li key={s.t} className="group relative rounded-3xl border border-white/10 bg-anthracite px-5 pb-7 pt-12 text-center transition hover:border-gold/50">
      <span className="absolute left-1/2 top-0 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-carbon font-display text-lg text-gold shadow-[0_0_0_6px_#0a0a0a] transition group-hover:bg-gold group-hover:text-black">{i + 1}</span>
      <h3 className="text-lg font-bold leading-snug">{s.t}</h3>
      {s.d && <p className="mt-3 text-sm text-white/70">{s.d}</p>}
    </li>))}
  </ol>);
}

/** Section de contenu : texte + (photo | tableau comparatif), en alternance gauche/droite. */
export function ContentBlock({ s, flip }: { s: ContentSection; flip: boolean }) {
  const text = (<div>
    <h2 className="title-md md:text-4xl">{s.title}</h2>
    {s.paragraphs?.map(p => <p key={p} className="mt-5 leading-relaxed text-white/80">{p}</p>)}
    {s.bullets && <ul className="mt-5 space-y-3">{s.bullets.map(b => (
      <li key={b} className="flex gap-3 text-white/85"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />{b}</li>))}</ul>}
    {s.link && <Link href={s.link.href} className="mt-6 inline-block text-gold underline underline-offset-4">{s.link.label}</Link>}
  </div>);

  const inner = s.compare ? (<div className="mx-auto max-w-5xl">{text}
    {/* Mobile : une carte par colonne, rien à faire défiler sur le côté */}
    <div className="mt-10 grid gap-5 md:hidden">{s.compare.cols.map((c, ci) => (
      <div key={c} className="rounded-3xl border border-gold/30 bg-anthracite p-6"><h3 className="text-lg font-bold">{c}</h3>
        <dl className="mt-2 divide-y divide-white/10">{s.compare!.rows.map(r => (<div key={r.label} className="py-4">
          <dt className="eyebrow">{r.label}</dt>
          <dd className="mt-2"><ul className="space-y-2">{r.cells[ci].map(x => <li key={x} className="text-white/80">{x}</li>)}</ul></dd></div>))}</dl></div>))}</div>
    <div className="mt-10 hidden md:block"><table className="w-full border-collapse text-left">
      <thead><tr><td className="w-40" />{s.compare.cols.map(c => <th key={c} scope="col" className="pb-4 text-lg font-bold">{c}</th>)}</tr></thead>
      <tbody>{s.compare.rows.map(r => (<tr key={r.label} className="border-t border-white/10 align-top">
        <th scope="row" className="py-5 pr-4 font-display text-xs uppercase text-gold/90">{r.label}</th>
        {r.cells.map((c, i) => <td key={i} className="py-5 pr-6"><ul className="space-y-2">{c.map(x => <li key={x} className="text-white/80">{x}</li>)}</ul></td>)}
      </tr>))}</tbody></table></div></div>)
    : s.image ? (<div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <ShapedPhoto img={s.image} round={flip ? "left" : "right"} className={`h-72 md:h-[420px] ${flip ? "md:order-2" : ""}`} />
        {text}</div>)
    : <div className="mx-auto max-w-3xl">{text}</div>;

  return (<section className={`${s.dark ? "carbon border-y border-gold/20 bg-anthracite" : ""} overflow-hidden`}>
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">{inner}</div></section>);
}
