import Image from 'next/image'
import Link from 'next/link'
import {urlForImage} from '@/sanity/image'
import type {SoftwareProject} from '@/sanity/types'
import {TagPill} from './tag-pill'

export function SoftwareCard({project}: {project: SoftwareProject}) {
  const imageUrl = project.coverImage ? urlForImage(project.coverImage).width(1000).height(600).url() : null

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      {imageUrl ? (
        <div className="relative mb-4 aspect-video overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
          <Image src={imageUrl} alt={project.title} fill className="object-cover" />
        </div>
      ) : null}

      <h2 className="text-lg font-semibold text-zinc-900">{project.title}</h2>
      <p className="mt-2 text-sm text-zinc-600">{project.summary}</p>

      {project.idea ? (
        <p className="mt-3 text-sm text-zinc-700">
          <span className="font-medium">Idea:</span> {project.idea}
        </p>
      ) : null}
      {project.whyBuilt ? (
        <p className="mt-2 text-sm text-zinc-700">
          <span className="font-medium">Why I built it:</span> {project.whyBuilt}
        </p>
      ) : null}

      {project.techStack?.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.techStack.map((item) => (
            <TagPill key={item} label={item} />
          ))}
        </div>
      ) : null}

      <div className="mt-4 flex items-center gap-4 text-sm">
        {project.githubUrl ? (
          <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            GitHub
          </Link>
        ) : null}
        {project.liveUrl ? (
          <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            Live demo
          </Link>
        ) : null}
      </div>
    </article>
  )
}

