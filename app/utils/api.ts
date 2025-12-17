import type { BookFilters, OpenLibrarySearchResponse } from '~/types/api'

function escapeSolrValue(value: string): string {
  // Basic escaping for Solr special chars in quoted strings
  return value.replace(/([+\-!(){}\[\]^"~*?:\\/])/g, '\\$1')
}

export function buildSolrQuery(filters: Pick<BookFilters, 'title' | 'author' | 'year'>): string {
  const parts: string[] = []

  const title = filters.title?.trim()
  const author = filters.author?.trim()
  const year = filters.year?.trim()

  if (title) parts.push(`title:"${escapeSolrValue(title)}"`)
  if (author) parts.push(`author:"${escapeSolrValue(author)}"`)

  if (year && /^\d{3,4}$/.test(year)) {
    parts.push(`first_publish_year:${year}`)
  }

  return parts.join(' AND ')
}

export function buildSearchUrl(filters: BookFilters): string {
  const q = buildSolrQuery(filters)

  const url = new URL('https://openlibrary.org/search.json')
  url.searchParams.set('q', q)
  url.searchParams.set('page', String(filters.page))
  url.searchParams.set('limit', String(filters.limit))

  // Ask explicitly for the fields we use in the UI (Open Library recommends using `fields`)
  url.searchParams.set('fields', 'key,title,author_name,first_publish_year,cover_i')

  if (filters.sort) url.searchParams.set('sort', filters.sort)
  if (filters.lang) url.searchParams.set('lang', filters.lang)

  return url.toString()
}

export function normalizeNumFound(data: OpenLibrarySearchResponse): number {
  return (data.numFound ?? data.num_found ?? 0) || 0
}
