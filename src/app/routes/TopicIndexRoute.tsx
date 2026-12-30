import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { loadTopics } from '../../content/queries/loadTopics'
import type { TopicSummary } from '../../shared/types/content'

export function TopicIndexRoute() {
  const [topics, setTopics] = useState<TopicSummary[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadTopics()
      .then(setTopics)
      .catch((reason: unknown) => {
        void reason
        setError('Неуспешно вчитување.')
      })
  }, [])

  return (
    <section aria-labelledby="topics-title">
      <p className="eyebrow">Области на дејствување</p>
      <h1 id="topics-title" className="page-title">Теми</h1>
      {error && <div className="state-message state-error" role="alert">{error}</div>}
      {!error && topics === null && <div className="state-message" role="status">Се вчитуваат темите...</div>}
      {!error && topics?.length === 0 && <div className="state-message">Моментално нема објавени теми.</div>}
      {topics && topics.length > 0 && (
        <div className="topic-grid">
          {topics.map((topic) => (
            <Link className="topic-card" to={`/temi/${topic.slug}`} key={topic.slug}>
              <p className="eyebrow">{topic.articleCount} објави</p>
              <h2>{topic.title}</h2>
              <p>{topic.description}</p>
              <span aria-label={`Отвори ${topic.title}`}>Отвори тема</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
