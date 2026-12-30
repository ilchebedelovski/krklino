import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { loadArticles } from '../../content/queries/loadArticles'
import { loadDashboard } from '../../content/queries/loadDashboard'
import type { ArticleSummary, DashboardSummary } from '../../shared/types/content'
import { siteConfig } from '../../shared/config/siteConfig'
import { formatPublishedAt } from '../../shared/lib/formatPublishedAt'

export function FoundationRoute() {
  const [articles, setArticles] = useState<ArticleSummary[] | null>(null)
  const [dashboard, setDashboard] = useState<DashboardSummary | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([loadArticles(), loadDashboard()])
      .then(([loadedArticles, loadedDashboard]) => {
        setArticles(loadedArticles)
        setDashboard(loadedDashboard)
      })
      .catch((reason: unknown) => {
        void reason
        setError('Неуспешно вчитување.')
      })
  }, [])

  return (
    <>
      <section className="hero-card" aria-labelledby="foundation-title">
        <p className="eyebrow">Јавна табела за напредок</p>
        <h1 id="foundation-title" className="page-title">{siteConfig.defaultTitle}</h1>
        <p className="lead">
          Јасна и проверлива слика на објавени градски активности и напредок.
        </p>
        <div className="quick-links" aria-label="Брзи врски">
          <Link to="/temi">Прегледај теми</Link>
          <Link to="/prebaruvanje">Пребарај новости</Link>
        </div>
      </section>

      {dashboard && (
        <section className="content-section" aria-labelledby="progress-title">
          <h2 id="progress-title">Напредок во бројки</h2>
          <div className="summary-grid">
            <article className="summary-card">
              <strong>{dashboard.publishedUpdates}</strong>
              <span>Објавени новости</span>
            </article>
            <article className="summary-card">
              <strong>{dashboard.activeTopics}</strong>
              <span>Активни теми</span>
            </article>
            <article className="summary-card summary-card-wide">
              <strong>{dashboard.latestUpdate ?? 'Нема податок'}</strong>
              <span>{dashboard.explanation}</span>
            </article>
          </div>
        </section>
      )}

      <section className="content-section" aria-labelledby="recent-title">
        <h2 id="recent-title">Најнови активности</h2>
        {error && <div className="state-message state-error" role="alert">Не можеме да ги вчитаме објавите.</div>}
        {!error && articles === null && <div className="state-message" role="status">Се вчитуваат најновите објави...</div>}
        {!error && articles?.length === 0 && <div className="state-message">Моментално нема објавени новости.</div>}
        {articles && articles.length > 0 && (
          <div className="update-grid">
            {articles.map((article) => (
              <article className="update-card" key={article.slug}>
                <p className="eyebrow">{article.topic}</p>
                <h3><Link to={`/novosti/${article.slug}`}>{article.title}</Link></h3>
                <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time>
                <p>{article.summary}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}