import { contact } from "@/data/contact";
import type { Project } from "@/data/types";
import { Chip } from "@/components/ui/Chip";
import { ProjectVisual } from "./ProjectVisual";

const linkBase =
  "inline-flex min-h-11 items-center rounded-lg border-2 border-ink px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-ink no-underline shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** One "page" of the Selected Work book. Pure server component. */
export function ProjectCard({ project }: { project: Project }) {
  const github = project.githubUrl || contact.github;
  return (
    <article className="box-border flex w-full flex-wrap gap-[26px] rounded-xl border-2 border-ink bg-card p-4 shadow-hard-xl md:p-[26px]">
      <div className="min-w-0 flex-[1_1_360px]">
        <ProjectVisual project={project} />
      </div>

      <div className="min-w-0 flex-[1_1_340px]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="box-border flex size-[34px] items-center justify-center rounded-full border-2 border-ink bg-green text-xs font-extrabold">
            {project.number}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-muted">
            {project.category}
          </span>
          <Chip shape="pill" size="xs" color={project.badge.color}>
            {project.badge.label}
          </Chip>
        </div>
        <h3 className="mb-1.5 mt-2.5 break-words font-display text-[32px] font-normal uppercase leading-none md:text-[40px]">
          {project.title}
        </h3>
        <p className="mb-3.5 mt-0 text-[15px] leading-[1.55] text-body">{project.summary}</p>
        <ul className="mb-3.5 flex list-none flex-col gap-2 p-0 text-[13.5px] leading-[1.45]">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-1 size-2.5 shrink-0 rounded-full border-[1.5px] border-ink bg-green" />
              <span className="min-w-0">{h}</span>
            </li>
          ))}
        </ul>
        {project.nextUp && (
          <p className="mb-3.5 mt-0 rounded-md border-[1.5px] border-dashed border-ink bg-white px-2.5 py-2 text-[13px] leading-[1.45]">
            <b>Next up:</b> {project.nextUp}
          </p>
        )}
        <ul className="mb-4 flex list-none flex-wrap gap-1.5 p-0">
          {project.stack.map((s) => (
            <li key={s}>
              <span className="inline-block rounded border-[1.5px] border-ink bg-white px-2 py-0.5 text-[11px] font-bold">
                {s}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}: view on GitHub`}
              className={`${linkBase} bg-coral`}
            >
              View on GitHub ↗
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}: live demo`}
              className={`${linkBase} bg-white`}
            >
              Live demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
