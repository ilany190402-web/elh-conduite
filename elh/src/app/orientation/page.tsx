import type { Metadata } from "next";
import { Suspense } from "react";
import { Orientation } from "@/components/Orientation";
import { OrientationFromUrl } from "@/components/FromUrl";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Quelle formation choisir ? | ${site.name}`,
  description: `Quelques questions pour trouver la formation adaptée à ton âge et à ta situation, à ${site.city}.`, alternates: { canonical: "/orientation" } };

export default function Page() {
  return (<main className="px-4 py-16"><div className="mb-12 text-center"><p className="eyebrow">Orientation</p><h1 className="title-lg mt-4">Trouve ta formation</h1></div>
    <Suspense fallback={<Orientation />}><OrientationFromUrl /></Suspense></main>);
}
