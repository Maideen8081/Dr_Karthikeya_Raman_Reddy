import type { Location } from "@/types";

/** Groups consecutive days with the same time: "Monday–Saturday, 10:00 AM – 4:00 PM", "Sunday, Closed". */
export function hoursSummary(hours: Location["hours"]): string[] {
  const groups: { first: string; last: string; time: string }[] = [];
  for (const h of hours) {
    const prev = groups.at(-1);
    if (prev && prev.time === h.time) prev.last = h.day;
    else groups.push({ first: h.day, last: h.day, time: h.time });
  }
  return groups.map((g) => `${g.first === g.last ? g.first : `${g.first}–${g.last}`}, ${g.time}`);
}
