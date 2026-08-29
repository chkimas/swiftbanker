import type { CollectionConfig } from 'payload'

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', required: true },
    { name: 'excerpt', type: 'textarea', required: true },
    { name: 'readTimeMin', type: 'number', required: true, defaultValue: 5 },
    { name: 'views', type: 'number', required: true, defaultValue: 0 },
    {
      name: 'publishDate',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
  ],
}
