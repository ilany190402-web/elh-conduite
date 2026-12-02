"use client";
import { useState } from "react";
import { contactMail, emptyContact, mailtoHref, validateContact, type Contact, type Errors, type MailDraft } from "@/lib/forms";
import { site } from "@/config/site";
import { Consent, Field, MailOpened, TextInput } from "@/components/FormBits";
import { btn, input } from "@/components/ui";

export function ContactForm() {
  const [v, setV] = useState<Contact>(emptyContact);
  const [err, setErr] = useState<Errors>({});
  const [sent, setSent] = useState<{ href: string; draft: MailDraft } | null>(null);
  const set = <K extends keyof Contact>(k: K) => (val: Contact[K]) => { setV(p => ({ ...p, [k]: val })); setErr(e => { const n = { ...e }; delete n[k]; return n; }); };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validateContact(v); setErr(e); if (Object.keys(e).length) return;
    const draft = contactMail(v), href = mailtoHref(site.email, draft);
    setSent({ href, draft });
    window.location.href = href;
  };

  if (sent) return (<div><MailOpened href={sent.href} draft={sent.draft} to={site.email} phone={site.phones.mobile} />
    <button type="button" onClick={() => setSent(null)} className="mt-6 text-sm text-white/60 underline underline-offset-4 hover:text-gold">← Modifier mon message</button></div>);
  return (<form onSubmit={submit} noValidate className="relative space-y-5">
    <TextInput id="c-nom" label="Nom" value={v.nom} onChange={set("nom")} error={err.nom} autoComplete="name" />
    <div className="grid gap-5 md:grid-cols-2">
      <TextInput id="c-email" label="E-mail" type="email" value={v.email} onChange={set("email")} error={err.email} autoComplete="email" />
      <TextInput id="c-tel" label="Téléphone" type="tel" value={v.tel} onChange={set("tel")} error={err.tel} autoComplete="tel" required={false} />
    </div>
    <Field id="c-message" label="Message *" error={err.message}>
      <textarea id="c-message" rows={5} maxLength={2000} value={v.message} onChange={e => set("message")(e.target.value)} aria-invalid={!!err.message} aria-describedby={err.message ? "c-message-err" : undefined} className={input} /></Field>
    <Consent checked={v.consent} onChange={set("consent")} error={err.consent} />
    <button type="submit" className={btn}>Envoyer</button>
    <p className="text-xs text-white/50">Ta messagerie s'ouvre avec le message prêt à partir vers {site.email}.</p>
  </form>);
}
