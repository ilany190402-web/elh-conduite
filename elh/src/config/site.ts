import { asset } from "@/lib/asset";
// Source unique : modifier ici coordonnées, horaires, formations. (Le site ne parle ni de prix ni de financement.)
export const site = {
  name: "ELH Conduite", city: "Laudun-l'Ardoise",
  address: "197 rue de la République, 30290 Laudun",
  phones: { fixe: "04 58 28 76 24", mobile: "07 67 40 25 15" },
  email: "Elhconduite@gmail.com",
  // Horaires affichés (repris de la fiche Google, décembre 2026).
  hours: ["Lun, mer, jeu, ven : 9h–11h30 / 14h–18h", "Mardi : 14h–18h", "Samedi : 10h–17h", "Dimanche : fermé"],
  social: { instagram: "https://www.instagram.com/elhconduite/", tiktok: "https://www.tiktok.com/@elhconduite", facebook: "" }, // Facebook : À COMPLÉTER
  agrement: "E26 030 0008 0" /* lu sur la vitrine — À CONFIRMER */, siret: "109 438 879 00016", url: process.env.SITE_URL || "https://A-COMPLETER.fr", // À COMPLÉTER (variable SITE_URL chez l'hébergeur)
  // Adresse structurée (SEO / JSON-LD) — reprise de l'adresse ci-dessus.
  addr: { street: "197 rue de la République", postalCode: "30290", locality: "Laudun-l'Ardoise", country: "FR" },
  // Horaires structurés : badge « Ouvert / Fermé » et données Google (JSON-LD). Même source que `hours`.
  openingHours: [
    { days: ["Monday", "Wednesday", "Thursday", "Friday"], slots: [["09:00", "11:30"], ["14:00", "18:00"]] },
    { days: ["Tuesday"], slots: [["14:00", "18:00"]] },
    { days: ["Saturday"], slots: [["10:00", "17:00"]] },
  ],
  // Matinées sur rendez-vous (badge « Matin sur rendez-vous » au lieu de « Fermé »). Aucune actuellement.
  appointmentMornings: [] as string[],
  // WhatsApp : numéro au format international sans + ni espaces, ex. "33767402515". Vide = bouton masqué.
  whatsapp: "",                                       // À CONFIRMER : le 07 67 40 25 15 est-il sur WhatsApp ?
  // Mentions légales — À COMPLÉTER (aucune valeur inventée)
  legal: {
    company: "",                 // dénomination sociale exacte (Kbis) — À COMPLÉTER
    legalForm: "SARL", capital: "", // capital social — À COMPLÉTER
    siren: "109 438 879", tva: "FR70109438879", naf: "8553Z – Enseignement de la conduite",
    rcs: "",                     // ville du greffe, ex. « RCS Nîmes » — À CONFIRMER (Kbis)
    director: "",                // directeur de la publication (en général le gérant) — À COMPLÉTER
    host: { name: "", address: "", phone: "" }, dataRetention: "" },
};

export type Img = { src: string; alt: string; /** cadrage CSS object-position, ex. "50% 70%" */ position?: string }; // fichiers dans /public/photos
/** Contenus de l'accueil. Les blocs vides n'apparaissent pas en production (emplacements visibles en dev). */
export const home = {
  // Photo de l'accueil : la flotte devant l'agence.
  // Vidéo de fond de l'accueil (10-15 s, sans son, en boucle, < 5 Mo, ex. "/videos/accueil.mp4"). Vide = photo seule.
  heroVideo: "",
  heroImage: { src: asset("/photos/flotte-vitrine.jpg"), alt: "Les voitures-écoles d'ELH Conduite garées devant l'agence, rue de la République", position: "40% 60%" },
  // « Accès rapides » sous le sélecteur de l'accueil.
  quickLinks: [["/formations/permis-b-manuel", "Permis boîte manuelle"], ["/formations/permis-b-automatique", "Permis boîte automatique"],
    ["/formations/conduite-accompagnee-manuelle", "Conduite accompagnée dès 15 ans"], ["/comparateur", "Comparer les formations"]] as [string, string][],
  // Simulateur — tout est À COMPLÉTER avec les infos d'ELH. La page /simulateur n'apparaît en production
  // que lorsque `text` est rempli.
  // Simulateur : le Cockpit Visio (The Good Drive). Infos matériel = configuration visible sur la photo.
  simulator: {
    title: "Le Cockpit Visio",
    text: "Notre simulateur de conduite : un vrai poste de pilotage avec siège baquet, volant, pédalier 3 pédales, levier de vitesses et grand écran incurvé. Le bon endroit pour prendre en main les commandes avant de prendre la route.",
    // Photo fournie par le fabricant (logo Cockpit Visio) : à remplacer par une photo prise dans l'agence.
    photos: [{ src: asset("/photos/simulateur-cockpit-visio.jpg"), alt: "Le simulateur Cockpit Visio : siège baquet, volant, levier de vitesses et écran incurvé", position: "50% 85%" }] as Img[],
    video: "",                      // ex. "/videos/simulateur.mp4" (courte, sans son, en boucle) — À FOURNIR
    // Configuration standard du Cockpit Visio (visible sur la photo du fabricant) — À CONFIRMER avec celle de l'agence.
    specs: [
      { k: "Poste", v: "Siège baquet sur châssis Oplite GTR-S3" },
      { k: "Volant", v: "Thrustmaster T300" },
      { k: "Commandes", v: "Pédalier 3 pédales et levier de vitesses" },
      { k: "Écran", v: "Écran incurvé 49 pouces" },
      { k: "Logiciel", v: "The Good Drive" },
    ],
    benefits: [
      "Découvrir le volant, les pédales et le levier de vitesses sans la pression de la circulation",
      "Répéter démarrages, arrêts et passages de vitesses autant de fois que nécessaire",
      "Arriver plus à l'aise à ta première leçon en voiture",
      "Un complément aux leçons sur route : la conduite en circulation reste indispensable",
    ],
    session: [] as Step[],          // déroulé d'une séance chez ELH — À FOURNIR
    faq: [
      { q: "Le simulateur remplace-t-il les leçons en voiture ?", a: "Non. C'est un complément : il aide à prendre en main les commandes, mais la conduite en circulation avec le formateur reste indispensable." },
      { q: "Les heures sur simulateur comptent-elles dans la formation ?", a: "Depuis l'arrêté du 16 juillet 2019, une partie de la formation pratique obligatoire peut se faire sur simulateur. Ton formateur t'explique comment il s'intègre à ton parcours." },
      { q: "Et pour passer de l'automatique à la manuelle ?", a: "Depuis l'arrêté du 15 février 2024, 2 heures de la formation de 7 heures peuvent se faire sur simulateur de conduite." },
    ],
  },

  gallery: [
    { src: asset("/photos/vitrine.jpg"), alt: "La vitrine d'ELH Conduite avec les horaires et les prestations", position: "50% 55%" },
    { src: asset("/photos/accueil.jpg"), alt: "L'accueil de l'agence : bureau et mur végétal", position: "50% 60%" },
    { src: asset("/photos/salle-de-code.jpg"), alt: "La salle de code avec écran de projection et panneaux de signalisation", position: "50% 60%" },
    { src: asset("/photos/clio-grise-vitrine.jpg"), alt: "Clio grise de l'auto-école devant l'agence", position: "50% 70%" },
    { src: asset("/photos/clio-bleue.jpg"), alt: "Clio bleue de l'auto-école", position: "50% 65%" },
  ] as Img[], // 5 photos = grille complète (1 grande + 4). Photo du formateur — À AJOUTER
  // Parcours général : étapes communes reprises des fiches formation.
  journey: [
    { t: "Inscription et évaluation", d: "Niveau de départ et estimation des heures." },
    { t: "Code de la route", d: "Règles de circulation et examen théorique." },
    { t: "Formation pratique", d: "Différentes routes et situations." },
    { t: "Préparation à l'examen", d: "Corriger les difficultés, conditions d'examen." },
    { t: "Passage du permis", d: "Examen pratique quand tu es prêt." },
  ] as Step[],
};
/**
 * Taux de réussite OFFICIELS, à recopier depuis la carte de la Sécurité routière
 * (https://autoecoles.securite-routiere.gouv.fr/, mise à jour chaque trimestre).
 * Ne jamais saisir de chiffre maison. Bloc masqué tant que `permisB` est vide.
 */
export const successRates = {
  periode: "",                       // ex. "2026" ou "T3 2026"
  permisB: null as number | null,    // taux ELH à l'épreuve pratique B (%)
  departement: null as number | null, // moyenne du Gard (%)
  candidats: null as number | null,   // nombre de candidats présentés, si affiché
  source: "https://autoecoles.securite-routiere.gouv.fr/",
};

export type Step = { t: string; d: string };
export type Formation = { slug: string; name: string; short: string; age: string; hours: string; gearbox: string;
  published: boolean; steps: Step[]; faq: { q: string; a: string }[];
  /** Libellé dans le bandeau défilant (absent = pas dans le bandeau). */ marquee?: string;
  /** Rubrique du menu et du sélecteur « Je veux ». */ category: CategoryId;
  /** Libellé dans la 2e liste du sélecteur (« conduire une voiture » + ce texte). */ pick: string };

export type CategoryId = "code" | "voiture" | "am" | "remorque" | "perfectionnement";
/** Rubriques du menu du haut et du sélecteur « Je veux » de l'accueil (ordre = ordre d'affichage). */
export const categories: { id: CategoryId; nav: string; intent: string; highlight: string; blurb: string }[] = [
  { id: "code", nav: "Code", intent: "obtenir mon code", highlight: "le code de la route", blurb: "En ligne ou en salle avec le formateur, jusqu'à l'examen." },
  { id: "voiture", nav: "Voiture", intent: "conduire une voiture", highlight: "à conduire une voiture", blurb: "Permis B manuel ou automatique, conduite accompagnée ou supervisée." },
  { id: "am", nav: "Permis AM", intent: "conduire une voiturette", highlight: "à conduire une voiturette", blurb: "Le permis AM quadricycle, dès 14 ans." },
  { id: "remorque", nav: "Remorque", intent: "tracter une remorque", highlight: "à tracter une remorque", blurb: "La formation B96 pour les attelages jusqu'à 4 250 kg." },
  { id: "perfectionnement", nav: "Perfectionnement", intent: "reprendre le volant", highlight: "à reprendre confiance", blurb: "Tu as déjà le permis et tu veux reprendre le contrôle." },
];
/** « Dès 17 ans », « Permis obligatoire », ou vide quand l'âge n'est pas précisé (« — »). */
export const ageLabel = (f: Formation) => f.age === "—" ? "" : /^\d/.test(f.age) ? `Dès ${f.age}` : f.age;
/** Ligne d'infos courte (âge · heures), avec repli sur l'accroche quand rien n'est précisé. */
export const metaLine = (f: Formation, extra?: string) =>
  [ageLabel(f), f.hours !== "Variable" ? f.hours : "", extra && extra !== "—" ? extra : ""].filter(Boolean).join(" · ") || f.short;
const exam = "Les durées sont des minimums réglementaires, pas des forfaits : le nombre réel d'heures dépend de l'évaluation initiale et de ta progression.";
const mk = (o: Partial<Formation> & Pick<Formation,"slug"|"name"|"age"|"hours"|"gearbox"|"steps"|"category"|"pick">): Formation =>
  ({ short: "", published: true, faq: [{ q: "Les heures sont-elles garanties ?", a: exam }], ...o });
export const formations: Formation[] = [
  mk({ slug: "permis-b-manuel", category: "voiture", pick: "avec le permis B boîte manuelle", marquee: "Permis B manuel", name: "Permis B boîte manuelle", short: "Le permis polyvalent : manuel et automatique.", age: "17 ans", hours: "20 h minimum", gearbox: "Manuelle",
    steps: [{t:"Inscription et évaluation",d:"Niveau de départ et estimation des heures."},{t:"Code de la route",d:"Règles de circulation et examen théorique."},{t:"Découverte de la conduite",d:"Commandes, embrayage, vitesses, premières manœuvres."},{t:"Formation pratique",d:"Différentes routes et situations, 20 h minimum."},{t:"Préparation à l'examen",d:"Corriger les difficultés, conditions d'examen."},{t:"Passage du permis",d:"Examen pratique quand tu es prêt."}]}),
  mk({ slug: "permis-b-automatique", category: "voiture", pick: "avec le permis B boîte automatique", marquee: "Permis B automatique", name: "Permis B boîte automatique", short: "Prise en main simplifiée, concentration sur la route.", age: "17 ans", hours: "13 h minimum", gearbox: "Automatique",
    steps: [{t:"Inscription et évaluation",d:"Niveau et besoins."},{t:"Code de la route",d:"Préparation et examen théorique."},{t:"Prise en main",d:"Commandes et boîte automatique."},{t:"Formation pratique",d:"13 h minimum."},{t:"Préparation à l'examen",d:"Perfectionnement."},{t:"Passage du permis",d:"Examen pratique."}]}),
  mk({ slug: "conduite-accompagnee-manuelle", category: "voiture", pick: "en conduite accompagnée, boîte manuelle", marquee: "Conduite accompagnée", name: "Conduite accompagnée manuelle", short: "Commence dès 15 ans, gagne en expérience.", age: "15 ans", hours: "20 h + 3 000 km", gearbox: "Manuelle",
    steps: [{t:"Inscription dès 15 ans",d:""},{t:"Code",d:"Préparation et obtention."},{t:"Formation initiale",d:"20 h minimum."},{t:"RDV préalable",d:"Avec l'accompagnateur."},{t:"Conduite accompagnée",d:"Au moins 1 an et 3 000 km."},{t:"RDV pédagogiques",d:"Obligatoires."},{t:"Passage du permis",d:"Dès 17 ans, sous conditions."}]}),
  mk({ slug: "conduite-accompagnee-automatique", category: "voiture", pick: "en conduite accompagnée, boîte automatique", name: "Conduite accompagnée automatique", short: "L'expérience de l'accompagnée, la simplicité de l'auto.", age: "15 ans", hours: "13 h + 3 000 km", gearbox: "Automatique",
    steps: [{t:"Inscription",d:""},{t:"Code",d:"Obtention."},{t:"Formation initiale",d:"13 h minimum."},{t:"RDV préalable",d:"Avec l'accompagnateur."},{t:"Conduite accompagnée",d:"Au moins 1 an et 3 000 km."},{t:"RDV pédagogiques",d:""},{t:"Passage du permis",d:"Dès 17 ans, sous conditions."}]}),
  mk({ slug: "conduite-supervisee-manuelle", category: "voiture", pick: "en conduite supervisée, boîte manuelle", marquee: "Conduite supervisée", name: "Conduite supervisée manuelle", short: "Gagne en expérience avant l'examen.", age: "18 ans", hours: "20 h minimum", gearbox: "Manuelle",
    steps: [{t:"Inscription",d:"Vérification des conditions."},{t:"Prérequis",d:"Validation."},{t:"Formation initiale",d:"Ou validation du parcours déjà fait."},{t:"RDV préalable",d:"Avec l'accompagnateur."},{t:"Conduite supervisée",d:"Sans durée ni km minimum."},{t:"Examen",d:"Préparation et passage."}]}),
  mk({ slug: "conduite-supervisee-automatique", category: "voiture", pick: "en conduite supervisée, boîte automatique", name: "Conduite supervisée automatique", short: "Supervisée, en boîte automatique.", age: "18 ans", hours: "13 h minimum", gearbox: "Automatique",
    steps: [{t:"Inscription",d:""},{t:"Prérequis",d:"Validation."},{t:"Formation initiale",d:"Ou parcours déjà réalisé."},{t:"RDV préalable",d:"Avec l'accompagnateur."},{t:"Conduite supervisée",d:"En automatique."},{t:"Passage du permis",d:""}]}),
  mk({ slug: "permis-am-quadricycle", category: "am", pick: "avec le permis AM quadricycle", marquee: "Permis AM", name: "Permis AM quadricycle", short: "Ta liberté commence dès 14 ans.", age: "14 ans", hours: "8 h minimum", gearbox: "Quadricycle léger",
    steps: [{t:"Inscription",d:"Vérification des documents."},{t:"Représentations",d:"Échanges autour de la conduite."},{t:"Hors circulation",d:"Apprentissage."},{t:"Code de la route",d:"Apports."},{t:"En circulation",d:"Formation."},{t:"Risques routiers",d:"Représentant légal présent pour les mineurs."},{t:"Attestation",d:"Démarches administratives."}]}),
  mk({ slug: "code-en-ligne", category: "code", pick: "en ligne", marquee: "Code en ligne", name: "Code de la route en ligne", short: "Apprends où tu veux, quand tu veux.", age: "—", hours: "Variable", gearbox: "—",
    steps: [{t:"Inscription",d:""},{t:"Accès plateforme",d:""},{t:"Thématiques",d:""},{t:"Séries d'entraînement",d:""},{t:"Examen",d:"40 questions, 35 bonnes réponses minimum."}]}),
  mk({ slug: "code-en-salle", category: "code", pick: "en salle avec le formateur", marquee: "Code en salle", name: "Code de la route en salle", short: "Séances avec le formateur.", age: "—", hours: "Variable", gearbox: "—",
    steps: [{t:"Inscription",d:""},{t:"Séances",d:""},{t:"Règles",d:""},{t:"Entraînement et correction",d:""},{t:"Examen",d:""}]}),
  mk({ slug: "perfectionnement", category: "perfectionnement", pick: "avec un perfectionnement sur mesure", marquee: "Perfectionnement", name: "Perfectionnement à la conduite", short: "Reprends le contrôle.", age: "Permis obligatoire", hours: "Sur mesure", gearbox: "Au choix",
    steps: [{t:"Besoins",d:""},{t:"Évaluation",d:""},{t:"Programme",d:"Personnalisé."},{t:"Séances pratiques",d:""},{t:"Bilan",d:""}]}),
  // Formation B96 : affichée sur la vitrine. Contenu réglementaire ; étapes à préciser par l'auto-école.
  mk({ slug: "formation-b96", category: "remorque", pick: "avec la formation B96", marquee: "Remorque B96", name: "Formation remorque B96",
    short: "Tracte une remorque lourde avec ton permis B.", age: "Permis B obligatoire", hours: "7 h", gearbox: "—",
    steps: [{t:"Inscription",d:"Vérification du permis B."},{t:"Formation de 7 h",d:"Théorie, manœuvres et conduite avec remorque."},{t:"Attestation",d:"Remise en fin de formation."},{t:"Mention 96",d:"Demande d'ajout sur ton permis."}]}),
  mk({ slug: "passerelle-auto-manuelle", category: "voiture", pick: "en passant de l'automatique à la manuelle", name: "Passerelle auto vers manuelle", published: false, age: "Permis B auto", hours: "7 h", gearbox: "Manuelle", // passer published à true si confirmée
    steps: [{t:"Éligibilité",d:""},{t:"Embrayage et vitesses",d:""},{t:"Conduite manuelle",d:""},{t:"Validation",d:""},{t:"Démarches",d:""}]}),
];
