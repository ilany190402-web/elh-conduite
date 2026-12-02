"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { input } from "@/components/ui";
import { telHref } from "@/lib/tel";

export function Field({ id, label, error, children, hint }: { id: string; label: string; error?: string; hint?: string; children?: ReactNode }) {
  return (<div><label htmlFor={id} className="mb-1 block text-sm text-white/80">{label}</label>{children}
    {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-white/50">{hint}</p>}
    {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-400" role="alert">{error}</p>}</div>);
}

/** Champ texte relié à son label et à son message d'erreur. */
export function TextInput({ id, label, value, onChange, error, type = "text", autoComplete, required = true, hint }: {
  id: string; label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string; required?: boolean; hint?: string }) {
  return (<Field id={id} label={`${label}${required ? " *" : ""}`} error={error} hint={hint}>
    <input id={id} name={id} type={type} value={value} onChange={e => onChange(e.target.value)} autoComplete={autoComplete} required={required}
      aria-invalid={!!error} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} className={input} /></Field>);
}

export function Consent({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (<div><label className="flex items-start gap-3 text-sm text-white/80">
    <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} aria-invalid={!!error} aria-describedby={error ? "consent-err" : undefined} className="mt-1 h-4 w-4 accent-[#FEC204]" />
    <span>J'accepte que mes données soient utilisées pour traiter ma demande et être recontacté(e). Elles ne sont ni vendues ni utilisées à d'autres fins. Voir la <Link href="/confidentialite" className="text-gold underline">politique de confidentialité</Link>. *</span></label>
    {error && <p id="consent-err" className="mt-1 text-sm text-red-400" role="alert">{error}</p>}</div>);
}

/**
 * Écran affiché après ouverture de la messagerie : rappelle d'envoyer le message,
 * et propose de rouvrir la messagerie, de copier le texte ou d'appeler.
 */
export function MailOpened({ href, draft, to, phone, title = "Ta messagerie s'est ouverte" }: { href: string; draft: { subject: string; body: string }; to: string; phone: string; title?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`); setCopied(true); } catch { setCopied(false); } };
  return (<div role="status" className="rounded-3xl border border-gold/30 bg-anthracite p-8">
    <p className="eyebrow">Dernière étape</p>
    <h2 className="title-md mt-3">{title}</h2>
    <p className="mt-4 text-white/75">Ta demande est prête dans un nouveau message adressé à <strong className="text-white">{to}</strong>. <strong className="text-white">Pense à appuyer sur « Envoyer »</strong> dans ta messagerie.</p>
    <p className="mt-4 text-sm text-white/55">Rien ne s'est ouvert ? Rouvre la messagerie, ou copie le message pour l'envoyer depuis ta boîte mail habituelle.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <a href={href} className="rounded-full bg-gold px-6 py-3 font-semibold text-black">Rouvrir la messagerie</a>
      <button type="button" onClick={copy} className="rounded-full border border-white/25 px-6 py-3 font-semibold hover:border-gold hover:text-gold">{copied ? "Message copié ✓" : "Copier le message"}</button>
      <a href={telHref(phone)} className="rounded-full border border-white/25 px-6 py-3 font-semibold hover:border-gold hover:text-gold">Appeler plutôt</a>
    </div>
  </div>);
}
