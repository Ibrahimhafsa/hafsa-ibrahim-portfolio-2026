import type { SketchbookProject } from "@/data/types";
import { Chip } from "@/components/ui/Chip";

const link =
  "inline-flex min-h-11 items-center text-xs font-extrabold text-ink hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function SketchbookCard({ project }: { project: SketchbookProject }) {
  return (
    <div
      className="flex flex-col gap-1.5 rounded-[10px] border-2 border-ink bg-paper p-3.5 shadow-hard"
      style={{ transform: `rotate(${project.rotate}deg)` }}
    >
      <Chip
        shape="pill"
        size="xs"
        color={project.color}
        className="self-start uppercase tracking-[0.5px]"
      >
        {project.category}
      </Chip>
      <p className="m-0 break-words font-display text-[22px] uppercase leading-[1.05]">{project.title}</p>
      <p className="m-0 text-[12.5px] leading-normal text-body">{project.description}</p>
      {(project.liveUrl || project.githubUrl) && (
        <div className="mt-auto flex gap-4">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: live site`} className={link}>
              Live ↗
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: GitHub repository`} className={link}>
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}
