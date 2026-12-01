import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { getSoftwareProjects } from "@/lib/cms";

export const metadata = {
  title: "Software Projects · Ravindra Reddy",
};

export default async function SoftwarePage() {
  const projects = await getSoftwareProjects();

  return (
    <div className="flex w-full flex-col gap-6">
      <PageHeader
        title="Software projects"
        subtitle="Selected web apps, tools, and experiments I’ve worked on."
      />

      {projects.length === 0 ? (
        <p className="text-sm text-zinc-600">
          No software projects found yet. Configure your CMS connection to start
          populating this page.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

