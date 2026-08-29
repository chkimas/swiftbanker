import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { BlogOverviewBlockComponent } from '@/blocks/BlogOverview'
import { notFound } from 'next/navigation'

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })

  let page
  try {
    const { docs } = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      limit: 1,
    })
    page = docs[0]
  } catch (error) {
    console.error('Failed to fetch homepage:', error)
    return <div>Could not load page.</div>
  }

  if (!page) return notFound()

  return (
    <main>
      {page.layout?.map((block, index) => {
        if (block.blockType === 'blogOverview') {
          return <BlogOverviewBlockComponent key={index} {...block} />
        }
        return null
      })}
    </main>
  )
}
