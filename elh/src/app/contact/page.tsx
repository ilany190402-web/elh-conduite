import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { ContactInfo } from "@/components/HomeSections";
import { ContactForm } from "@/components/ContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { btn } from "@/components/ui";

export const metadata: Metadata = { title: `Contact | ${site.name}, auto-école à ${site.city}`,
  description: `Adresse, téléphone, horaires et formulaire de contact de ${site.name}, ${site.address}.`, alternates: { canonical: "/contact" } };

export default function Page() {
  return (<main className="mx-auto max-w-6xl px-4 py-16">
    <p className="eyebrow">Contact</p><h1 className="title-lg mb-12 mt-4">Contact</h1>
    <div className="grid gap-12 md:grid-cols-2">
      <div className="space-y-8"><ContactInfo />
        <div className="rounded-2xl border border-gold/30 bg-anthracite p-6"><p className="text-white/80">Tu veux t'inscrire ?</p><Link href="/inscription" className={`mt-4 ${btn}`}>Demande d'inscription</Link></div>
        <MapEmbed /></div>
      <div><h2 className="title-md mb-6">Écris-nous</h2><ContactForm /></div>
    </div></main>);
}
