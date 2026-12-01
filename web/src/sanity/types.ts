export type SoftwareProject = {
  _id: string
  title: string
  slug?: string
  summary: string
  idea?: string
  whyBuilt?: string
  techStack?: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
  coverImage?: unknown
}

export type HardwareProject = {
  _id: string
  title: string
  slug?: string
  summary: string
  makerStory?: string
  status?: string
  tools?: string[]
  documentationUrl?: string
  images?: unknown[]
}

