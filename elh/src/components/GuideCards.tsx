import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { guides, type Guide } from "@/config/guides";

/** Cartes des guides pratiques (accueil et page /guides). */
export function GuideCards({ items = guides }: { items?: Guide[] }) {
  return (<div className="grid gap-5 md:grid-cols-3">
    {items.map(g => (<Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-anthracite transition hover:-translate-y-1 hover:border-gold/40">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={g.image.src} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" style={{ objectPosition: g.image.position }} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-anthracite via-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">{g.eyebrow}</p>
        <h3 className="mt-3 text-xl font-bold leading-snug">{g.title}</h3>
        <p className="mt-3 flex-1 text-sm text-white/60">{g.lead}</p>
        <p className="mt-6 flex items-center justify-between text-sm text-white/50">
          <span className="inline-flex items-center gap-1.5"><Clock aria-hidden className="h-4 w-4" />{g.readMin} min de lecture</span>
          <ArrowUpRight aria-hidden className="h-5 w-5 text-gold transition group-hover:translate-x-0.5" /></p>
      </div>
    </Link>))}
  </div>);
}
