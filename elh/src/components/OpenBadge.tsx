"use client";
import { useEffect, useState } from "react";
import { openState, type OpenState } from "@/lib/hours";

/** Pastille « Ouvert / Fermé », calculée dans le navigateur (heure de Paris) et mise à jour chaque minute. */
export function OpenBadge({ className = "" }: { className?: string }) {
  const [s, setS] = useState<OpenState | null>(null);
  useEffect(() => { const tick = () => setS(openState()); tick(); const t = setInterval(tick, 60_000); return () => clearInterval(t); }, []);
  if (!s) return null; // rien côté serveur : évite d'afficher un état faux dans la page en cache
  return (<span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${s.open ? "border-emerald-400/40 text-emerald-300" : "border-white/20 text-white/60"} ${className}`}>
    <span aria-hidden className={`h-2 w-2 rounded-full ${s.open ? "animate-pulse bg-emerald-400" : "bg-white/40"}`} />{s.label}</span>);
}
