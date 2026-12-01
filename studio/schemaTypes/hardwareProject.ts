import {defineField, defineType} from 'sanity'

export const hardwareProject = defineType({
  name: 'hardwareProject',
  title: 'Hardware Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'makerStory',
      title: 'Build story',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Idea', value: 'idea'},
          {title: 'In progress', value: 'in-progress'},
          {title: 'Prototype', value: 'prototype'},
          {title: 'Finished', value: 'finished'},
        ],
      },
      initialValue: 'prototype',
    }),
    defineField({
      name: 'tools',
      title: 'Tools and components',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'images',
      title: 'Project images',
      type: 'array',
      of: [
        defineField({
          name: 'image',
          type: 'image',
          options: {hotspot: true},
        }),
      ],
    }),
    defineField({
      name: 'documentationUrl',
      title: 'Documentation URL',
      type: 'url',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'summary',
      media: 'images.0',
    },
  },
})

