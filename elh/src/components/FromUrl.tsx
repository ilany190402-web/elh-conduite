"use client";
import { useSearchParams } from "next/navigation";
import type { Formation } from "@/config/site";
import { InscriptionForm } from "@/components/InscriptionForm";
import { Orientation } from "@/components/Orientation";

// Site statique : les paramètres de l'adresse (?formation=…, ?age=…) sont lus dans le navigateur.
export function InscriptionFromUrl({ list }: { list: Formation[] }) {
  const f = useSearchParams().get("formation") ?? undefined;
  return <InscriptionForm key={f ?? ""} list={list} initial={f} />;
}
export function OrientationFromUrl() {
  const age = useSearchParams().get("age");
  return <Orientation key={age ?? ""} initialAge={age ? Number(age) : undefined} />;
}
