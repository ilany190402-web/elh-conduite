// Guides pratiques (pages /guides). Contenus réglementaires généraux, rédigés à partir des
// sources officielles citées en bas de chaque guide (vérifiées en décembre 2026).
// Rien de propre à ELH Conduite n'y est affirmé. À FAIRE RELIRE avant mise en ligne.
import type { Img } from "@/config/site";
import { photos } from "@/config/contenus";

export type GuideSection = { h: string; p?: string[]; list?: string[]; note?: string };
export type Guide = {
  slug: string; title: string; lead: string; eyebrow: string; readMin: number; updated: string;
  image: Img; sections: GuideSection[]; related: string[]; sources: { label: string; url: string }[];
};

export const guides: Guide[] = [
  {
    slug: "s-inscrire-au-permis", eyebrow: "Démarches", readMin: 4, updated: "décembre 2026",
    title: "S'inscrire au permis de conduire : les étapes",
    lead: "Du premier rendez-vous à l'auto-école jusqu'à l'examen pratique, voici comment se déroule l'inscription au permis B.",
    image: photos.accueil,
    sections: [
      { h: "1. Choisir une auto-école agréée", p: ["Une auto-école agréée par la préfecture affiche son numéro d'agrément. C'est elle qui pourra faire les démarches administratives pour toi et te présenter aux examens."] },
      { h: "2. Réunir les pièces du dossier", p: ["Identité, justificatif de domicile, photo-signature numérique et, selon ton âge, quelques documents en plus. La liste complète est dans notre guide dédié."] },
      { h: "3. La demande en ligne sur le site de l'ANTS", p: ["L'inscription se fait en ligne, sur le site de l'Agence nationale des titres sécurisés (ANTS). L'auto-école peut saisir la demande pour toi : tu reçois alors un e-mail pour la valider depuis ton espace."],
        note: "La photo-signature numérique s'obtient dans une cabine ou chez un photographe portant la mention « agréé service en ligne ANTS ». Tu repars avec un code à saisir dans la demande." },
      { h: "4. Le numéro NEPH", p: ["Une fois la demande validée, tu reçois une attestation d'inscription au permis de conduire (AIPC) avec ton numéro NEPH. Ce numéro te suit pendant toute ta formation et pour tous tes examens."] },
      { h: "5. L'évaluation de départ", p: ["Avant de commencer, une évaluation est obligatoire : elle permet d'estimer le nombre d'heures de conduite dont tu auras besoin."] },
      { h: "6. Le code, puis la conduite", p: ["Tu prépares l'examen du code (40 questions, 35 bonnes réponses minimum), puis la formation pratique. Une fois prêt, l'auto-école te présente à l'examen pratique."] },
    ],
    related: ["permis-b-manuel", "permis-b-automatique"],
    sources: [
      { label: "Service-public.fr : Permis B (voiture ou camionnette)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2824" },
      { label: "ANTS : permis de conduire", url: "https://permisdeconduire.ants.gouv.fr/" },
    ],
  },
  {
    slug: "documents-a-fournir", eyebrow: "Démarches", readMin: 3, updated: "décembre 2026",
    title: "Les documents à fournir pour l'inscription",
    lead: "La liste des pièces à préparer pour t'inscrire au permis B, selon ton âge et ta situation.",
    image: photos.vitrine,
    sections: [
      { h: "Pour tout le monde", p: ["En version photographiée ou numérisée (PDF ou image lisible) :"],
        list: ["Un justificatif d'identité en cours de validité", "Un justificatif de domicile de moins de 6 mois", "Une photo-signature numérique (code fourni par une cabine ou un photographe agréé ANTS)"] },
      { h: "Selon ton âge", list: [
        "Moins de 21 ans : l'ASSR de 2e niveau ou l'ASR (en cas de perte, une déclaration sur l'honneur)",
        "Entre 17 et 25 ans, si tu es de nationalité française : le certificat de participation à la journée défense et citoyenneté (JDC), ou l'attestation provisoire en attendant ta convocation",
      ] },
      { h: "Si tu es mineur", list: ["La pièce d'identité de ton représentant légal"] },
      { h: "Si tu es hébergé (chez tes parents par exemple)", list: ["Une attestation d'hébergement signée par la personne qui t'héberge", "Sa pièce d'identité et son justificatif de domicile"] },
      { h: "Dans certains cas", list: ["Un avis médical (formulaire cerfa n°14880), si ta situation de santé le nécessite", "Ton permis de conduire, si tu en as déjà un"] },
    ],
    related: ["permis-b-manuel", "conduite-accompagnee-manuelle"],
    sources: [
      { label: "Service-public.fr : Permis B (voiture ou camionnette)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2824" },
      { label: "Service public : justificatifs de domicile acceptés", url: "https://www.justice.fr/fiche/demande-permis-conduire-justificatifs-domicile-acceptes" },
    ],
  },
  {
    slug: "conduite-accompagnee-guide-parents", eyebrow: "Parents", readMin: 4, updated: "décembre 2026",
    title: "Conduite accompagnée : le guide pour les parents",
    lead: "Votre enfant veut commencer dès 15 ans ? Voici comment fonctionne l'apprentissage anticipé de la conduite (AAC) et ce que l'on attend de l'accompagnateur.",
    image: photos.clioBleueArriere,
    sections: [
      { h: "Comment ça marche ?", p: ["Votre enfant peut commencer dès 15 ans. Après une formation initiale à l'auto-école (code et au moins 20 heures de conduite en boîte manuelle, 13 heures en automatique), un rendez-vous préalable réunit l'élève, l'accompagnateur et le formateur. La conduite accompagnée peut alors démarrer."] },
      { h: "Durée et kilométrage", list: ["Au moins 1 an de conduite accompagnée", "Au moins 3 000 km parcourus", "Jusqu'à ses 17 ans, votre enfant conduit uniquement avec son accompagnateur"] },
      { h: "Les rendez-vous pédagogiques", list: ["1er rendez-vous : entre 4 et 6 mois après l'attestation de fin de formation initiale", "2e rendez-vous : une fois les 3 000 km parcourus", "L'accompagnateur y participe avec l'élève"] },
      { h: "Qui peut être accompagnateur ?", list: ["Être titulaire du permis B depuis au moins 5 ans, sans interruption", "Avoir l'accord de l'assureur du véhicule", "Il peut y avoir plusieurs accompagnateurs, y compris en dehors de la famille"] },
      { h: "Ce que votre enfant y gagne", list: ["L'examen pratique est possible dès 17 ans", "Une période probatoire de 2 ans au lieu de 3", "Beaucoup plus d'expérience de conduite avant d'être seul au volant"] },
    ],
    related: ["conduite-accompagnee-manuelle", "conduite-accompagnee-automatique"],
    sources: [
      { label: "Service public : apprentissage anticipé de la conduite (AAC)", url: "https://www.justice.fr/fiche/permis-conduire-apprentissage-anticipe-aac-partir-15-ans" },
    ],
  },
];
