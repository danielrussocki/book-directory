import type { BookFilters, OpenLibraryDoc, OpenLibrarySearchResponse } from '~/types/api'
import { buildSearchUrl, normalizeNumFound } from '~/utils/api'

const DEFAULT_FILTERS: BookFilters = {
  title: '',
  author: '',
  year: '',
  lang: '',
  sort: '',
  page: 1,
  limit: 20,
}

type BooksState = {
  filters: BookFilters
  results: OpenLibraryDoc[]
  numFound: number
  loading: boolean
  error: string | null
  lastRequestKey: string | null
}

function requestKey(f: BookFilters): string {
  return JSON.stringify({
    title: f.title.trim(),
    author: f.author.trim(),
    year: f.year.trim(),
    lang: f.lang,
    sort: f.sort,
    page: f.page,
    limit: f.limit,
  })
}

export const useBooksStore = defineStore('books', {
  state: (): BooksState => ({
    filters: { ...DEFAULT_FILTERS },
    results: [],
    numFound: 0,
    loading: false,
    error: null,
    lastRequestKey: null,
  }),

  getters: {
    totalPages(state): number {
      const pages = Math.ceil((state.numFound || 0) / state.filters.limit)
      return Math.max(1, pages || 1)
    },
    canPrev(state): boolean {
      return state.filters.page > 1
    },
    canNext(state): boolean {
      return state.filters.page < (this as any).totalPages
    },
  },

  actions: {
    reset() {
      this.filters = { ...DEFAULT_FILTERS }
      this.results = []
      this.numFound = 0
      this.error = null
      this.loading = false
      this.lastRequestKey = null
    },

    setFilters(patch: Partial<BookFilters>, opts?: { resetPage?: boolean }) {
      const resetPage = opts?.resetPage ?? true

      const before = requestKey(this.filters)
      this.filters = { ...this.filters, ...patch }

      // If something other than page changed, reset back to 1
      const after = requestKey(this.filters)
      const changed = before !== after
      if (changed && resetPage && !('page' in patch)) {
        this.filters.page = 1
      }
    },

    toRouteQuery(): Record<string, string> {
      const q: Record<string, string> = {}

      if (this.filters.title.trim()) q.title = this.filters.title.trim()
      if (this.filters.author.trim()) q.author = this.filters.author.trim()
      if (this.filters.year.trim()) q.year = this.filters.year.trim()
      if (this.filters.lang) q.lang = this.filters.lang
      if (this.filters.sort) q.sort = this.filters.sort

      q.page = String(this.filters.page)
      q.limit = String(this.filters.limit)

      return q
    },

    hydrateFromRouteQuery(query: Record<string, any>) {
      const title = typeof query.title === 'string' ? query.title : ''
      const author = typeof query.author === 'string' ? query.author : ''
      const year = typeof query.year === 'string' ? query.year : ''
      const lang = typeof query.lang === 'string' ? query.lang : ''
      const sort = typeof query.sort === 'string' ? query.sort : ''

      const page = Math.max(1, Number(query.page ?? 1) || 1)
      const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20) || 20))

      this.filters = {
        ...this.filters,
        title,
        author,
        year,
        lang,
        sort: (['', 'new', 'old', 'random', 'key'].includes(sort) ? sort : '') as BookFilters['sort'],
        page,
        limit,
      }
    },

    async search() {
      const q = this.filters.title.trim()
      if (!q) {
        this.results = []
        this.numFound = 0
        this.error = null
        this.loading = false
        this.lastRequestKey = null
        return
      }

      const rk = requestKey(this.filters)
      // if (this.loading) return
      if (this.lastRequestKey === rk) return

      this.loading = true
      this.error = null

      try {
        const url = buildSearchUrl(this.filters)
        const data = await $fetch<OpenLibrarySearchResponse>(url)
        this.results = data.docs ?? []
        this.numFound = normalizeNumFound(data)
        this.lastRequestKey = rk
      } catch (e: any) {
        this.error = e?.message ? String(e.message) : 'Error fetching books'
        this.results = []
        this.numFound = 0
        this.lastRequestKey = null
      } finally {
        this.loading = false
      }
    },
  },

  persist: {
    // Persist filters only (so refresh keeps the last search)
    paths: ['filters'],
  },
})
