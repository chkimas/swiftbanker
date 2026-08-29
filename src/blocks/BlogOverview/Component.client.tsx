'use client'

import React, { useState, useMemo } from 'react'
import type { Article, Category } from '@/payload-types'

// Type guard to check if the value is a populated Category object
const isCategory = (value: number | Category | null | undefined): value is Category => {
  return typeof value === 'object' && value !== null && 'title' in value
}

export const BlogOverviewClient = ({
  articles,
  categories,
}: {
  articles: Article[]
  categories: Category[]
}) => {
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState('Alle')
  const [sort, setSort] = useState('new')
  const [perPage, setPerPage] = useState(30)
  const [page, setPage] = useState(1)

  const filteredArticles = useMemo(() => {
    let list = [...articles]

    if (activeCat !== 'Alle') {
      list = list.filter((a) => {
        if (isCategory(a.category)) {
          return a.category.title === activeCat
        }
        return false
      })
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((a) => {
        const catTitle = isCategory(a.category) ? a.category.title.toLowerCase() : ''
        return a.title.toLowerCase().includes(q) || catTitle.includes(q)
      })
    }

    switch (sort) {
      case 'old':
        list.sort((a, b) => new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime())
        break
      case 'az':
        list.sort((a, b) => a.title.localeCompare(b.title, 'da'))
        break
      case 'pop':
        list.sort((a, b) => b.views - a.views)
        break
      default:
        list.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    }
    return list
  }, [articles, activeCat, query, sort])

  const total = filteredArticles.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const safePage = Math.min(page, pages)
  const start = (page - 1) * perPage
  const pageItems = filteredArticles.slice(start, start + perPage)

  const fmtDate = (d: string | Date) =>
    new Date(d).toLocaleDateString('da-DK', { day: 'numeric', month: 'short', year: 'numeric' })
  const fmtViews = (n: number) =>
    n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : String(n)

  return (
    <>
      <div className="toolbar">
        <div className="toolbar__inner">
          <div className="toolbar__row">
            <label className="search">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                placeholder="Søg i artikler…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage(1)
                }}
              />
            </label>
            <div className="select-wrap">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value)
                  setPage(1)
                }}
              >
                <option value="new">Nyeste først</option>
                <option value="old">Ældste først</option>
                <option value="az">Titel A–Å</option>
                <option value="pop">Mest læst</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
            <div className="select-wrap">
              <select
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value))
                  setPage(1)
                }}
              >
                <option value="20">20 pr. side</option>
                <option value="30">30 pr. side</option>
                <option value="40">40 pr. side</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
          <div className="toolbar__row">
            <div className="chips">
              <button
                className="chip"
                aria-pressed={activeCat === 'Alle'}
                onClick={() => {
                  setActiveCat('Alle')
                  setPage(1)
                }}
              >
                Alle <span className="c">{articles.length}</span>
              </button>
              {categories.map((c) => {
                const count = articles.filter(
                  (a) => isCategory(a.category) && a.category.id === c.id,
                ).length
                return (
                  <button
                    key={c.id}
                    className="chip"
                    aria-pressed={activeCat === c.title}
                    onClick={() => {
                      setActiveCat(c.title)
                      setPage(1)
                    }}
                  >
                    {c.title} <span className="c">{count}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <main className="results">
        <div className="results__meta">
          <div className="results__count">
            {total === 0 ? (
              'Ingen artikler matcher din søgning'
            ) : (
              <>
                Viser{' '}
                <b>
                  {start + 1}–{Math.min(start + pageItems.length, total)}
                </b>{' '}
                af <b>{total}</b> artikler
              </>
            )}
          </div>
        </div>

        <div className="grid">
          {total === 0 ? (
            <div className="empty">
              <h3>Ingen resultater</h3>
              <p>Prøv et andet søgeord eller vælg en anden kategori.</p>
            </div>
          ) : (
            pageItems.map((a) => (
              <a key={a.id} className="acard" href={`#artikel-${a.id}`}>
                <span className="acard__cat">
                  {isCategory(a.category) ? a.category.title : 'Ukategoriseret'}
                </span>
                <h3 className="acard__title">{a.title}</h3>
                <p className="acard__excerpt">{a.excerpt}</p>
                <div className="acard__meta">
                  <span>{fmtDate(a.publishDate)}</span>
                  <span className="dot"></span>
                  <span>{a.readTimeMin} min</span>
                  <span className="views">
                    {' '}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    {fmtViews(a.views)}
                  </span>
                </div>
              </a>
            ))
          )}
        </div>

        {pages > 1 && (
          <nav className="pager" aria-label="Sidenavigation">
            {/* Previous button */}
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              aria-label="Forrige side"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {/* Numbered pages with ellipsis */}
            {(() => {
              const items: (number | '…')[] = []
              items.push(1)
              if (safePage > 3) items.push('…')
              for (let p = Math.max(2, safePage - 1); p <= Math.min(pages - 1, safePage + 1); p++)
                items.push(p)
              if (safePage < pages - 2) items.push('…')
              if (pages > 1) items.push(pages)

              return items.map((item, idx) =>
                item === '…' ? (
                  <span key={`gap-${idx}`} className="gap">
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setPage(item)}
                    aria-current={item === safePage}
                    className={item === safePage ? 'current' : ''}
                  >
                    {item}
                  </button>
                ),
              )
            })()}

            {/* Next button */}
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={safePage === pages}
              aria-label="Næste side"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </nav>
        )}
      </main>
    </>
  )
}
