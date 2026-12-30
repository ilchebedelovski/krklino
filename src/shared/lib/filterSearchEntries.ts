import type { SearchIndexEntry } from '../types/content'

export function filterSearchEntries(entries: SearchIndexEntry[], query: string): SearchIndexEntry[] {
  const normalizedQuery = query.trim().toLocaleLowerCase('mk')
  if (!normalizedQuery) return []

  return entries.filter((entry) =>
    `${entry.title} ${entry.summary} ${entry.topic}`
      .toLocaleLowerCase('mk')
      .includes(normalizedQuery),
  )
}
