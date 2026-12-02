// FAQ générale : regroupe automatiquement les questions des fiches formation, de leurs contenus
// détaillés et du simulateur. Rien à saisir ici : on modifie les FAQ à leur source.
import { categories, formations, home } from "@/config/site";
import { contenus } from "@/config/contenus";

export type QA = { q: string; a: string; href?: string };
export type FaqGroup = { id: string; title: string; items: QA[] };

export function faqGroups(): FaqGroup[] {
  const seen = new Set<string>();
  const take = (items: QA[]) => items.filter(i => !seen.has(i.q) && seen.add(i.q));
  // Ordre : voiture d'abord (le plus demandé), puis les autres rubriques.
  const order = ["voiture", ...categories.map(c => c.id).filter(id => id !== "voiture")];
  const groups: FaqGroup[] = order.map(id => {
    const cat = categories.find(c => c.id === id)!;
    const items = formations.filter(f => f.published && f.category === id)
      .flatMap(f => [...(contenus[f.slug]?.faq ?? []), ...f.faq].map(x => ({ ...x, href: `/formations/${f.slug}` })));
    return { id, title: cat.nav, items: take(items) };
  });
  if (home.simulator.text) groups.push({ id: "simulateur", title: "Simulateur", items: take(home.simulator.faq.map(x => ({ ...x, href: "/simulateur" }))) });
  return groups.filter(g => g.items.length);
}
