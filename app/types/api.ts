export type BookFilters = {
  title: string
  author: string
  year: string
  lang: string
  sort: '' | 'new' | 'old' | 'random' | 'key'
  page: number
  limit: number
}

export type OpenLibraryDoc = {
  key: string
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
}

export type OpenLibrarySearchResponse = {
  numFound?: number
  num_found?: number
  start?: number
  docs: OpenLibraryDoc[]
}
