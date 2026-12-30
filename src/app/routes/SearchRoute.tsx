import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { loadSearchIndex } from '../../content/queries/loadSearchIndex'
import type { SearchIndexEntry } from '../../shared/types/content'
import { filterSearchEntries } from '../../shared/lib/filterSearchEntries'

export function SearchRoute() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [entries, setEntries] = useState<SearchIndexEntry[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [draft, setDraft] = useState(searchParams.get('q') ?? '')
  const query = (searchParams.get('q') ?? '').trim().toLocaleLowerCase('mk')

  useEffect(() => {
    loadSearchIndex()
      .then(setEntries)
      .catch((reason: unknown) => {
        void reason
        setError('Неуспешно вчитување.')
      })
  }, [])

  const results = useMemo(() => filterSearchEntries(entries ?? [], query), [entries, query])

  function submit(event: FormEvent) {
    event.preventDefault()
    setSearchParams(draft.trim() ? { q: draft.trim() } : {})
  }

  const articles = results.filter((entry) => entry.type === 'article')
  const topics = results.filter((entry) => entry.type === 'topic')

  return (
    <section aria-labelledby="search-title">
      <p className="eyebrow">Пребарување на јавниот запис</p>
      <h1 id="search-title" className="page-title">Пребарај</h1>
      <form className="search-form" role="search" onSubmit={submit}>
        <label htmlFor="site-search">Пребарај по тема, наслов или содржина</label>
        <input id="site-search" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button type="submit">Пребарај</button>
      </form>

      {error && <div className="state-message state-error" role="alert">{error}</div>}
      {!error && entries === null && <div className="state-message" role="status">Се вчитува индексот за пребарување...</div>}
      {!error && entries !== null && !query && <div className="state-message">Внесете поим за да се прикажат соодветни резултати.</div>}
      {!error && entries !== null && query && results.length === 0 && (
        <div className="state-message">
          Нема резултати за „{searchParams.get('q')}“. Обидете се со поедноставен поим, <Link to="/temi">прегледајте ги темите</Link> или <Link to="/">видете најнови активности</Link>.
        </div>
      )}
      {!error && results.length > 0 && (
        <>
          {topics.length > 0 && (
            <div className="content-section">
              <h2>Теми</h2>
              <div className="result-grid">
                {topics.map((entry) => (
                  <Link className="result-card" to={entry.href} key={entry.href}>
                    <p className="eyebrow">Тема</p>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {articles.length > 0 && (
            <div className="content-section">
              <h2>Новости</h2>
              <div className="result-grid">
                {articles.map((entry) => (
                  <Link className="result-card" to={entry.href} key={entry.href}>
                    <p className="eyebrow">{entry.topic}</p>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}
