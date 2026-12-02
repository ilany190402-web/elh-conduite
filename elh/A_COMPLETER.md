# À fournir par ELH Conduite

Tout se remplit dans `src/config/site.ts` (sauf indication contraire). Rien n'a été inventé : les champs vides
s'affichent en « À compléter » en développement, et les sections vides sont masquées en production
(sauf les pages légales, où le repère reste visible tant que l'information manque).

## Questions ouvertes
- [ ] **Passerelle auto → manuelle 7 h** : déjà dans la config avec `published: false`. Passer à `true` une fois confirmée (fiche, comparateur, questionnaire, inscription et sitemap la reprennent alors).
- [x] **Numéro d'agrément** : E26 030 0008 0, lu sur la photo de la vitrine — à confirmer (un chiffre est un peu flou).
- [ ] **Photos du simulateur** (toujours manquantes) : fichiers dans `public/simulateur/`, puis `home.simulator.photos` (+ texte `home.simulator.text`).
- [x] **Photo de l'accueil** : photo de la flotte devant l'agence.
- [ ] **Photos du formateur et galerie** : fichiers dans `public/galerie/`, puis `home.gallery` (avec un texte `alt` descriptif).

## Également nécessaire
- [ ] **Nom de domaine** : `site.url` (sert au SEO, au sitemap et aux balises de partage).
- [ ] **Samedi 9h–13h « formations »** : l'accueil est-il ouvert ? (horaires structurés pour Google, `site.openingHours`).
- [x] **Mentions légales — reçu** : SARL, SIREN 109 438 879, SIRET 109 438 879 00016, TVA FR70109438879, NAF 8553Z.
- [ ] **Mentions légales — manque** : dénomination sociale exacte, capital social, ville du greffe (RCS), directeur de la publication (gérant), hébergeur. Tout est sur le Kbis sauf l'hébergeur.
- [ ] **Confidentialité** : durée de conservation des demandes (`site.legal.dataRetention`) ; faire valider la trame (base légale, prestataires).
- [x] **Envoi des formulaires** : sans service tiers. Le site vérifie la demande puis ouvre la messagerie du visiteur avec un message pré-rempli vers `site.email`. Vérifier que cette adresse est bien relevée par l'auto-école.
- [ ] **Cahier des charges** : à recouper avec ce qui a été livré (il n'a pas été transmis avec le zip).

## Fiches formation (src/config/contenus.ts)
- [ ] **Faire relire les contenus réglementaires** (compétences, évaluation de départ, manuelle/automatique, passerelle, conduite accompagnée/supervisée, permis AM, examen du code et pratique). Vérifiés sur des sources officielles en décembre 2026, mais la réglementation évolue.
- [ ] **Perfectionnement, code en salle** : aucun contenu propre à ELH (déroulé des séances, durée…) — à fournir pour enrichir ces fiches.
- [ ] **Photos des fiches** : photos libres Unsplash provisoires (`photos` dans contenus.ts) ; idéalement voiture, simulateur et formateur d'ELH.

## Photos à envoyer (pour le design)
Format paysage, bonne lumière, sans personne reconnaissable sans son accord.
- [ ] **Accueil** : 1 grande photo forte (voiture école ou simulateur) → `home.heroImage`
- [ ] **Simulateur** : 1 grande + 2 à 3 détails → `home.simulator.photos`
- [ ] **Formateur / équipe** : 1 à 2 → `home.gallery`
- [ ] **Voiture école** (extérieur, intérieur, levier manuel/auto) → photos des fiches (`photos` dans contenus.ts)
- [ ] **Locaux / vitrine** → `home.gallery`
- [ ] **Textes des étapes** : 1 à 2 phrases par étape (certaines n'ont que 2 ou 3 mots) → `steps` dans site.ts

## Photos reçues (public/photos)
Redimensionnées et sans métadonnées (position GPS retirée). Il manque : simulateur, formateur, intérieur de voiture (levier manuel/auto : encore une photo Unsplash).
Photo non utilisée : le comptoir avec les affiches F1 — ce sont des illustrations de pilotes réels protégées par le droit d'auteur, à éviter en grand sur le site.

## Taux de réussite (src/config/site.ts → successRates)
- [ ] Recopier les chiffres OFFICIELS depuis https://autoecoles.securite-routiere.gouv.fr/ (mise à jour trimestrielle) : taux ELH au permis B, moyenne du Gard, période. Agrément 2026 : il est possible qu'aucun chiffre ne soit encore publié. Le bloc reste masqué tant que c'est vide.

## Simulateur (src/config/site.ts → home.simulator)
La page /simulateur est prête et n'apparaît en ligne qu'une fois `text` rempli. Infos à envoyer :
- [x] Présentation, fiche technique, avantages et FAQ : remplis (Cockpit Visio, The Good Drive). Fiche technique = configuration standard, à confirmer.

- [ ] Déroulé d'une séance (étapes) et durée
- [ ] Questions fréquentes (inclus dans la formation ? combien de séances ? pour quels élèves ?)
- [ ] 1 vidéo courte en boucle (sans son) et/ou 1 grande photo + 2-3 détails

## Guides (src/config/guides.ts)
- [ ] Faire relire les 3 guides (inscription, documents, conduite accompagnée). Sources officielles citées en bas de chaque guide.
- [ ] Photo du simulateur : l'actuelle est celle du fabricant (logo Cockpit Visio). La remplacer par une photo prise dans l'agence, ou vérifier qu'ELH a le droit de l'utiliser.

## Ajouts du 2 décembre
- [x] **Horaires** : repris de la fiche Google (lun, mer, jeu, ven 9h–11h30 / 14h–18h ; mardi 14h–18h ; samedi 10h–17h ; dimanche fermé). ⚠️ La vitrine affiche encore les anciens horaires (fermeture 19h, samedi 9h–13h) : à mettre à jour sur place pour que tout concorde.
- [x] Badge « Ouvert / Fermé » (en-tête, menu, contact) et boutons Itinéraire Google Maps / Waze.
- [x] Page /faq (regroupe automatiquement les FAQ des fiches et du simulateur, avec recherche).
- [ ] **WhatsApp** : renseigner `site.whatsapp` (ex. "33767402515") si le numéro est sur WhatsApp. Bouton masqué sinon.
- [ ] **Vidéo d'accueil** : déposer le fichier dans `public/videos/` et renseigner `home.heroVideo`. 10–15 s, sans son, < 5 Mo.

- [x] **Ni prix ni financement sur le site** (choix de l'auto-école) : page Financements, blocs Tarif et ligne Tarif du comparateur supprimés.
- [x] **Itinéraire** : lien dans le menu, le menu mobile, la barre du bas (mobile), le pied de page et la page contact.


- [x] **Formation B96** : en ligne (rubrique Remorque), avec les règles officielles. Étapes détaillées à fournir par l'auto-école.

- [x] **Réseaux** : Instagram et TikTok ajoutés (pied de page, contact, menu, données Google). Facebook : lien à fournir s'il existe.
