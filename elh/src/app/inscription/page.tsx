import type { Metadata } from "next";
import { Suspense } from "react";
import { InscriptionForm } from "@/components/InscriptionForm";
import { InscriptionFromUrl } from "@/components/FromUrl";
import { formations, site } from "@/config/site";

export const metadata: Metadata = { title: `Inscription | ${site.name}`,
  description: `Demande d'inscription en ligne à l'auto-école ${site.name}, ${site.city}.`, alternates: { canonical: "/inscription" } };

export default function Page() {
  const list = formations.filter(f => f.published);
  return (<main className="px-4 py-16"><div className="mb-12 text-center"><p className="eyebrow">Inscription</p><h1 className="title-lg mt-4">Je m'inscris</h1></div>
    <Suspense fallback={<InscriptionForm list={list} />}><InscriptionFromUrl list={list} /></Suspense></main>);
}
