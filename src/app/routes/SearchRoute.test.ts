import { describe, expect, it } from 'vitest'
import type { SearchIndexEntry } from '../../shared/types/content'
import { filterSearchEntries } from '../../shared/lib/filterSearchEntries'

const entries: SearchIndexEntry[] = [
  {
    type: 'topic',
    title: 'Транспарентност',
    summary: 'Јавни објави',
    topic: 'Транспарентност',
    slug: 'transparentnost',
    href: '/temi/transparentnost',
    publishedAt: null,
  },
]

describe('filterSearchEntries', () => {
  it('returns matches case-insensitively', () => {
    expect(filterSearchEntries(entries, 'ТРАНСПАР')).toHaveLength(1)
  })

  it('returns no matches for an empty or unrelated query', () => {
    expect(filterSearchEntries(entries, '  ')).toHaveLength(0)
    expect(filterSearchEntries(entries, 'здравство')).toHaveLength(0)
  })
})
