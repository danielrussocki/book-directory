import { describe, it, expect } from 'vitest'
import { buildSolrQuery } from '../app/utils/api'

describe('buildSolrQuery', () => {
  it('builds title-only query', () => {
    const q = buildSolrQuery({ title: 'Harry Potter', author: '', year: '' })
    expect(q).toBe('title:"Harry Potter"')
  })

  it('builds combined query with year', () => {
    const q = buildSolrQuery({ title: 'Harry Potter', author: 'Rowling', year: '1997' })
    expect(q).toBe('title:"Harry Potter" AND author:"Rowling" AND first_publish_year:1997')
  })

  it('ignores invalid year', () => {
    const q = buildSolrQuery({ title: 'X', author: '', year: 'abc' })
    expect(q).toBe('title:"X"')
  })
})
