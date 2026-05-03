import { isArticleSummary } from '../schemas/articleSchema'
import type { ArticleSummary } from '../../shared/types/content'

export function createArticleSummary(value: unknown): ArticleSummary | null {
  if (!isArticleSummary(value)) {
    return null
  }

  return {
    ...value,
    featuredImage: value.featuredImage ?? null,
    tags: [...value.tags],
  }
}