import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { loadTopics } from '../../content/queries/loadTopics'
import { loadArticles } from '../../content/queries/loadArticles'
import type { ArticleSummary, TopicSummary } from '../../shared/types/content'
import { formatPublishedAt } from '../../shared/lib/formatPublishedAt'

export function TopicDetailRoute() {
  const { slug } = useParams()
  const [topic, setTopic] = useState<TopicSummary | null>(null)
  const [articles, setArticles] = useState<ArticleSummary[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([loadTopics(), loadArticles()])
      .then(([topics, loadedArticles]) => {
        setTopic(topics.find((item) => item.slug === slug) ?? null)
        setArticles(loadedArticles.filter((item) => item.topic === topics.find((item) => item.slug === slug)?.title))
      })
      .catch((reason: unknown) => {
        void reason
        setError('Неуспешно вчитување.')
      })
  }, [slug])

  return (
    <section aria-labelledby="topic-title">
      {error && <div className="state-message state-error" role="alert">{error}</div>}
      {!error && topic === null && articles === null && <div className="state-message" role="status">Се вчитува темата...</div>}
      {!error && topic === null && articles !== null && (
        <div className="state-message">Темата не е пронајдена. <Link to="/temi">Назад кон темите</Link></div>
      )}
      {topic && (
        <>
          <p className="eyebrow">Тема</p>
          <h1 id="topic-title" className="page-title">{topic.title}</h1>
          <p className="lead">{topic.description}</p>
          <div className="content-section">
            <h2>Поврзани активности</h2>
            {articles?.length === 0 && (
              <div className="state-message">Моментално нема објави за оваа тема. <Link to="/">Видете најнови активности</Link>.</div>
            )}
            {articles && articles.length > 0 && (
              <div className="update-grid">
                {articles.map((article) => (
                  <article className="update-card" key={article.slug}>
                    <h3><Link to={`/novosti/${article.slug}`}>{article.title}</Link></h3>
                    <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time>
                    <p>{article.summary}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}
