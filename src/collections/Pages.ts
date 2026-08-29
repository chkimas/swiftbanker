import type { CollectionConfig } from 'payload'
import { BlogOverviewBlock } from '@/blocks/BlogOverview/config'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Used in the URL, e.g. "home"',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [BlogOverviewBlock],
      required: true,
    },
  ],
}
