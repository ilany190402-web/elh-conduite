import type { ReactNode } from "react";

/** Vrai hors production : les emplacements « À compléter » ne s'affichent qu'en dev. */
export const isDev = process.env.NODE_ENV !== "production";

export function ToFill({ label }: { label: string }) {
  if (!isDev) return null;
  return <div className="rounded-xl border-2 border-dashed border-gold/40 p-6 text-center text-sm text-gold/80">À compléter : {label}</div>;
}

export function Section({ id, eyebrow, title, intro, children, className = "", center = false }: { id?: string; eyebrow?: string; title: string; intro?: string; children: ReactNode; className?: string; center?: boolean }) {
  return (<section id={id} className={`mx-auto max-w-6xl scroll-mt-40 px-4 py-20 md:py-28 ${className}`}>
    <div className={`mb-12 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="title-lg">{title}</h2>
      {intro && <p className="mt-5 text-lg text-white/70">{intro}</p>}
    </div>{children}</section>);
}

export const btn = "inline-block rounded-full bg-gold px-8 py-3 font-semibold text-black shadow-[0_8px_30px_-8px_rgba(254,194,4,.55)] transition hover:-translate-y-0.5 hover:bg-gold-light disabled:opacity-50";
export const btnGhost = "inline-block rounded-full border border-white/25 px-8 py-3 font-semibold text-white transition hover:border-gold hover:text-gold";
export const input = "w-full rounded-lg border border-white/15 bg-anthracite px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none";
