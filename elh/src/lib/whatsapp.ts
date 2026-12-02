import { site } from "@/config/site";
/** Lien WhatsApp vers l'auto-école (null si le numéro n'est pas renseigné). */
export const whatsappHref = (text = "Bonjour, je souhaite des informations sur le permis.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;
