import { projects, sketchbook } from "@/data/projects";
import { HazardStripe } from "@/components/ui/HazardStripe";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Road } from "@/components/work/Road";
import { SketchbookCard } from "@/components/work/SketchbookCard";
import { WorkCarousel } from "@/components/work/WorkCarousel";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="relative bg-yellow pb-[88px]">
      <HazardStripe edge="bottom" />

      <div className="mx-auto max-w-[1320px] px-6">
        <h2
          id="work-heading"
          className="heading-shadow-pink m-0 pt-[30px] font-display text-[clamp(56px,7.5vw,104px)] font-normal uppercase leading-[0.9] tracking-[1px] text-ink"
        >
          Selected{" "}
          <span className="inline-block -rotate-2 border-[3px] border-ink bg-paper px-3.5 pb-1 shadow-[5px_5px_0_#141414] [text-shadow:none]">
            work
          </span>
        </h2>
      </div>

      <div className="mt-8 md:mt-12">
        <Road />
      </div>

      <div className="mx-auto mt-6 max-w-[1320px] px-6">
        <WorkCarousel titles={projects.map((p) => p.title)}>
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </WorkCarousel>

        <div className="mt-12">
          <h3 className="mb-4 mt-0 font-hand text-[26px] font-bold">more from the sketchbook ↓</h3>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4 p-0">
            {sketchbook.map((s) => (
              <li key={s.id} className="flex flex-col [&>div]:flex-1">
                <SketchbookCard project={s} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <HazardStripe edge="top" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
