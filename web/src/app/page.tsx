import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export default function Home() {
  return (
    <div className="flex w-full flex-col gap-10 py-4 sm:py-8">
      <section className="max-w-2xl space-y-4">
        <PageHeader
          title="Hi, I’m Ravindra."
          subtitle="I build software and hardware projects. This site is where I share what I make and why I made it."
        />
        <p className="text-sm text-zinc-600">
          Explore my software builds, idea notes, and motivation behind each project.
          I also share hardware projects in my makers profile, including components,
          build photos, and project status.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/software" className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <h2 className="text-lg font-semibold text-zinc-900">Software projects</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Web apps, tools, and the story behind each idea.
          </p>
        </Link>
        <Link href="/makers" className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <h2 className="text-lg font-semibold text-zinc-900">Makers profile</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Hardware builds, prototypes, components, and progress logs.
          </p>
        </Link>
      </section>
    </div>
  );
}
