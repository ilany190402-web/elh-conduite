import { formations, type Formation } from "@/config/site";

/**
 * Questionnaire d'orientation. Les règles reprennent uniquement les âges minimums et
 * transmissions des fiches de la config ; le résultat reste indicatif.
 */
export type Answers = Partial<{ age: "u14" | "14" | "15-16" | "17" | "18+"; license: "non" | "auto" | "manuel";
  gearbox: "manuelle" | "automatique" | "indecis"; companion: "oui" | "non"; code: "oui" | "non" }>;
export type Question = { key: keyof Answers; label: string; options: [string, string][] };

const ALL: Record<keyof Answers, Question> = {
  age: { key: "age", label: "Quel âge as-tu ?", options: [["u14", "Moins de 14 ans"], ["14", "14 ans"], ["15-16", "15 ou 16 ans"], ["17", "17 ans"], ["18+", "18 ans ou plus"]] },
  license: { key: "license", label: "As-tu déjà le permis B ?", options: [["non", "Non"], ["auto", "Oui, en boîte automatique"], ["manuel", "Oui, en boîte manuelle"]] },
  gearbox: { key: "gearbox", label: "Quelle boîte de vitesses préfères-tu ?", options: [["manuelle", "Manuelle"], ["automatique", "Automatique"], ["indecis", "Je ne sais pas encore"]] },
  companion: { key: "companion", label: "Un proche pourrait-il t'accompagner pendant tes trajets ?", options: [["oui", "Oui"], ["non", "Non"]] },
  code: { key: "code", label: "As-tu déjà ton code de la route ?", options: [["oui", "Oui"], ["non", "Non"]] },
};

/** Liste des questions à poser, selon les réponses déjà données. */
export function questions(a: Answers): Question[] {
  const q: Question[] = [ALL.age];
  if (!a.age || a.age === "u14" || a.age === "14") return q;
  if (a.age === "17" || a.age === "18+") { q.push(ALL.license); if (!a.license || a.license !== "non") return q; }
  q.push(ALL.gearbox, ALL.companion, ALL.code);
  return q;
}

export type Result = { items: Formation[]; notes: string[] };

export function recommend(a: Answers): Result {
  const notes: string[] = [];
  const slugs: string[] = [];
  const both = (base: string) => a.gearbox === "manuelle" ? [`${base}-manuelle`] : a.gearbox === "automatique" ? [`${base}-automatique`] : [`${base}-manuelle`, `${base}-automatique`];
  const b = a.gearbox === "manuelle" ? ["permis-b-manuel"] : a.gearbox === "automatique" ? ["permis-b-automatique"] : ["permis-b-manuel", "permis-b-automatique"];

  if (a.age === "u14") notes.push("Nos formations sont accessibles à partir de 14 ans (permis AM).");
  else if (a.age === "14") slugs.push("permis-am-quadricycle");
  else if (a.license === "auto") slugs.push("passerelle-auto-manuelle", "perfectionnement", "formation-b96");
  else if (a.license === "manuel") slugs.push("perfectionnement", "formation-b96");
  else if (a.age === "15-16") {
    if (a.companion === "oui") slugs.push(...both("conduite-accompagnee"));
    slugs.push("permis-am-quadricycle");
    if (a.companion !== "oui") notes.push("Le permis B classique est accessible dès 17 ans.");
  } else if (a.age === "17") {
    slugs.push(...b);
    if (a.companion === "oui") slugs.push(...both("conduite-accompagnee"));
  } else if (a.age === "18+") {
    slugs.push(...b);
    if (a.companion === "oui") slugs.push(...both("conduite-supervisee"));
  }
  // Le code n'est proposé que pour un parcours permis B (classique, accompagné ou supervisé).
  if (a.code === "non" && slugs.some(s => s.startsWith("permis-b") || s.startsWith("conduite-"))) slugs.push("code-en-ligne", "code-en-salle");
  if (slugs.some(s => s.includes("accompagnee") || s.includes("supervisee"))) notes.push("La conduite accompagnée et la conduite supervisée sont soumises à conditions : on les vérifie ensemble.");

  const items = slugs.map(s => formations.find(f => f.slug === s && f.published)).filter((f): f is Formation => !!f);
  return { items, notes };
}
