// Contenus détaillés des fiches formation (sections façon « page formation »).
// Règle : uniquement des informations réglementaires générales, vérifiées sur des sources officielles
// (service-public.fr, interieur.gouv.fr, sécurité routière) en décembre 2026. Rien sur l'auto-école
// elle-même (véhicules, taux de réussite…) : ces infos viennent d'ELH Conduite. Aucun prix ni financement sur le site.
// À FAIRE RELIRE par l'auto-école avant mise en ligne.
import type { Img } from "@/config/site";
import { asset } from "@/lib/asset";

/** Photos d'ELH Conduite (dossier public/photos). Seul le levier de vitesses reste une photo libre Unsplash. */
export const photos = {
  flotte: { src: asset("/photos/flotte-vitrine.jpg"), alt: "Les voitures-écoles d'ELH Conduite devant l'agence", position: "40% 60%" },
  clioGrise: { src: asset("/photos/clio-grise-profil.jpg"), alt: "Clio grise de l'auto-école, vue de profil", position: "50% 68%" },
  clioGriseVitrine: { src: asset("/photos/clio-grise-vitrine.jpg"), alt: "Clio grise de l'auto-école devant l'agence", position: "50% 66%" },
  clioBleue: { src: asset("/photos/clio-bleue.jpg"), alt: "Clio bleue de l'auto-école", position: "50% 64%" },
  clioBleueArriere: { src: asset("/photos/clio-bleue-arriere.jpg"), alt: "Clio bleue de l'auto-école garée devant l'agence", position: "50% 66%" },
  rue: { src: asset("/photos/rue-vitrine.jpg"), alt: "Les voitures de l'auto-école rue de la République", position: "50% 62%" },
  voiturette: { src: asset("/photos/voiturette-am.jpg"), alt: "La voiturette (quadricycle léger) de l'auto-école", position: "50% 55%" },
  salle: { src: asset("/photos/salle-de-code.jpg"), alt: "La salle de code de l'auto-école", position: "50% 55%" },
  accueil: { src: asset("/photos/accueil.jpg"), alt: "L'accueil de l'agence", position: "50% 60%" },
  vitrine: { src: asset("/photos/vitrine.jpg"), alt: "La vitrine d'ELH Conduite", position: "50% 55%" },
  levier: { src: "https://images.unsplash.com/photo-1621370645043-4b1498afc4ac?auto=format&fit=crop&w=1400&q=70", alt: "Levier de vitesses d'une boîte manuelle" },
} satisfies Record<string, Img>;

export type Compare = { cols: [string, string]; rows: { label: string; cells: [string[], string[]] }[] };
export type ContentSection = {
  title: string; paragraphs?: string[]; bullets?: string[]; image?: Img;
  compare?: Compare; /** fond doré-anthracite pour varier le rythme */ dark?: boolean;
  link?: { href: string; label: string };
};
export type FormationContent = { lead: string; hero: Img; sections: ContentSection[]; faq: { q: string; a: string }[] };

// ——— Blocs communs ———
const competences: ContentSection = {
  title: "Les 4 compétences à acquérir", image: photos.clioGrise,
  paragraphs: ["La formation suit le programme national de formation à la conduite. Elle avance par étapes, de la prise en main du véhicule jusqu'à la conduite en autonomie :"],
  bullets: ["Maîtriser le maniement du véhicule dans un trafic faible ou nul", "Appréhender la route et circuler dans des conditions normales",
    "Circuler dans des conditions difficiles et partager la route avec les autres usagers", "Pratiquer une conduite autonome, sûre et économique"],
};
const evaluation: ContentSection = {
  title: "L'évaluation de départ, à quoi ça sert ?", dark: true,
  paragraphs: ["Avant toute formation au permis B, une évaluation de départ est obligatoire. Elle permet au formateur de mesurer ton niveau et d'estimer le nombre d'heures de conduite dont tu auras besoin.",
    "Les heures réglementaires sont des minimums : le volume réel dépend de cette évaluation puis de ta progression."],
};
const manuelAuto: ContentSection = {
  title: "Boîte manuelle ou automatique ?",
  paragraphs: ["Les deux mènent au permis B, mais pas aux mêmes droits ni au même minimum d'heures."],
  compare: { cols: ["Boîte manuelle", "Boîte automatique"], rows: [
    { label: "Heures minimum", cells: [["20 h de conduite"], ["13 h de conduite"]] },
    { label: "Avantages", cells: [["Permis complet : tu peux conduire les voitures manuelles et automatiques", "Tu gères toi-même l'embrayage et les rapports"], ["Pas d'embrayage : tu te concentres sur la route", "Moins d'heures minimum obligatoires"]] },
    { label: "Limites", cells: [["Apprentissage plus long au départ"], ["Le permis porte la mention B78 : conduite limitée aux boîtes automatiques"]] },
  ] },
};
const passerelleInfo: ContentSection = {
  title: "Passer ensuite de l'automatique à la manuelle", image: photos.levier,
  paragraphs: ["Avec un permis boîte automatique (mention B78), une formation de 7 heures sur un véhicule à boîte manuelle permet de lever cette restriction, sans repasser l'examen.",
    "Depuis le 1er mars 2024, cette formation est accessible dès l'obtention du permis : le délai de 3 mois qui s'appliquait avant a été supprimé."],
};
const examen: ContentSection = {
  title: "Comment se passe l'examen pratique ?", dark: true,
  paragraphs: ["L'épreuve dure environ 32 minutes, dont environ 25 minutes de conduite, avec un inspecteur du permis de conduire. Elle comprend aussi des manœuvres, la vérification d'un élément du véhicule et des questions de sécurité routière et de premiers secours.",
    "Le résultat est publié en ligne environ 48 heures après l'épreuve."],
};
const faqB = [
  { q: "Combien d'heures de conduite faut-il au minimum ?", a: "20 heures en boîte manuelle, 13 heures en boîte automatique. Ce sont des minimums : l'évaluation de départ donne une estimation adaptée à ton niveau." },
  { q: "Combien de temps le code reste-t-il valable ?", a: "Après la réussite au code, tu as 5 ans pour réussir l'examen pratique." },
];
const accompagnateur = "L'accompagnateur doit être titulaire du permis B depuis au moins 5 ans, sans interruption, et avoir l'accord de l'assureur du véhicule.";

export const contenus: Record<string, FormationContent> = {
  "permis-b-manuel": { lead: "Le permis complet : il te permet de conduire aussi bien en boîte manuelle qu'en boîte automatique.", hero: photos.clioGriseVitrine,
    sections: [competences, evaluation, manuelAuto, examen], faq: faqB },
  "permis-b-automatique": { lead: "Sans embrayage à gérer, tu te concentres sur la route. 13 heures de conduite minimum.", hero: photos.clioBleue,
    sections: [competences, evaluation, manuelAuto, passerelleInfo, examen], faq: [...faqB,
      { q: "Pourrai-je conduire une voiture manuelle plus tard ?", a: "Oui, après une formation de 7 heures sur boîte manuelle, accessible dès l'obtention du permis automatique. Elle lève la mention B78 sans repasser l'examen." }] },
  "conduite-accompagnee-manuelle": { lead: "Commence dès 15 ans et accumule de l'expérience avec un proche avant l'examen.", hero: photos.flotte,
    sections: [
      { title: "Comment fonctionne la conduite accompagnée ?", image: photos.clioBleueArriere,
        paragraphs: ["Après une formation initiale à l'auto-école, tu conduis avec ton accompagnateur pendant au moins 1 an et 3 000 km. La période démarre par un rendez-vous préalable avec le formateur."],
        bullets: ["1er rendez-vous pédagogique : entre 4 et 6 mois après l'attestation de fin de formation initiale", "2e rendez-vous pédagogique : une fois les 3 000 km parcourus", "Examen pratique possible dès 17 ans"] },
      { title: "Les avantages", dark: true, bullets: ["Période probatoire de 2 ans au lieu de 3", "Beaucoup plus d'expérience de conduite avant l'examen", "L'attestation de fin de formation initiale permet aussi d'obtenir la partie pratique du permis AM quadricycle par équivalence"] },
      { title: "Qui peut être accompagnateur ?", paragraphs: [accompagnateur, "Il est possible d'avoir plusieurs accompagnateurs, y compris en dehors de la famille."] },
      competences, examen],
    faq: [{ q: "À quel âge peut-on commencer ?", a: "Dès 15 ans. L'examen pratique se passe à partir de 17 ans, après au moins 1 an et 3 000 km de conduite accompagnée." },
      { q: "La présence de l'accompagnateur est-elle obligatoire aux rendez-vous pédagogiques ?", a: "Oui, l'accompagnateur participe aux rendez-vous pédagogiques avec l'élève." }] },
  "conduite-accompagnee-automatique": { lead: "Les avantages de la conduite accompagnée, avec la simplicité de la boîte automatique.", hero: photos.clioBleue,
    sections: [] /* rempli plus bas */, faq: [] },
  "conduite-supervisee-manuelle": { lead: "Dès 18 ans, complète ta formation en conduisant avec un proche, sans durée ni kilométrage minimum.", hero: photos.rue,
    sections: [
      { title: "Comment fonctionne la conduite supervisée ?", image: photos.clioGrise,
        paragraphs: ["Elle s'adresse aux élèves de 18 ans et plus qui ont terminé leur formation initiale en auto-école. Après un rendez-vous préalable avec le formateur, tu conduis avec ton accompagnateur.",
          "Il n'y a ni durée ni kilométrage minimum avant de te présenter à l'examen. Elle est aussi possible après un échec à l'épreuve pratique."] },
      { title: "Qui peut être accompagnateur ?", dark: true, paragraphs: [accompagnateur] },
      competences, examen],
    faq: [{ q: "Quelle différence avec la conduite accompagnée ?", a: "La conduite accompagnée commence dès 15 ans et impose au moins 1 an et 3 000 km ; la conduite supervisée est réservée aux 18 ans et plus, sans durée ni kilométrage minimum." }] },
  "conduite-supervisee-automatique": { lead: "La conduite supervisée, en boîte automatique.", hero: photos.clioBleue, sections: [], faq: [] },
  "permis-am-quadricycle": { lead: "Conduire une voiturette (quadricycle léger) dès 14 ans.", hero: photos.voiturette,
    sections: [
      { title: "La formation", image: photos.voiturette,
        paragraphs: ["Le permis AM option quadricycle léger se prépare en école de conduite. La formation pratique dure au moins 8 heures, réparties sur 2 jours minimum, avec 4 heures maximum par jour. Depuis mars 2024, elle se fait exclusivement sur un quadricycle léger."] },
      { title: "Les conditions", dark: true, bullets: ["Avoir au moins 14 ans", "Avoir l'ASSR (1er ou 2e niveau) ou l'ASR", "Pour un mineur, l'autorisation du représentant légal"] }],
    faq: [{ q: "Faut-il passer un examen ?", a: "Non : le permis AM est délivré après avoir suivi la formation pratique, en plus de l'attestation de sécurité routière (ASSR ou ASR)." }] },
  "code-en-ligne": { lead: "Révise le code de la route à ton rythme.", hero: photos.accueil,
    sections: [{ title: "L'examen du code", image: photos.salle,
      paragraphs: ["L'examen comporte 40 questions : il faut au moins 35 bonnes réponses pour le réussir.", "Une fois réussi, il reste valable 5 ans pour te présenter à l'examen pratique."] }], faq: [] },
  "code-en-salle": { lead: "Prépare le code de la route en séances avec le formateur.", hero: photos.salle, sections: [], faq: [] },
  "perfectionnement": { lead: "Tu as déjà le permis et tu veux reprendre confiance au volant.", hero: photos.clioBleueArriere, sections: [], faq: [] },
  "formation-b96": { lead: "Avec ton permis B, tracte une remorque de plus de 750 kg quand l'attelage dépasse 3 500 kg.", hero: photos.clioGrise,
    sections: [
      { title: "Quand faut-il la formation B96 ?", image: photos.clioGrise,
        paragraphs: ["Le permis B suffit pour une remorque de 750 kg maximum, ou pour une remorque plus lourde tant que la somme des PTAC (voiture + remorque) ne dépasse pas 3 500 kg."],
        bullets: ["Remorque de plus de 750 kg", "Somme des PTAC entre 3 500 kg et 4 250 kg", "Au-delà de 4 250 kg, c'est le permis BE"] },
      { title: "Comment ça se passe ?", dark: true,
        paragraphs: ["La formation dure 7 heures, en école de conduite agréée. Il n'y a pas d'examen : une attestation t'est remise à la fin, puis tu demandes l'ajout de la mention 96 sur ton permis."] }],
    faq: [{ q: "Faut-il repasser un examen ?", a: "Non. La formation de 7 heures suffit : tu reçois une attestation, puis tu fais la demande de mention 96 sur ton permis." }] },
  "passerelle-auto-manuelle": { lead: "Lève la mention B78 et conduis aussi en boîte manuelle.", hero: photos.levier, sections: [passerelleInfo], faq: [] },
};
// Variantes automatiques : mêmes contenus que la version manuelle.
contenus["conduite-accompagnee-automatique"].sections = contenus["conduite-accompagnee-manuelle"].sections;
contenus["conduite-accompagnee-automatique"].faq = contenus["conduite-accompagnee-manuelle"].faq;
contenus["conduite-supervisee-automatique"].sections = contenus["conduite-supervisee-manuelle"].sections;
contenus["conduite-supervisee-automatique"].faq = contenus["conduite-supervisee-manuelle"].faq;
contenus["code-en-salle"].sections = contenus["code-en-ligne"].sections;
