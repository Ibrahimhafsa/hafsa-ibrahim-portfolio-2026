import { projects, sketchbook } from "@/data/projects";
import { HazardStripe } from "@/components/ui/HazardStripe";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Road, RoadSvg } from "@/components/work/Road";
import { SketchbookCard } from "@/components/work/SketchbookCard";
import { WorkCarousel } from "@/components/work/WorkCarousel";
import { WorkStage } from "@/components/work/WorkStage";

function WorkHeading() {
  return (
    <h2 className="heading-shadow-pink m-0 pt-6 font-display text-[clamp(56px,7.5vw,104px)] font-normal uppercase leading-[0.9] tracking-[1px] text-ink">
      Selected{" "}
      <span className="inline-block -rotate-2 border-[3px] border-ink bg-paper px-3.5 pb-1 shadow-[5px_5px_0_#141414] [text-shadow:none]">
        work
      </span>
    </h2>
  );
}

const titles = projects.map((p) => p.title);

/**
 * Two layouts, chosen with CSS only (no hydration flash):
 * - pinned scroll-linked stage: md and up, window at least 650px tall, motion allowed
 * - carousel: everything else (mobile, short windows, prefers-reduced-motion)
 */
export function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work" className="relative bg-yellow pb-[88px]">
      <HazardStripe edge="bottom" />

      {/* Carousel layout */}
      <div className="block md:tall:hidden motion-reduce:block!">
        <div className="mx-auto max-w-[1320px] px-6 pt-[6px]">
          <WorkHeading />
        </div>
        <div className="mt-8 md:mt-12">
          <Road />
        </div>
        <div className="mx-auto mt-6 max-w-[1320px] px-6">
          <WorkCarousel titles={titles}>
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </WorkCarousel>
        </div>
      </div>

      {/* Pinned stage layout */}
      <div className="hidden md:tall:block motion-reduce:hidden!">
        <WorkStage
          titles={titles}
          heading={<WorkHeading />}
          road={<RoadSvg />}
        >
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </WorkStage>
      </div>

      <div className="mx-auto mt-12 max-w-[1320px] px-6">
        <h3 className="mb-4 mt-0 font-hand text-[26px] font-bold">more from the sketchbook ↓</h3>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4 p-0">
          {sketchbook.map((s) => (
            <li key={s.id} className="flex flex-col [&>div]:flex-1">
              <SketchbookCard project={s} />
            </li>
          ))}
        </ul>
      </div>

      <HazardStripe edge="top" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
