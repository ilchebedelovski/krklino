import { describe, expect, it } from 'vitest'
import { formatPublishedAt } from './formatPublishedAt'

describe('formatPublishedAt', () => {
  it('formats valid ISO dates for the Macedonian locale', () => {
    expect(formatPublishedAt('2026-05-03T09:00:00.000Z')).not.toBe('2026-05-03')
  })

  it('returns a readable fallback for invalid dates', () => {
    expect(formatPublishedAt('invalid')).toBe('Непознат датум')
  })
})
