import {HardwareCard} from '@/components/hardware-card'
import {PageHeader} from '@/components/page-header'
import {client} from '@/sanity/client'
import {HARDWARE_PROJECTS_QUERY} from '@/sanity/queries'
import type {HardwareProject} from '@/sanity/types'

const options = {next: {revalidate: 60}}

export default async function MakersPage() {
  const projects = await client.fetch<HardwareProject[]>(HARDWARE_PROJECTS_QUERY, {}, options)

  return (
    <div className="w-full">
      <PageHeader
        title="Makers Profile"
        subtitle="Hardware projects with images, components, tooling, and build notes."
      />
      <p className="mb-6 max-w-2xl text-sm text-zinc-600">
        I build hardware the same way I build software: start from a problem, test quickly,
        iterate on prototypes, then document what worked and what did not.
      </p>
      {projects.length === 0 ? (
        <p className="text-sm text-zinc-600">
          No hardware projects yet. Add one in Sanity Studio under &quot;Hardware Project&quot;.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <HardwareCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}

