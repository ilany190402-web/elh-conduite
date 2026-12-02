"use client";
import { motion } from "framer-motion";
import type { Step } from "@/config/site";
export function Journey({ steps }: { steps: Step[] }) {
  return (<ol className="relative mx-auto max-w-5xl md:grid md:gap-4" style={{ gridTemplateColumns: `repeat(${steps.length},1fr)` }}>
    <motion.span aria-hidden className="absolute left-7 top-0 h-full w-0.5 origin-top bg-gold md:left-0 md:top-7 md:h-0.5 md:w-full md:origin-left"
      initial={{ scaleY: 0, scaleX: 0 }} whileInView={{ scaleY: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
    {steps.map((s, i) => (<li key={s.t} className="relative flex gap-4 pb-8 md:block md:pb-0 md:text-center">
      <span className="z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-gold bg-carbon font-display text-xl  text-gold md:mx-auto">{String(i + 1).padStart(2, "0")}</span>
      <div className="md:mt-4"><h3 className="font-display text-lg  uppercase">{s.t}</h3>{s.d && <p className="text-sm text-white/70">{s.d}</p>}</div></li>))}
  </ol>);
}
