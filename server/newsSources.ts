export interface SourceSelectors {
  article?: string
  title?: string[]
  description?: string[]
  link?: string[]
}

export interface SourceConfig {
  id: string
  name: string
  homepage: string
  url: string
  mode?: "page" | "rss"
  selectors?: SourceSelectors
  limit?: number
  waitForSelector?: string
}

export const NEWS_SOURCES: SourceConfig[] = [
  {
    id: "scmp",
    name: "South China Morning Post",
    homepage: "https://www.scmp.com",
    url: "https://www.scmp.com/rss/91/feed",
    mode: "rss",
    limit: 12,
  },
  {
    id: "smh",
    name: "Sydney Morning Herald",
    homepage: "https://www.smh.com.au",
    url: "https://www.smh.com.au/rss/feed.xml",
    mode: "rss",
    limit: 12,
  },
  {
    id: "washingtonpost",
    name: "The Washington Post",
    homepage: "https://www.washingtonpost.com",
    url: "https://feeds.washingtonpost.com/rss/world",
    mode: "rss",
    limit: 12,
  },
  {
    id: "guardian",
    name: "The Guardian",
    homepage: "https://www.theguardian.com",
    url: "https://www.theguardian.com/world/rss",
    mode: "rss",
    limit: 12,
  },
  {
    id: "nytimes",
    name: "The New York Times",
    homepage: "https://www.nytimes.com",
    url: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml",
    mode: "rss",
    limit: 12,
  },
  {
    id: "ft",
    name: "Financial Times",
    homepage: "https://www.ft.com",
    url: "https://www.ft.com/world?format=rss",
    mode: "rss",
    limit: 12,
  },
]
