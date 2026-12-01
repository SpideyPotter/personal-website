import {PageHeader} from '@/components/page-header'
import {SoftwareCard} from '@/components/software-card'
import {client} from '@/sanity/client'
import {SOFTWARE_PROJECTS_QUERY} from '@/sanity/queries'
import type {SoftwareProject} from '@/sanity/types'

const options = {next: {revalidate: 60}}

export default async function SoftwarePage() {
  const projects = await client.fetch<SoftwareProject[]>(SOFTWARE_PROJECTS_QUERY, {}, options)

  return (
    <div className="w-full">
      <PageHeader
        title="Software Projects"
        subtitle="Products and experiments I built, plus the original idea and why I decided to build each one."
      />
      {projects.length === 0 ? (
        <p className="text-sm text-zinc-600">
          No software projects yet. Add one in Sanity Studio under &quot;Software Project&quot;.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <SoftwareCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}

