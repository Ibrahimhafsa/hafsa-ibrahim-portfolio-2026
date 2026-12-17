import type { CSSProperties } from "react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Laptop } from "@/components/stickers/Laptop";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-[1320px] px-6 pb-6 pt-14"
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <SectionHeading
          id="experience-heading"
          before="Where I’ve "
          highlight="worked"
          rotate={-2}
        />
        <Laptop
          variant="work"
          width={110}
          height={88}
          className="sticker animate-float hidden md:block"
          style={{ "--r": "6deg" } as CSSProperties}
        />
      </div>
      <ol className="m-0 list-none border-t-2 border-ink p-0">
        {experience.map((e) => (
          <li
            key={e.id}
            className="flex flex-wrap gap-x-8 gap-y-3 border-b-[1.5px] border-dashed border-dash py-[22px]"
          >
            <div className="md:flex-[0_0_170px]">
              <span className="inline-block rounded-[4px] border-[1.5px] border-ink bg-white px-2 py-[3px] text-[11px] font-bold">
                {e.period}
              </span>
            </div>
            <div className="min-w-0 flex-[1_1_260px]">
              <h3 className="m-0 text-base font-extrabold">{e.role}</h3>
              <p className="mx-0 mb-0 mt-0.5 font-hand text-[22px] font-bold text-green-dark">
                {e.company}
              </p>
            </div>
            <p className="m-0 max-w-[68ch] flex-[1_1_380px] text-sm leading-relaxed text-body">
              {e.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
