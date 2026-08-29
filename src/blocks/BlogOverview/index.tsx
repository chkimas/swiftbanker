import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { BlogOverviewClient } from '@/blocks/BlogOverview/Component.client'
import type { BlogOverviewBlock as BlogOverviewBlockType } from '@/payload-types'

export const BlogOverviewBlockComponent: React.FC<BlogOverviewBlockType> = async (props) => {
  const payload = await getPayload({ config: configPromise })

  const { docs: categories } = await payload.find({
    collection: 'categories',
    limit: 0,
    sort: 'createdAt',
  })
  const { docs: articles } = await payload.find({ collection: 'articles', limit: 0, depth: 1, sort: 'createdAt' })

  return (
    <div className="blog-overview-wrapper">
      <header className="head">
        <div className="head__inner">
          <span className="eyebrow">{props.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: props.title }} />
          <p className="lede">{props.lede}</p>
        </div>
      </header>

      <BlogOverviewClient articles={articles} categories={categories} />
    </div>
  )
}
