import type { TopicSummary } from '../../shared/types/content'

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object'
}

export function isTopicSummary(value: unknown): value is TopicSummary {
  if (!isRecord(value)) {
    return false
  }

  return (
    typeof value.slug === 'string' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    typeof value.articleCount === 'number' &&
    Number.isInteger(value.articleCount) &&
    value.articleCount >= 0
  )
}