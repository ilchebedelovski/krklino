export type ArticleStatus = 'draft' | 'published'

export interface ArticleSummary {
  title: string
  slug: string
  summary: string
  topic: string
  publishedAt: string
  status: ArticleStatus
  featuredImage: string | null
  tags: string[]
}

export interface TopicSummary {
  slug: string
  title: string
  description: string
  articleCount: number
}

export interface ArticleDetail extends ArticleSummary {
  body: string[]
  evidence: string[]
}

export interface DashboardSummary {
  publishedUpdates: number
  activeTopics: number
  latestUpdate: string | null
  explanation: string
}

export interface SearchIndexEntry {
  type: 'article' | 'topic'
  title: string
  summary: string
  topic: string
  slug: string
  href: string
  publishedAt: string | null
}