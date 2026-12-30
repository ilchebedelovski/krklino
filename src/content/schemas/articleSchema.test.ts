import { describe, expect, it } from 'vitest'
import { isArticleSummary } from './articleSchema'

describe('isArticleSummary', () => {
  it('accepts a complete published article summary', () => {
    expect(isArticleSummary({
      title: 'Наслов',
      slug: 'naslov',
      summary: 'Резиме',
      topic: 'Транспарентност',
      publishedAt: '2026-05-03T09:00:00.000Z',
      status: 'published',
      featuredImage: null,
      tags: ['јавност'],
    })).toBe(true)
  })

  it('rejects missing or malformed fields', () => {
    expect(isArticleSummary({ title: 'Наслов' })).toBe(false)
  })
})
