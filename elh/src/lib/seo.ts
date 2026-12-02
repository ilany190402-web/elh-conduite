import { site } from "@/config/site";

export const intlPhone = (p: string) => "+33" + p.replace(/\s/g, "").replace(/^0/, "");

/** Données structurées schema.org (type DrivingSchool), uniquement à partir de la config. */
export function localBusinessJsonLd() {
  const sameAs = [site.social.instagram, site.social.tiktok, site.social.facebook].filter(Boolean);
  return {
    "@context": "https://schema.org", "@type": "DrivingSchool",
    name: site.name, url: site.url, logo: `${site.url}/logo-512.png`, image: `${site.url}/opengraph-image.png`,
    email: site.email, telephone: intlPhone(site.phones.fixe),
    vatID: site.legal.tva, ...(site.siret ? { taxID: site.siret.replace(/\s/g, "") } : {}),
    address: { "@type": "PostalAddress", streetAddress: site.addr.street, postalCode: site.addr.postalCode, addressLocality: site.addr.locality, addressCountry: site.addr.country },
    openingHoursSpecification: site.openingHours.flatMap(h => h.slots.map(([opens, closes]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens, closes }))),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
