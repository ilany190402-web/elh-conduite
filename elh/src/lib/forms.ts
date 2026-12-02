// Validation partagée client / serveur des formulaires (inscription et contact).
import { formations } from "@/config/site";

export type Errors = Record<string, string>;
export type Inscription = { formation: string; prenom: string; nom: string; naissance: string; email: string; tel: string;
  rlNom: string; rlTel: string; rlEmail: string; message: string; consent: boolean };
export type Contact = { nom: string; email: string; tel: string; message: string; consent: boolean };
/** Champs antispam envoyés avec chaque formulaire. */
export type Antispam = { website: string; t: number };

export const emptyInscription: Inscription = { formation: "", prenom: "", nom: "", naissance: "", email: "", tel: "", rlNom: "", rlTel: "", rlEmail: "", message: "", consent: false };
export const emptyContact: Contact = { nom: "", email: "", tel: "", message: "", consent: false };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TEL = /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/; // numéros français
const str = (v: unknown, max: number) => typeof v === "string" ? v.trim().slice(0, max) : "";

export function age(isoDate: string, now = new Date()): number | null {
  const d = new Date(isoDate); if (isNaN(d.getTime())) return null;
  let a = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) a--;
  return a;
}
export const isMinor = (isoDate: string) => { const a = age(isoDate); return a !== null && a < 18; };

/** Étapes du formulaire d'inscription : chaque étape valide ses propres champs. */
export const STEPS = ["Formation", "Tes coordonnées", "Représentant légal", "Récapitulatif"] as const;

export function validateInscription(v: Inscription, step?: number): Errors {
  const e: Errors = {};
  const all = step === undefined;
  if (all || step === 0) {
    if (!formations.some(f => f.slug === v.formation && f.published)) e.formation = "Choisis une formation.";
  }
  if (all || step === 1) {
    if (!v.prenom.trim()) e.prenom = "Indique ton prénom.";
    if (!v.nom.trim()) e.nom = "Indique ton nom.";
    const a = age(v.naissance);
    if (a === null) e.naissance = "Indique ta date de naissance.";
    else if (a < 10 || a > 110) e.naissance = "Date de naissance invalide.";
    if (!EMAIL.test(v.email.trim())) e.email = "Adresse e-mail invalide.";
    if (!TEL.test(v.tel.trim())) e.tel = "Numéro de téléphone invalide.";
  }
  if ((all || step === 2) && isMinor(v.naissance)) {
    if (!v.rlNom.trim()) e.rlNom = "Indique le nom du représentant légal.";
    if (!TEL.test(v.rlTel.trim())) e.rlTel = "Numéro de téléphone invalide.";
    if (!EMAIL.test(v.rlEmail.trim())) e.rlEmail = "Adresse e-mail invalide.";
  }
  if (all || step === 3) {
    if (!v.consent) e.consent = "Ton accord est nécessaire pour traiter ta demande.";
  }
  return e;
}

export function validateContact(v: Contact): Errors {
  const e: Errors = {};
  if (!v.nom.trim()) e.nom = "Indique ton nom.";
  if (!EMAIL.test(v.email.trim())) e.email = "Adresse e-mail invalide.";
  if (v.tel.trim() && !TEL.test(v.tel.trim())) e.tel = "Numéro de téléphone invalide.";
  if (v.message.trim().length < 5) e.message = "Écris ton message.";
  if (!v.consent) e.consent = "Ton accord est nécessaire pour traiter ta demande.";
  return e;
}

/** Normalise un corps JSON reçu (types et longueurs) avant validation côté serveur. */
export function parseInscription(b: Record<string, unknown>): Inscription {
  return { formation: str(b.formation, 80), prenom: str(b.prenom, 60), nom: str(b.nom, 60), naissance: str(b.naissance, 10),
    email: str(b.email, 120), tel: str(b.tel, 20), rlNom: str(b.rlNom, 120), rlTel: str(b.rlTel, 20), rlEmail: str(b.rlEmail, 120),
    message: str(b.message, 1000), consent: b.consent === true };
}
export function parseContact(b: Record<string, unknown>): Contact {
  return { nom: str(b.nom, 120), email: str(b.email, 120), tel: str(b.tel, 20), message: str(b.message, 2000), consent: b.consent === true };
}

// ——— Envoi par la messagerie du visiteur (mailto) ———
// Aucun service tiers : le site vérifie la demande, puis ouvre la messagerie du visiteur avec un message
// pré-rempli adressé à l'auto-école. Le visiteur n'a plus qu'à l'envoyer.
export type MailDraft = { subject: string; body: string };
const line = (k: string, v: string) => `${k} : ${v || "—"}`;
const frDate = (iso: string) => { const d = new Date(iso); return isNaN(d.getTime()) ? iso : d.toLocaleDateString("fr-FR"); };

export function inscriptionMail(v: Inscription, formationName: string): MailDraft {
  const minor = isMinor(v.naissance);
  const rows = ["Bonjour,", "", "Je souhaite m'inscrire à la formation suivante.", "",
    line("Formation", formationName), line("Prénom", v.prenom), line("Nom", v.nom),
    line("Date de naissance", frDate(v.naissance) + (minor ? " (mineur)" : "")), line("Téléphone", v.tel), line("E-mail", v.email)];
  if (minor) rows.push("", "Représentant légal", line("Nom", v.rlNom), line("Téléphone", v.rlTel), line("E-mail", v.rlEmail));
  if (v.message.trim()) rows.push("", "Message :", v.message.trim());
  rows.push("", "Merci de me recontacter.", `${v.prenom} ${v.nom}`);
  return { subject: `Demande d'inscription – ${formationName} – ${v.prenom} ${v.nom}`, body: rows.join("\r\n") };
}

export function contactMail(v: Contact): MailDraft {
  const rows = ["Bonjour,", "", v.message.trim(), "", line("Nom", v.nom), line("Téléphone", v.tel), line("E-mail", v.email)];
  return { subject: `Message du site – ${v.nom}`, body: rows.join("\r\n") };
}

export const mailtoHref = (to: string, d: MailDraft) =>
  `mailto:${to}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
