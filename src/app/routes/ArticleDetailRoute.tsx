import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { loadArticleDetails } from '../../content/queries/loadArticleDetails'
import type { ArticleDetail } from '../../shared/types/content'
import { formatPublishedAt } from '../../shared/lib/formatPublishedAt'

export function ArticleDetailRoute() {
  const { slug } = useParams()
  const [article, setArticle] = useState<ArticleDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    loadArticleDetails()
      .then((articles) => setArticle(articles.find((item) => item.slug === slug) ?? null))
      .catch((reason: unknown) => {
        void reason
        setError('Неуспешно вчитување.')
      })
      .finally(() => setLoaded(true))
  }, [slug])

  return (
    <section aria-labelledby="article-title">
      {error && <div className="state-message state-error" role="alert">{error}</div>}
      {!error && !loaded && <div className="state-message" role="status">Се вчитува новоста...</div>}
      {!error && loaded && article === null && (
        <div className="state-message">Новоста не е пронајдена. <Link to="/">Назад на почетна</Link></div>
      )}
      {article && (
        <article className="article-detail">
          <p className="eyebrow">{article.topic}</p>
          <h1 id="article-title">{article.title}</h1>
          <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time>
          <p className="lead">{article.summary}</p>
          {article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {article.evidence.length > 0 && (
            <section aria-labelledby="evidence-title">
              <h2 id="evidence-title">Поддршка и докази</h2>
              <ul className="article-evidence">
                {article.evidence.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </section>
          )}
        </article>
      )}
    </section>
  )
}
