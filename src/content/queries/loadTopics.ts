import { createTopicSummary } from '../adapters/topicAdapter'
import type { TopicSummary } from '../../shared/types/content'

export const topicsArtifactPath = '/generated/topics/index.json'

export async function loadTopics(): Promise<TopicSummary[]> {
  const response = await fetch(topicsArtifactPath)

  if (!response.ok) {
    throw new Error(`Failed to load topics artifact: ${response.status}`)
  }

  const payload: unknown = await response.json()

  if (!Array.isArray(payload)) {
    throw new Error('Topics artifact must be an array.')
  }

  return payload.map((value, index) => {
    const topic = createTopicSummary(value)

    if (!topic) {
      throw new Error(`Invalid topic summary at index ${index}.`)
    }

    return topic
  })
}