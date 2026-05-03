import type { ArticleSummary } from '../../shared/types/content'

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object'
}

export function isArticleSummary(value: unknown): value is ArticleSummary {
  if (!isRecord(value)) {
    return false
  }

  return (
    typeof value.title === 'string' &&
    typeof value.slug === 'string' &&
    typeof value.summary === 'string' &&
    typeof value.topic === 'string' &&
    typeof value.publishedAt === 'string' &&
    (value.status === 'draft' || value.status === 'published') &&
    (value.featuredImage === null || typeof value.featuredImage === 'string') &&
    Array.isArray(value.tags) &&
    value.tags.every((tag) => typeof tag === 'string')
  )
}