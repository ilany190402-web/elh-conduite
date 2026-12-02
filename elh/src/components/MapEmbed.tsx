"use client";
import { useState } from "react";
import { site } from "@/config/site";

/** Carte chargée seulement au clic : aucun échange avec Google tant que le visiteur n'a pas accepté (RGPD). */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  const q = encodeURIComponent(`${site.name}, ${site.address}`);
  if (on) return <iframe title={`Plan d'accès ${site.name}`} src={`https://www.google.com/maps?q=${q}&output=embed`} className="h-80 w-full rounded-2xl border border-white/10" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  return (<div className="carbon flex h-80 flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-anthracite p-6 text-center">
    <p className="text-sm text-white/70">Le plan est fourni par Google Maps. L'afficher transmet des données à Google (voir la <a href="/confidentialite" className="text-gold underline">politique de confidentialité</a>).</p>
    <div className="flex flex-wrap justify-center gap-3">
      <button type="button" onClick={() => setOn(true)} className="rounded-full bg-gold px-6 py-2 font-semibold text-black">Afficher le plan</button>
      <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gold px-6 py-2 text-gold">Ouvrir dans Maps</a>
    </div></div>);
}
