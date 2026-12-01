import Link from "next/link";
import type { HardwareProject, SoftwareProject } from "@/lib/cms";
import { TagPill } from "./TagPill";

type ProjectCardProps = {
  project: SoftwareProject | HardwareProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isSoftware = project.type === "software";

  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">
          {project.title}
        </h2>
        {project.description ? (
          <p className="text-sm text-zinc-600 line-clamp-3">
            {project.description}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {isSoftware && project.techStack
            ? project.techStack.map((tag) => (
                <TagPill key={tag} label={tag} />
              ))
            : null}
          {!isSoftware && project.tools
            ? project.tools.map((tool) => <TagPill key={tool} label={tool} />)
            : null}
          {project.tags
            ? project.tags.map((tag) => <TagPill key={tag} label={tag} />)
            : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
        {isSoftware && "githubUrl" in project && project.githubUrl ? (
          <Link
            href={project.githubUrl}
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </Link>
        ) : null}
        {isSoftware && "liveUrl" in project && project.liveUrl ? (
          <Link
            href={project.liveUrl}
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Live demo
          </Link>
        ) : null}
        {!isSoftware &&
        "documentationUrl" in project &&
        project.documentationUrl ? (
          <Link
            href={project.documentationUrl}
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Build log
          </Link>
        ) : null}
        {"status" in project && project.status ? (
          <span className="rounded-full bg-zinc-50 px-2 py-0.5 text-[10px] uppercase tracking-wide">
            {project.status}
          </span>
        ) : null}
      </div>
    </article>
  );
}

