import Image from 'next/image'
import Link from 'next/link'
import {urlForImage} from '@/sanity/image'
import type {HardwareProject} from '@/sanity/types'
import {TagPill} from './tag-pill'

export function HardwareCard({project}: {project: HardwareProject}) {
  const imageSource = project.images?.[0]
  const imageUrl = imageSource ? urlForImage(imageSource).width(1000).height(600).url() : null

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      {imageUrl ? (
        <div className="relative mb-4 aspect-video overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
          <Image src={imageUrl} alt={project.title} fill className="object-cover" />
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-zinc-900">{project.title}</h2>
        {project.status ? (
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs uppercase tracking-wide text-zinc-600">
            {project.status}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm text-zinc-600">{project.summary}</p>

      {project.makerStory ? <p className="mt-3 text-sm text-zinc-700">{project.makerStory}</p> : null}

      {project.tools?.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <TagPill key={tool} label={tool} />
          ))}
        </div>
      ) : null}

      {project.documentationUrl ? (
        <div className="mt-4 text-sm">
          <Link href={project.documentationUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            Build log
          </Link>
        </div>
      ) : null}
    </article>
  )
}

