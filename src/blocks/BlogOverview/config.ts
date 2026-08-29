import type { Block } from 'payload'

export const BlogOverviewBlock: Block = {
  slug: 'blogOverview',
  interfaceName: 'BlogOverviewBlock',
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: 'Vidensbase', required: true },
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'Brug <em> omkring det ord, der skal være grønt. F.eks.: Nyheder & <em>artikler</em>' }
    },
    { name: 'lede', type: 'textarea', required: true },
  ],
}
