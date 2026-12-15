import { profile } from "@/data/profile";
import { bgClass, cn } from "@/lib/cn";
import { Chip } from "@/components/ui/Chip";
import { Polaroid } from "@/components/ui/Polaroid";

const { about, stats } = profile;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-10 px-6 pb-10 pt-6"
    >
      <Polaroid
        photo={about.photo}
        placeholder="Your photo here"
        tape="sky"
        rotate={-4}
        className="w-[220px] md:w-[260px]"
      />

      <div className="box-border w-full min-w-0 max-w-[540px] flex-[1_1_420px] rounded-md border-2 border-ink bg-white px-5 pb-7 pt-[18px] shadow-hard-lg md:px-8">
        <div aria-hidden="true" className="mb-4 flex justify-between">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="size-3 rounded-full border-2 border-ink" />
          ))}
        </div>
        <h2
          id="about-heading"
          className="mb-3 mt-0 font-display text-[32px] font-normal uppercase tracking-[1px] md:text-[40px]"
        >
          {about.heading}
        </h2>
        {about.paragraphs.map((p, i) => (
          <p
            key={i}
            className={cn(
              "mt-0 text-sm leading-[1.65] text-body md:text-[15px]",
              i === 0 ? "mb-3" : "mb-4",
            )}
          >
            {p}
          </p>
        ))}
        <div className="flex flex-wrap gap-2">
          {about.chips.map((c) => (
            <Chip key={c.label} color={c.color}>
              {c.label}
            </Chip>
          ))}
        </div>
        <p className="mb-0 mt-4 font-hand text-[22px] font-bold">{about.nowLine}</p>
      </div>

      <ul className="m-0 flex w-[220px] list-none flex-col gap-4 p-0">
        {stats.map((s) => (
          <li
            key={s.value}
            className={cn(
              "border-2 border-ink px-4 py-3.5 shadow-hard-md",
              bgClass[s.color],
            )}
            style={{ transform: `rotate(${s.rotate}deg)` }}
          >
            <p className="m-0 font-display text-[34px]">{s.value}</p>
            <p className="mb-0 mt-0.5 text-[13px] font-semibold leading-snug">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
