"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

/** Carte « Renseigne ton âge » : envoie vers le questionnaire avec l'âge déjà répondu. */
export function AgeCheck() {
  const [age, setAge] = useState(""); const [err, setErr] = useState(""); const router = useRouter();
  return (<form onSubmit={e => { e.preventDefault(); const n = Number(age);
      if (!Number.isInteger(n) || n < 5 || n > 110) { setErr("Indique un âge valide."); return; }
      router.push(`/orientation?age=${n}`); }}
    className="mx-auto max-w-3xl rounded-2xl border border-gold/30 bg-anthracite p-8 text-center">
    <h2 className="title-md">Pas sûr que ce soit la bonne formation ?</h2>
    <label htmlFor="age-check" className="mt-3 block text-white/70">Renseigne ton âge, on te guide.</label>
    <input id="age-check" inputMode="numeric" value={age} onChange={e => { setAge(e.target.value.replace(/\D/g, "").slice(0, 3)); setErr(""); }}
      aria-invalid={!!err} aria-describedby={err ? "age-err" : undefined} placeholder="Ton âge"
      className="mx-auto mt-6 block w-full max-w-md rounded-xl border border-white/20 bg-carbon px-5 py-4 text-center text-lg text-white focus:border-gold focus:outline-none" />
    {err && <p id="age-err" role="alert" className="mt-2 text-sm text-red-400">{err}</p>}
    <button type="submit" className="mt-6 rounded-full bg-gold px-10 py-3.5 font-display text-sm uppercase tracking-wider text-black hover:bg-gold-light">Continuer</button>
  </form>);
}
