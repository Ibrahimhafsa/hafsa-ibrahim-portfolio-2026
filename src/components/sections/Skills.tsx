import { skills } from "@/data/skills";
import { bgClass } from "@/lib/cn";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1320px] px-6 pb-20 pt-16 md:pb-24"
    >
      <h2
        id="skills-heading"
        className="mb-6 mt-0 font-display text-[clamp(40px,5vw,56px)] font-normal uppercase leading-none"
      >
        Tools I reach for
      </h2>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-[18px] p-0">
        {skills.map((g) => (
          <li
            key={g.id}
            className={`rounded-lg border-2 border-ink p-[18px] shadow-hard ${bgClass[g.color]}`}
          >
            <h3 className="mb-2 mt-0 text-[13px] font-extrabold tracking-wide">{g.label}</h3>
            <p className="m-0 text-sm leading-relaxed">{g.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
