import Image from "next/image";
import type { Project } from "@/data/types";
import { HitlVaultVisual } from "./visuals/HitlVaultVisual";
import { RagBookVisual } from "./visuals/RagBookVisual";
import { SupportAgentVisual } from "./visuals/SupportAgentVisual";
import { TicketDashboardVisual } from "./visuals/TicketDashboardVisual";
import { TodoChatVisual } from "./visuals/TodoChatVisual";

const visuals = {
  "support-agent": SupportAgentVisual,
  "hitl-vault": HitlVaultVisual,
  "ticket-dashboard": TicketDashboardVisual,
  "todo-chat": TodoChatVisual,
  "rag-book": RagBookVisual,
} as const;

/** Browser-window mock. Shows project.screenshot when set, otherwise the illustration. */
export function ProjectVisual({ project }: { project: Project }) {
  const Illustration = visuals[project.visual];
  return (
    <div className="overflow-hidden rounded-[10px] border-2 border-ink bg-white">
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-paper px-2.5 py-2">
        <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-coral" />
        <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-yellow" />
        <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-green" />
        <span className="ml-2 min-w-0 truncate rounded-full border border-[#C9C2B3] bg-white px-2.5 py-0.5 text-[10px] text-photo-text">
          {project.browserUrl}
        </span>
      </div>
      {project.screenshot ? (
        <div className="relative min-h-[290px] bg-[#FDFCF9]">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            sizes="(min-width: 768px) 420px, 90vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div role="img" aria-label={`Illustration: ${project.title}`} className="@container min-h-[290px] bg-[#FDFCF9] p-3.5">
          <Illustration />
        </div>
      )}
    </div>
  );
}
