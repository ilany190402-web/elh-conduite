/** @type {import('next').NextConfig} */
// Site 100 % statique, publié sur GitHub Pages (dossier `out` après `npm run build`).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""; // ex. "/elh-conduite" ; vide si le site est à la racine de l'adresse
export default {
  output: "export",
  basePath,
  images: { unoptimized: true }, // pas de serveur d'images sur un hébergement statique
  // Adresse complète du site (fournie automatiquement par GitHub au moment de la mise en ligne).
  env: { SITE_URL: process.env.SITE_URL || "", NEXT_PUBLIC_BASE_PATH: basePath },
};
