import type { Metadata } from "next";
import { Comparator } from "@/components/Comparator";
import { formations, site } from "@/config/site";

export const metadata: Metadata = { title: `Comparer les formations | ${site.name}`,
  description: `Compare âge minimum, heures et transmission des formations de ${site.name} à ${site.city}.`, alternates: { canonical: "/comparateur" } };

export default function Page() {
  return (<main className="mx-auto max-w-6xl px-4 py-16">
    <p className="eyebrow">Comparateur</p><h1 className="title-lg mb-12 mt-4">Comparateur de formations</h1>
    <Comparator list={formations.filter(f => f.published)} /></main>);
}
