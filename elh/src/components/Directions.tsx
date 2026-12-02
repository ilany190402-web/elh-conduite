import { Navigation } from "lucide-react";
import { site } from "@/config/site";

const dest = encodeURIComponent(`${site.name}, ${site.address}`);
/** Itinéraire Google Maps vers l'agence (ouvre l'appli sur mobile). */
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${dest}`;

/** Boutons d'itinéraire vers l'agence : Google Maps et Waze (ouvrent l'appli sur mobile). */
export function Directions({ className = "" }: { className?: string }) {
  const b = "inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:border-gold hover:text-gold";
  return (<div className={`flex flex-wrap gap-3 ${className}`}>
    <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className={b}><Navigation aria-hidden className="h-4 w-4 text-gold" />Itinéraire Google Maps</a>
    <a href={`https://waze.com/ul?q=${dest}&navigate=yes`} target="_blank" rel="noopener noreferrer" className={b}><Navigation aria-hidden className="h-4 w-4 text-gold" />Itinéraire Waze</a>
  </div>);
}
