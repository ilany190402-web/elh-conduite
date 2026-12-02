import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalPage, V } from "@/components/Legal";

export const metadata: Metadata = { title: `Mentions légales | ${site.name}`, alternates: { canonical: "/mentions-legales" }, robots: { index: false } };

// Contenu à faire valider par l'auto-école : les champs vides apparaissent en « À compléter ».
export default function Page() {
  const l = site.legal;
  return (<LegalPage title="Mentions légales">
    <section><h2>Éditeur du site</h2>
      <p><V v={l.company} label="raison sociale" /> — <V v={l.legalForm} label="forme juridique" />{l.capital && <>, au capital de {l.capital}</>}<br />
        Enseigne : {site.name}<br />{site.address}<br />
        SIRET (siège) : <V v={site.siret} label="SIRET" /><br />
        Immatriculation : <V v={l.rcs} label="ville du greffe (RCS)" /> {l.siren}<br />
        N° de TVA intracommunautaire : {l.tva}<br />
        Activité (NAF) : {l.naf}<br />
        Téléphone : {site.phones.fixe} · E-mail : {site.email}</p></section>
    <section><h2>Agrément</h2><p>Établissement d'enseignement de la conduite agréé par la préfecture sous le n° <V v={site.agrement} label="numéro d'agrément" />.</p></section>
    <section><h2>Directeur de la publication</h2><p><V v={l.director} label="nom du directeur de la publication" /></p></section>
    <section><h2>Hébergeur</h2><p><V v={l.host.name} label="nom de l'hébergeur" /><br /><V v={l.host.address} label="adresse de l'hébergeur" /><br /><V v={l.host.phone} label="téléphone de l'hébergeur" /></p></section>
    <section><h2>Propriété intellectuelle</h2><p>Les textes, photos, logo et éléments graphiques de ce site appartiennent à {site.name} ou sont utilisés avec autorisation. Toute reproduction sans accord préalable est interdite.</p></section>
    <section><h2>Données personnelles</h2><p>Voir la <Link href="/confidentialite">politique de confidentialité</Link>.</p></section>
  </LegalPage>);
}
