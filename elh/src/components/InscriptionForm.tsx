"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Formation } from "@/config/site";
import { metaLine, site } from "@/config/site";
import { STEPS, emptyInscription, inscriptionMail, isMinor, mailtoHref, validateInscription, type Errors, type Inscription, type MailDraft } from "@/lib/forms";
import { Consent, Field, MailOpened, TextInput } from "@/components/FormBits";
import { btn, btnGhost, input } from "@/components/ui";

export function InscriptionForm({ list, initial }: { list: Formation[]; initial?: string }) {
  const [v, setV] = useState<Inscription>({ ...emptyInscription, formation: list.some(f => f.slug === initial) ? initial! : "" });
  const [step, setStep] = useState(0);
  const [err, setErr] = useState<Errors>({});
  const [sent, setSent] = useState<{ href: string; draft: MailDraft } | null>(null);
  const top = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof Inscription>(k: K) => (val: Inscription[K]) => { setV(p => ({ ...p, [k]: val })); setErr(e => { const n = { ...e }; delete n[k]; return n; }); };
  const minor = isMinor(v.naissance);
  const visible = STEPS.map((_, i) => i).filter(i => i !== 2 || minor); // l'étape « représentant légal » n'existe que pour un mineur
  const pos = visible.indexOf(step);
  const go = (s: number) => { setStep(s); requestAnimationFrame(() => top.current?.focus()); };

  const next = () => { const e = validateInscription(v, step); setErr(e); if (Object.keys(e).length) return; go(visible[pos + 1]); };
  const prev = () => go(visible[pos - 1]);

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step !== 3) return next();
    const e = validateInscription(v); setErr(e);
    if (Object.keys(e).length) { const first = visible.find(i => Object.keys(validateInscription(v, i)).length); if (first !== undefined && first !== 3) go(first); return; }
    // Ouvre la messagerie du visiteur avec la demande pré-remplie, adressée à l'auto-école.
    const draft = inscriptionMail(v, list.find(f => f.slug === v.formation)?.name ?? v.formation);
    const href = mailtoHref(site.email, draft);
    setSent({ href, draft });
    window.location.href = href;
  };

  const formation = list.find(f => f.slug === v.formation);
  if (sent) return (<div className="mx-auto max-w-2xl">
    <MailOpened href={sent.href} draft={sent.draft} to={site.email} phone={site.phones.mobile} title={`Merci ${v.prenom} !`} />
    <button type="button" onClick={() => setSent(null)} className="mt-6 text-sm text-white/60 underline underline-offset-4 hover:text-gold">← Modifier ma demande</button>
  </div>);

  return (<form onSubmit={submit} noValidate className="relative mx-auto max-w-2xl">
    <ol className="mb-8 flex gap-2" aria-label="Étapes">{visible.map((i, k) => (
      <li key={i} className="flex-1"><div className={`h-1 rounded ${k <= pos ? "bg-gold" : "bg-white/10"}`} />
        <span className={`mt-2 hidden text-xs md:block ${k === pos ? "text-gold" : "text-white/50"}`} aria-current={k === pos ? "step" : undefined}>{STEPS[i]}</span></li>))}</ol>
    <h2 ref={top} tabIndex={-1} className="title-md mb-8 outline-none">Étape {pos + 1}/{visible.length} · {STEPS[step]}</h2>

    <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
      {step === 0 && (<fieldset aria-describedby={err.formation ? "formation-err" : undefined}><legend className="mb-3 text-sm text-white/80">Quelle formation t'intéresse ? *</legend>
        <div className="grid gap-2 md:grid-cols-2">{list.map(f => (
          <label key={f.slug} className={`cursor-pointer rounded-xl border p-4 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold ${v.formation === f.slug ? "border-gold bg-gold/10" : "border-white/15 bg-anthracite"}`}>
            <input type="radio" name="formation" value={f.slug} checked={v.formation === f.slug} onChange={() => set("formation")(f.slug)} className="sr-only" />
            <span className="block font-semibold">{f.name}</span><span className="text-sm text-white/60">{metaLine(f, f.gearbox)}</span></label>))}</div>
        {err.formation && <p id="formation-err" className="mt-2 text-sm text-red-400" role="alert">{err.formation}</p>}
        <p className="mt-4 text-sm text-white/60">Pas sûr ? <Link href="/orientation" className="text-gold underline">Trouve ta formation en quelques questions</Link>.</p></fieldset>)}

      {step === 1 && (<div className="grid gap-5 md:grid-cols-2">
        <TextInput id="prenom" label="Prénom" value={v.prenom} onChange={set("prenom")} error={err.prenom} autoComplete="given-name" />
        <TextInput id="nom" label="Nom" value={v.nom} onChange={set("nom")} error={err.nom} autoComplete="family-name" />
        <TextInput id="naissance" label="Date de naissance" type="date" value={v.naissance} onChange={set("naissance")} error={err.naissance} autoComplete="bday" hint="Sert à vérifier l'âge minimum de la formation." />
        <TextInput id="tel" label="Téléphone" type="tel" value={v.tel} onChange={set("tel")} error={err.tel} autoComplete="tel" />
        <div className="md:col-span-2"><TextInput id="email" label="E-mail" type="email" value={v.email} onChange={set("email")} error={err.email} autoComplete="email" /></div>
      </div>)}

      {step === 2 && (<div className="grid gap-5 md:grid-cols-2">
        <p className="text-sm text-white/70 md:col-span-2">Tu es mineur(e) : indique les coordonnées de ton représentant légal.</p>
        <div className="md:col-span-2"><TextInput id="rlNom" label="Nom et prénom du représentant légal" value={v.rlNom} onChange={set("rlNom")} error={err.rlNom} /></div>
        <TextInput id="rlTel" label="Téléphone" type="tel" value={v.rlTel} onChange={set("rlTel")} error={err.rlTel} />
        <TextInput id="rlEmail" label="E-mail" type="email" value={v.rlEmail} onChange={set("rlEmail")} error={err.rlEmail} />
      </div>)}

      {step === 3 && (<div className="space-y-5">
        <dl className="grid gap-px overflow-hidden rounded-xl border border-gold/30 bg-gold/20 text-sm md:grid-cols-2">
          {([["Formation", formation?.name ?? "—"], ["Nom", `${v.prenom} ${v.nom}`], ["Date de naissance", v.naissance ? new Date(v.naissance).toLocaleDateString("fr-FR") : "—"], ["Téléphone", v.tel], ["E-mail", v.email],
            ...(minor ? [["Représentant légal", `${v.rlNom} · ${v.rlTel}`]] : [])] as [string, string][]).map(([k, val]) => (
            <div key={k} className="bg-anthracite p-4"><dt className="text-xs text-white/50">{k}</dt><dd>{val}</dd></div>))}</dl>
        <Field id="message" label="Message (disponibilités, questions…)">
          <textarea id="message" rows={4} maxLength={1000} value={v.message} onChange={e => set("message")(e.target.value)} className={input} /></Field>
        <Consent checked={v.consent} onChange={set("consent")} error={err.consent} />
        <p className="text-xs text-white/50">En cliquant sur « Envoyer ma demande », ta messagerie s'ouvre avec le message prêt à partir vers {site.email}. Cette demande ne vaut pas inscription définitive : on te recontacte pour l'évaluation et les documents.</p>
      </div>)}
    </motion.div></AnimatePresence>

    <div className="mt-8 flex justify-between gap-3">
      {pos > 0 ? <button type="button" onClick={prev} className={btnGhost}>Retour</button> : <span />}
      <button type="submit" className={btn}>{step === 3 ? "Envoyer ma demande" : "Continuer"}</button>
    </div>
    <p className="mt-4 text-xs text-white/40">* champ obligatoire</p>
  </form>);
}
