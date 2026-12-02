// Calcul « ouvert / fermé » à partir des horaires structurés de la config (heure de Paris).
import { site } from "@/config/site";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const FR = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const min = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmt = (hhmm: string) => hhmm.replace(/^0/, "").replace(":", "h").replace(/h00$/, "h");

/** Jour (0 = dimanche) et minutes écoulées, à l'heure de Paris. */
export function parisNow(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(d).map(x => [x.type, x.value]));
  return { day: DAYS.indexOf(p.weekday), minutes: Number(p.hour) * 60 + Number(p.minute) };
}

const slotsOf = (day: number) => site.openingHours.filter(h => h.days.includes(DAYS[day])).flatMap(h => h.slots);

export type OpenState = { open: boolean; label: string };

/** « Ouvert · ferme à 19h », « Fermé · ouvre à 14h », « Fermé · ouvre lundi à 9h »… */
export function openState(d = new Date()): OpenState {
  const { day, minutes } = parisNow(d);
  const today = slotsOf(day).sort((a, b) => min(a[0]) - min(b[0]));
  const cur = today.find(([o, c]) => minutes >= min(o) && minutes < min(c));
  if (cur) return { open: true, label: `Ouvert · ferme à ${fmt(cur[1])}` };
  const later = today.find(([o]) => min(o) > minutes);
  if (later && minutes < 12 * 60 && site.appointmentMornings.includes(DAYS[day]) && minutes >= 9 * 60)
    return { open: false, label: `Matin sur rendez-vous · ouvert à ${fmt(later[0])}` };
  if (later) return { open: false, label: `Fermé · ouvre à ${fmt(later[0])}` };
  for (let i = 1; i <= 7; i++) {
    const nd = (day + i) % 7, s = slotsOf(nd).sort((a, b) => min(a[0]) - min(b[0]))[0];
    if (s) return { open: false, label: `Fermé · ouvre ${i === 1 ? "demain" : FR[nd]} à ${fmt(s[0])}` };
  }
  return { open: false, label: "Fermé" };
}
