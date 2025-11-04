export interface AggregatedNewsResponse {
  fetchedAt: string
  sources: Array<NewsSource>
}

export interface NewsSource {
  id: string
  name: string
  homepage: string
  url: string
  lastUpdated: string
  error?: string
  articles: NewsArticle[]
}

export interface NewsArticle {
  title: string
  description?: string
  url: string
  imageUrl?: string | null
  publishedAt?: string | null
}

export const fetchAggregatedNews = async (): Promise<AggregatedNewsResponse> => {
  const response = await fetch("/api/news")

  if (!response.ok) {
    throw new Error(`Failed to fetch aggregated news (${response.status})`)
  }

  return response.json()
}
