import type { AccentColor, EducationKind } from "@/data/types";
import { education } from "@/data/education";
import { bgClass, cn } from "@/lib/cn";
import { Chip } from "@/components/ui/Chip";
import { Badge } from "@/components/stickers/Badge";

// Rotation and tape per card kind (not in the data file; copied from the reference).
const look: Record<EducationKind, { rotate: number; tape: AccentColor; tapeSide: string; tapeRotate: number }> = {
  track: { rotate: 1, tape: "mint", tapeSide: "right-6", tapeRotate: 5 },
  degree: { rotate: -1, tape: "pink", tapeSide: "left-6", tapeRotate: -4 },
  leadership: { rotate: 1.5, tape: "yellow", tapeSide: "", tapeRotate: 0 },
};

export function Education() {
  return (
    <section
      aria-labelledby="education-heading"
      className="mx-auto max-w-[1320px] px-6 pb-6 pt-14"
    >
      <h2
        id="education-heading"
        className="mb-8 mt-0 font-display text-[clamp(44px,6vw,68px)] font-normal uppercase leading-none"
      >
        Learning &amp; leadership
      </h2>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7 p-0">
        {education.map((e) => {
          const l = look[e.kind];
          return (
            <li
              key={e.id}
              className={cn(
                "relative rounded-md border-2 border-ink p-[26px]",
                e.dark
                  ? "bg-ink text-paper shadow-[5px_5px_0_#FFC72C]"
                  : "bg-white bg-[linear-gradient(#E3EEFF_1px,transparent_1px)] bg-[length:100%_26px] shadow-[5px_5px_0_#141414]",
              )}
              style={{ transform: `rotate(${l.rotate}deg)` }}
            >
              {e.dark ? (
                <Badge
                  className="sticker animate-wiggle absolute -right-4 -top-[22px]"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className={cn("absolute -top-3 h-[22px] w-20 opacity-90", l.tapeSide, bgClass[l.tape])}
                  style={{ transform: `rotate(${l.tapeRotate}deg)` }}
                />
              )}
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={cn(
                    "m-0 text-[11px] font-extrabold tracking-[1.5px]",
                    e.dark && "text-yellow",
                  )}
                >
                  {e.eyebrow}
                </p>
                {e.status && (
                  <span className="animate-blink rounded-full border-[1.5px] border-ink bg-yellow px-2 py-px text-[10px] font-extrabold text-ink">
                    {e.status}
                  </span>
                )}
              </div>
              <h3 className="mb-1 mt-1.5 font-display text-[28px] font-normal uppercase leading-[1.05]">
                {e.title}
              </h3>
              <p
                className={cn(
                  "mb-3 mt-0 font-hand text-[22px] font-bold",
                  e.dark && "text-mint",
                )}
              >
                {e.institution}
              </p>
              {e.tags && (
                <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                  {e.tags.map((t) => (
                    <li key={t.label}>
                      <Chip color={t.color}>{t.label}</Chip>
                    </li>
                  ))}
                </ul>
              )}
              {e.description && (
                <p className="m-0 max-w-[60ch] text-sm leading-[1.55]">{e.description}</p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
