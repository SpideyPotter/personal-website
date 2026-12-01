import {defineQuery} from 'next-sanity'

export const SOFTWARE_PROJECTS_QUERY = defineQuery(`
  *[_type == "softwareProject"] | order(featured desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    idea,
    whyBuilt,
    techStack,
    githubUrl,
    liveUrl,
    featured,
    coverImage
  }
`)

export const HARDWARE_PROJECTS_QUERY = defineQuery(`
  *[_type == "hardwareProject"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    makerStory,
    status,
    tools,
    documentationUrl,
    images
  }
`)

