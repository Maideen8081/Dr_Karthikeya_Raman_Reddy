import { Activity, Building2, CalendarDays, Languages, ScanLine, Star, type LucideIcon } from "lucide-react";
import { CareIcon } from "./CareIcon";
import { achievements, type Achievement } from "@/data/home";

const icons: Record<Achievement["icon"], LucideIcon> = {
  procedures: Activity,
  reviews: Star,
  experience: CalendarDays,
  endoscopy: ScanLine,
  hospitals: Building2,
  languages: Languages,
};

/** Achievement figures overlapping the bottom of the hero. Only confirmed figures (non-null) are shown. */
export function CareCards() {
  const shown = achievements.filter((a) => a.value !== null).slice(0, 4);

  return (
    <div className="care-overview">
      <section aria-label="At a glance">
        <ul>
          {shown.map(({ id, value, label, detail, icon }) => {
            const Icon = icons[icon];
            return (
              <li key={id}>
                <span>{icon === "endoscopy" ? <CareIcon index={5} /> : <Icon size={36} aria-hidden="true" />}</span>
                <div>
                  <p className="type-figure font-display lining-nums">{value}</p>
                  <h2 className="type-care-title">{label}</h2>
                  <p className={icon === "languages" ? "type-languages" : "sr-only"}>{detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
