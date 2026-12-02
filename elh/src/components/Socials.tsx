import type { ReactNode } from "react";
import { site } from "@/config/site";

// Icônes dessinées ici (les logos de marque ne sont plus fournis par lucide-react).
const icons: Record<string, ReactNode> = {
  Instagram: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>,
  TikTok: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden><path d="M16.6 3c.4 2.2 1.8 3.8 4 4.1v3.2a7.3 7.3 0 0 1-4-1.3v6.5A6.2 6.2 0 1 1 10.4 9v3.3a3 3 0 1 0 2.9 3V3h3.3Z" /></svg>,
  Facebook: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden><path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.5h-3c-3.3 0-4 2.4-4 4v2H8V12h2v9.5h4V12h2.7l.4-3.5H14Z" /></svg>,
};

/** Liens vers les réseaux sociaux renseignés dans la config (les vides sont ignorés). */
export function Socials({ className = "", labels = false }: { className?: string; labels?: boolean }) {
  const list = ([["Instagram", site.social.instagram], ["TikTok", site.social.tiktok], ["Facebook", site.social.facebook]] as const).filter(([, u]) => u);
  if (!list.length) return null;
  return (<ul className={`flex flex-wrap gap-3 ${className}`}>{list.map(([n, u]) => (<li key={n}>
    <a href={u} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} sur ${n}`}
      className={`inline-flex items-center gap-2 rounded-full border border-white/20 text-white/80 transition hover:border-gold hover:text-gold ${labels ? "min-h-11 px-4 py-2 text-sm font-semibold" : "h-11 w-11 justify-center"}`}>
      {icons[n]}{labels && n}</a></li>))}</ul>);
}
