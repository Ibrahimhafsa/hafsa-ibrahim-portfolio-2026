import { profile } from "@/data/profile";
import { bgClass } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcons } from "@/components/stickers/ServiceIcons";

export function WhatIDo() {
  return (
    <section
      aria-labelledby="what-heading"
      className="mx-auto max-w-[1320px] px-6 pb-10 pt-16 md:pt-[88px]"
    >
      <SectionHeading
        id="what-heading"
        before="What I "
        highlight="do"
        rotate={-3}
        className="mb-8"
      />
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-[18px] p-0">
        {profile.services.map((s) => (
          <li
            key={s.id}
            className={`rounded-[10px] border-2 border-ink p-5 shadow-hard ${bgClass[s.color]}`}
            style={{ transform: `rotate(${s.rotate}deg)` }}
          >
            <ServiceIcons icon={s.icon} />
            <h3 className="mb-1.5 mt-3 font-display text-[22px] font-normal uppercase">
              {s.title}
            </h3>
            <p className="m-0 text-[13px] leading-normal">{s.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
