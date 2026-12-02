import { ExternalLink } from "lucide-react";
import { successRates as r } from "@/config/site";
import { ToFill, isDev } from "@/components/ui";

/**
 * Taux de réussite officiels (carte de la Sécurité routière). Rien n'est affiché en production
 * tant que le taux ELH n'est pas renseigné : aucun chiffre n'est inventé.
 */
export function SuccessStats() {
  if (r.permisB === null) return isDev
    ? <section className="mx-auto max-w-6xl px-4 pb-4"><ToFill label="taux de réussite officiels (successRates), à recopier depuis autoecoles.securite-routiere.gouv.fr" /></section>
    : null;
  const items = [
    { v: `${r.permisB} %`, l: "de réussite au permis B", main: true },
    r.departement !== null && { v: `${r.departement} %`, l: "moyenne du Gard" },
    r.candidats !== null && { v: String(r.candidats), l: "candidats présentés" },
  ].filter(Boolean) as { v: string; l: string; main?: boolean }[];
  return (<section className="mx-auto max-w-6xl px-4 py-10">
    <div className="carbon overflow-hidden rounded-3xl border border-gold/30 bg-anthracite">
      <div className="grid divide-y divide-white/10 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:divide-x md:divide-y-0" style={{ ["--n" as string]: items.length }}>
        {items.map(i => (<div key={i.l} className="p-8 text-center md:p-10">
          <p className={`num ${i.main ? "gold-text text-5xl md:text-6xl" : "text-4xl text-white md:text-5xl"}`}>{i.v}</p>
          <p className="mt-3 text-white/60">{i.l}</p></div>))}
      </div>
      <p className="border-t border-white/10 px-6 py-4 text-center text-xs text-white/50">
        Chiffres officiels{r.periode && ` (${r.periode})`} · Source : <a href={r.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline hover:text-gold">carte des auto-écoles de la Sécurité routière<ExternalLink aria-hidden className="h-3 w-3" /></a>
      </p>
    </div></section>);
}
