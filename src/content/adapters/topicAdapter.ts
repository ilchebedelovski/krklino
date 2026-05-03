import { isTopicSummary } from '../schemas/topicSchema'
import type { TopicSummary } from '../../shared/types/content'

export function createTopicSummary(value: unknown): TopicSummary | null {
  if (!isTopicSummary(value)) {
    return null
  }

  return { ...value }
}