import type { ArticleDetail } from '../../shared/types/content'

export async function loadArticleDetails(): Promise<ArticleDetail[]> {
  const response = await fetch('/generated/articles/details.json')
  if (!response.ok) {
    throw new Error(`Failed to load article details artifact: ${response.status}`)
  }

  const payload: unknown = await response.json()
  if (!Array.isArray(payload)) {
    throw new Error('Article details artifact must be an array.')
  }

  return payload.map((value, index) => {
    if (
      typeof value !== 'object' ||
      value === null ||
      typeof (value as ArticleDetail).slug !== 'string' ||
      typeof (value as ArticleDetail).title !== 'string' ||
      typeof (value as ArticleDetail).summary !== 'string' ||
      typeof (value as ArticleDetail).topic !== 'string' ||
      typeof (value as ArticleDetail).publishedAt !== 'string' ||
      !Array.isArray((value as ArticleDetail).body) ||
      !Array.isArray((value as ArticleDetail).evidence)
    ) {
      throw new Error(`Invalid article detail at index ${index}.`)
    }
    return value as ArticleDetail
  })
}
