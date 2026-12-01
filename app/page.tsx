import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function Home() {
  return (
    <div className="flex w-full flex-col gap-10 py-4 sm:py-8">
      <section className="max-w-2xl space-y-4">
        <PageHeader
          title="Hi, I’m Ravindra."
          subtitle="I build software and hardware projects — this site collects the things I’m most proud of."
        />
        <p className="text-sm text-zinc-600">
          By day I write code, and in my spare time I tinker with electronics,
          microcontrollers, and 3D-printed builds. Explore my{" "}
          <Link
            href="/software"
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            software projects
          </Link>{" "}
          or dive into my{" "}
          <Link
            href="/makers"
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            makers profile
          </Link>
          .
        </p>
      </section>

      <section className="grid gap-4 text-sm text-zinc-600 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <h2 className="mb-1 text-sm font-semibold text-zinc-900">
            Software
          </h2>
          <p className="mb-3 text-xs text-zinc-600">
            Production-ready web apps, tools, and experiments.
          </p>
          <Link
            href="/software"
            className="text-xs font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            View software projects →
          </Link>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <h2 className="mb-1 text-sm font-semibold text-zinc-900">Makers</h2>
          <p className="mb-3 text-xs text-zinc-600">
            Hardware builds, electronics, and physical prototypes.
          </p>
          <Link
            href="/makers"
            className="text-xs font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            View makers profile →
          </Link>
        </div>
      </section>
    </div>
  );
}
