import { createArticleSummary } from '../adapters/articleAdapter'
import type { ArticleSummary } from '../../shared/types/content'

export const articlesArtifactPath = '/generated/articles/index.json'

export async function loadArticles(): Promise<ArticleSummary[]> {
  const response = await fetch(articlesArtifactPath)

  if (!response.ok) {
    throw new Error(`Failed to load articles artifact: ${response.status}`)
  }

  const payload: unknown = await response.json()

  if (!Array.isArray(payload)) {
    throw new Error('Articles artifact must be an array.')
  }

  return payload.map((value, index) => {
    const article = createArticleSummary(value)

    if (!article) {
      throw new Error(`Invalid article summary at index ${index}.`)
    }

    return article
  })
}