/** Lien d'appel au format international (+33) : fonctionne sur tous les téléphones, y compris depuis l'étranger. */
export const telHref = (n: string) => `tel:+33${n.replace(/\D/g, "").replace(/^0/, "")}`;
