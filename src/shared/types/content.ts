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