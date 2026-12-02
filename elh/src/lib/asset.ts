/**
 * Chemin d'un fichier de /public, préfixé du sous-dossier du site s'il y en a un
 * (ex. GitHub Pages à l'adresse pseudo.github.io/elh-conduite). Vide = pas de fichier.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => (p && p.startsWith("/") ? `${basePath}${p}` : p);
