import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage, V } from "@/components/Legal";

export const metadata: Metadata = { title: `Politique de confidentialité | ${site.name}`, alternates: { canonical: "/confidentialite" }, robots: { index: false } };

// Trame à faire valider par l'auto-école (base légale, durée de conservation, prestataires).
export default function Page() {
  const l = site.legal;
  return (<LegalPage title="Politique de confidentialité">
    <section><h2>Responsable du traitement</h2><p><V v={l.company} label="raison sociale" /> ({site.name}), {site.address}. Contact : {site.email}.</p></section>
    <section><h2>Données collectées</h2><ul>
      <li>Formulaire d'inscription : formation souhaitée, nom, prénom, date de naissance, e-mail, téléphone, message éventuel ; pour un mineur, nom, téléphone et e-mail du représentant légal.</li>
      <li>Formulaire de contact : nom, e-mail, téléphone (facultatif), message.</li></ul>
      <p>Aucune donnée n'est collectée à votre insu ; seuls les champs marqués d'un astérisque sont obligatoires.</p></section>
    <section><h2>Finalités et base légale</h2><p>Ces données servent uniquement à répondre à votre demande et à préparer votre inscription. Le traitement repose sur votre consentement, donné en cochant la case du formulaire, et sur les mesures précontractuelles prises à votre demande.</p></section>
    <section><h2>Destinataires</h2><p>Les données sont destinées à {site.name}. Les formulaires du site ne stockent rien : après vérification, ils ouvrent votre propre messagerie avec un message pré-rempli que vous envoyez vous-même à l'adresse de l'auto-école. Les données ne sont ni vendues ni cédées.</p></section>
    <section><h2>Durée de conservation</h2><p><V v={l.dataRetention} label="durée de conservation des demandes" /></p></section>
    <section><h2>Vos droits</h2><p>Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de limitation, ainsi que du droit de retirer votre consentement. Écrivez à <a href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).</p></section>
    <section><h2>Cookies et services tiers</h2><p>Ce site ne dépose aucun cookie de mesure d'audience ni de publicité. Les polices sont hébergées sur le site. Le plan Google Maps ne se charge que si vous cliquez sur « Afficher le plan » : Google peut alors recevoir des données de navigation selon sa propre politique.</p></section>
  </LegalPage>);
}
