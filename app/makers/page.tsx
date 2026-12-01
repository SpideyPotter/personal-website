import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { getHardwareProjects } from "@/lib/cms";

export const metadata = {
  title: "Makers Profile · Ravindra Reddy",
};

export default async function MakersPage() {
  const projects = await getHardwareProjects();

  return (
    <div className="flex w-full flex-col gap-6">
      <PageHeader
        title="Makers profile"
        subtitle="Hardware projects, electronics experiments, and physical builds."
      />

      <section className="max-w-2xl space-y-3 text-sm text-zinc-600">
        <p>
          I enjoy designing small devices that live on my desk: clocks, status
          lights, and tools that make my workflow a bit nicer. Most projects
          combine microcontrollers, PCBs, and 3D-printed parts.
        </p>
        <p>
          Below are some of the builds I&apos;ve shipped. Some are finished,
          others are still very much in prototype mode.
        </p>
      </section>

      {projects.length === 0 ? (
        <p className="text-sm text-zinc-600">
          No makers projects found yet. Configure your CMS connection to start
          populating this page.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <div key={project.id} className="flex flex-col gap-3">
              {project.media && project.media[0] ? (
                <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                  <Image
                    src={project.media[0]}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : null}
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

