"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Navigation, Phone } from "lucide-react";
import { mapsDirectionsUrl } from "@/components/Directions";
import { whatsappHref } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { telHref } from "@/lib/tel";

/** Barre fixe en bas d'écran sur mobile : Appeler / S'inscrire. Masquée sur ordinateur et sur la page d'inscription. */
export function MobileBar() {
  const path = usePathname();
  if (path.startsWith("/inscription")) return null;
  const wa = whatsappHref();
  return (<div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-carbon/95 px-3 pt-3 backdrop-blur pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
    <div className={`mx-auto grid max-w-md gap-3 ${wa ? "grid-cols-[auto_auto_1fr_1fr]" : "grid-cols-[auto_1fr_1fr]"}`}>
      <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Itinéraire vers l'agence" className="flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-3 text-sm font-semibold text-white active:bg-white/10"><Navigation aria-hidden className="h-4 w-4 text-gold" />GPS</a>
      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp" className="flex items-center justify-center rounded-full border border-white/25 px-4 py-3 text-white active:bg-white/10"><MessageCircle aria-hidden className="h-5 w-5 text-gold" /></a>}
      <a href={telHref(site.phones.fixe)} className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-3 font-semibold text-white active:bg-white/10">
        <Phone aria-hidden className="h-4 w-4 text-gold" />Appeler</a>
      <Link href="/inscription" className="flex items-center justify-center rounded-full bg-gold py-3 font-semibold text-black active:bg-gold-light">S'inscrire</Link>
    </div>
  </div>);
}
