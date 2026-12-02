import type { ReactNode } from "react";

/** Affiche la valeur, ou un repère « À compléter » bien visible tant qu'elle est vide. */
export function V({ v, label }: { v: string; label: string }) {
  return v ? <>{v}</> : <mark className="rounded bg-gold/20 px-1 text-gold">[À compléter : {label}]</mark>;
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (<main className="mx-auto max-w-3xl px-4 py-16"><h1 className="title-lg mb-12">{title}</h1>
    <div className="space-y-8 text-white/80 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_a]:text-gold [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5">{children}</div></main>);
}
