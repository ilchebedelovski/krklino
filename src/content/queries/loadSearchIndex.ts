import type { SearchIndexEntry } from '../../shared/types/content'

export async function loadSearchIndex(): Promise<SearchIndexEntry[]> {
  const response = await fetch('/generated/search-index.json')
  if (!response.ok) {
    throw new Error(`Failed to load search index: ${response.status}`)
  }

  const payload: unknown = await response.json()
  if (!Array.isArray(payload)) {
    throw new Error('Search index must be an array.')
  }

  return payload.map((value, index) => {
    if (
      typeof value !== 'object' ||
      value === null ||
      typeof (value as SearchIndexEntry).title !== 'string' ||
      typeof (value as SearchIndexEntry).summary !== 'string' ||
      typeof (value as SearchIndexEntry).href !== 'string'
    ) {
      throw new Error(`Invalid search index entry at index ${index}.`)
    }
    return value as SearchIndexEntry
  })
}
