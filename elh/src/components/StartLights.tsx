"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { Step } from "@/config/site";

/** Parcours en « feux de départ » façon F1 : les feux s'allument un à un quand la section apparaît. */
export function StartLights({ steps }: { steps: Step[] }) {
  const reduce = useReducedMotion();
  const light = (i: number) => ({
    initial: { backgroundColor: "#1f1f22", boxShadow: "0 0 0 0 rgba(254,194,4,0)" },
    whileInView: { backgroundColor: "#FEC204", boxShadow: "0 0 28px 6px rgba(254,194,4,.45)" },
    viewport: { once: true, amount: 0.6 },
    transition: reduce ? { duration: 0 } : { delay: 0.25 + i * 0.4, duration: 0.15 },
  });
  return (<div style={{ ["--n" as string]: steps.length }}>
    {/* Portique de feux (grand écran) */}
    <div aria-hidden className="relative mx-auto hidden max-w-4xl rounded-2xl border border-white/10 bg-[#101012] px-6 py-5 shadow-[inset_0_2px_0_rgba(255,255,255,.04)] md:block">
      <div className="absolute inset-x-10 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/[.04]" />
      <div className="relative grid grid-cols-[repeat(var(--n),minmax(0,1fr))]">
        {steps.map((s, i) => (<div key={s.t} className="mx-auto flex flex-col gap-2.5 rounded-xl bg-black p-2.5 ring-1 ring-white/10">
          <span className="h-10 w-10 rounded-full bg-[#1f1f22]" />
          <motion.span className="h-10 w-10 rounded-full" {...light(i)} />
        </div>))}
      </div>
    </div>
    {/* Étapes */}
    <ol className="mt-12 grid gap-8 md:mx-auto md:max-w-4xl md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-4">
      {steps.map((s, i) => (<li key={s.t} className="relative pl-16 md:pl-0 md:text-center">
        <motion.span aria-hidden className="absolute left-0 top-0 h-10 w-10 rounded-full ring-4 ring-black md:hidden" {...light(i)} />
        <p className="num text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug">{s.t}</h3>
        {s.d && <p className="mt-2 text-sm text-white/60">{s.d}</p>}
      </li>))}
    </ol>
  </div>);
}
