import { chromium, Browser } from "playwright"
import { XMLParser } from "fast-xml-parser"

import { supabaseServerClient, isServiceClient } from "./supabaseClient"
import { NEWS_SOURCES, SourceConfig, SourceSelectors } from "./newsSources"

const log = (...messages: unknown[]) => {
  const timestamp = new Date().toISOString()
  console.log(`[news:${timestamp}]`, ...messages)
}

export interface ScrapedArticle {
  title: string
  description?: string
  url: string
  imageUrl?: string | null
  publishedAt?: string | null
  riskLevel?: string | null
  regionCode?: string | null
  topics?: string[]
  metadata?: Record<string, unknown>
}

export interface ScrapedSource {
  id: string
  name: string
  homepage: string
  url: string
  articles: ScrapedArticle[]
  lastUpdated: string
  error?: string
}

export interface AggregatedNews {
  sources: ScrapedSource[]
  fetchedAt: string
}

const CACHE_TTL_MS = Number(process.env.NEWS_CACHE_TTL ?? 1000 * 60 * 10)
const NEWS_REFRESH_INTERVAL_MS = Number(process.env.NEWS_REFRESH_INTERVAL ?? 1000 * 60 * 15)

let cache: { data: AggregatedNews; expiresAt: number } | null = null

const USER_AGENT =
  process.env.NEWS_SCRAPER_UA ??
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

const MAX_CONCURRENCY = Number(process.env.NEWS_MAX_CONCURRENCY ?? 3)

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  removeNSPrefix: true,
})

const sanitizeText = (value?: string | null) => value?.replace(/\s+/g, " ").trim() ?? ""

const clampText = (value: string, max = 320) =>
  value.length > max ? `${value.slice(0, max - 1).trim()}…` : value

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()

const uniqueBy = <T, K>(items: T[], getKey: (item: T) => K) => {
  const seen = new Set<K>()
  return items.filter((item) => {
    const key = getKey(item)
    if (seen.has(key)) {
      return false
    }
    seen.add(key)
    return true
  })
}

const toIsoOrNull = (value?: string | null) => {
  if (!value) return null
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return null
  }
  return parsed.toISOString()
}

type NormalisedSelectors = {
  article?: string
  title: string[]
  description: string[]
  link: string[]
}

type EvaluateSelectors = {
  selectors: NormalisedSelectors
  limit: number
}

const normaliseSelectors = (selectors?: SourceSelectors): NormalisedSelectors => ({
  article: selectors?.article,
  title: selectors?.title?.length ? selectors.title : ["h3 a", "h2 a", "a"],
  description: selectors?.description?.length ? selectors.description : ["p", "summary"],
  link: selectors?.link?.length ? selectors.link : ["a"],
})

const resolveText = (value: unknown): string | undefined => {
  if (typeof value === "string") return value
  if (typeof value === "number") return String(value)
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>
    if (typeof record["#text"] === "string") return record["#text"] as string
    if (typeof record._ === "string") return record._ as string
  }
  return undefined
}

const resolveLink = (entry: Record<string, unknown>): string | undefined => {
  const { link, guid } = entry
  if (typeof link === "string") {
    return link
  }

  if (Array.isArray(link)) {
    for (const item of link) {
      if (!item || typeof item !== "object") continue
      const record = item as Record<string, unknown>
      if (record["@_rel"] && record["@_rel"] !== "alternate") {
        continue
      }
      const href = resolveText(record["@_href"]) ?? resolveText(record.href)
      if (href) return href
    }
  }

  if (link && typeof link === "object") {
    const record = link as Record<string, unknown>
    const href = resolveText(record["@_href"]) ?? resolveText(record.href)
    if (href) return href
  }

  if (typeof guid === "string") {
    return guid
  }
  if (guid && typeof guid === "object") {
    const href = resolveText((guid as Record<string, unknown>)["#text"])
    if (href) return href
  }

  return undefined
}

async function scrapeWithPage(browser: Browser, source: SourceConfig): Promise<ScrapedSource> {
  const page = await browser.newPage({ userAgent: USER_AGENT })
  await page.setExtraHTTPHeaders({
    "accept-language": "en-US,en;q=0.9",
  })
  log(`→ Fetching ${source.name}`, source.url)
  try {
    await page.goto(source.url, {
      waitUntil: "domcontentloaded",
      timeout: Number(process.env.NEWS_NAVIGATION_TIMEOUT ?? 45000),
    })

    if (source.waitForSelector) {
      try {
        await page.waitForSelector(source.waitForSelector, {
          timeout: Number(process.env.NEWS_WAIT_TIMEOUT ?? 15000),
        })
      } catch (waitError) {
        log(`⚠️  Selector wait failed for ${source.name}`, {
          selector: source.waitForSelector,
          message: waitError instanceof Error ? waitError.message : waitError,
        })
      }
    }

    const evaluateInput: EvaluateSelectors = {
      selectors: normaliseSelectors(source.selectors),
      limit: source.limit ?? Number(process.env.NEWS_LIMIT ?? 12),
    }

    const articles = await page.evaluate(
      function evaluatePage({ selectors, limit }: EvaluateSelectors) {
        function resolveNodeList(selectorList?: string[]) {
          if (!selectorList?.length) return []
          for (const selector of selectorList) {
            const nodes = Array.from(document.querySelectorAll(selector))
            if (nodes.length) return nodes
          }
          return []
        }

        function resolveFirst<T extends Element>(root: Element, selectorList?: string[]) {
          if (!selectorList?.length) {
            return null
          }
          for (const selector of selectorList) {
            const el = root.querySelector<T>(selector)
            if (el) return el
          }
          return null
        }

        function normaliseUrl(href: string) {
          try {
            return new URL(href, window.location.origin).href
          } catch (_error) {
            return href
          }
        }

        const results: Array<{
          title: string
          url: string
          description?: string
          imageUrl?: string | null
          publishedAt?: string | null
        }> = []

        let candidateArticles: Element[] = []
        if (selectors.article) {
          candidateArticles = Array.from(document.querySelectorAll(selectors.article))
        }
        if (!candidateArticles.length) {
          candidateArticles = Array.from(document.querySelectorAll("article"))
        }

        function appendArticle(item: {
          title: string
          url: string
          description?: string
          imageUrl?: string | null
          publishedAt?: string | null
        }) {
          if (!item.title || !item.url) return
          results.push(item)
        }

        for (const article of candidateArticles) {
          const titleElement =
            (resolveFirst<HTMLAnchorElement>(article, selectors.title) as HTMLAnchorElement | null) ??
            (article.matches("a") ? (article as HTMLAnchorElement) : article.querySelector<HTMLAnchorElement>("a"))

          if (!titleElement) {
            continue
          }

          const title = titleElement.textContent?.replace(/\s+/g, " ").trim()
          if (!title || title.length < 8) {
            continue
          }

          const linkElement =
            (resolveFirst<HTMLAnchorElement>(article, selectors.link) as HTMLAnchorElement | null) ?? titleElement
          const href = linkElement?.getAttribute("href") ?? linkElement?.href
          if (!href) {
            continue
          }

          const descriptionElement =
            resolveFirst<Element>(article, selectors.description) ?? article.querySelector("p")
          const rawDescription = descriptionElement?.textContent?.replace(/\s+/g, " ").trim()
          const timeElement = article.querySelector("time")
          const publishedRaw =
            timeElement?.getAttribute("datetime") ?? timeElement?.textContent ?? undefined
          const imageElement =
            article.querySelector<HTMLImageElement>("img") ??
            resolveFirst<HTMLImageElement>(article, ["figure img", ".c-picture img"])

          appendArticle({
            title,
            url: normaliseUrl(href),
            description: rawDescription ?? undefined,
            imageUrl: imageElement?.src ?? null,
            publishedAt: publishedRaw ?? null,
          })

          if (results.length >= limit) {
            break
          }
        }

        if (results.length < limit) {
          const secondaryAnchors = resolveNodeList([
            "a[data-track-action]",
            "a.gs-c-promo-heading",
            "a.story-link",
            "a.story-headline",
          ])

          for (const anchorElement of secondaryAnchors) {
            if (!(anchorElement instanceof HTMLAnchorElement)) {
              continue
            }

            const text = anchorElement.textContent?.replace(/\s+/g, " ").trim()
            const href = anchorElement.href
            if (!href || !text || text.length < 8) continue

            results.push({
              title: text,
              url: normaliseUrl(href),
              description: undefined,
              imageUrl: null,
              publishedAt: null,
            })

            if (results.length >= limit) break
          }
        }

        const deduped = Array.from(
          new Map(results.map((article) => [article.url, article])).values()
        )

        return deduped.slice(0, limit)
      },
      evaluateInput
    )

    const normalisedArticles = uniqueBy(articles, (article) => article.url).map((article) => ({
      title: sanitizeText(article.title),
      description: clampText(sanitizeText(article.description), 240) || undefined,
      url: article.url,
      imageUrl: article.imageUrl ?? undefined,
      publishedAt: article.publishedAt ? sanitizeText(article.publishedAt) : null,
    }))

    log(`✔ Completed ${source.name} with ${normalisedArticles.length} articles`)

    return {
      id: source.id,
      name: source.name,
      homepage: source.homepage,
      url: source.url,
      articles: normalisedArticles,
      lastUpdated: new Date().toISOString(),
    }
  } catch (error) {
    log(`✖ Failed ${source.name}`, error)
    return {
      id: source.id,
      name: source.name,
      homepage: source.homepage,
      url: source.url,
      articles: [],
      lastUpdated: new Date().toISOString(),
      error:
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Unknown error",
    }
  } finally {
    await page.close()
  }
}

const chunk = <T,>(entries: T[], size: number) => {
  const output: T[][] = []
  for (let i = 0; i < entries.length; i += size) {
    output.push(entries.slice(i, i + size))
  }
  return output
}

async function scrapeRss(source: SourceConfig): Promise<ScrapedSource> {
  log(`→ Fetching (RSS) ${source.name}`, source.url)
  const limit = source.limit ?? Number(process.env.NEWS_LIMIT ?? 12)
  try {
    const response = await fetch(source.url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
      },
    })

    if (!response.ok) {
      throw new Error(`RSS request failed with status ${response.status}`)
    }

    const xml = await response.text()
    const parsed = xmlParser.parse(xml)

    let entries: unknown[] = []
    if (parsed?.rss?.channel?.item) {
      entries = Array.isArray(parsed.rss.channel.item)
        ? parsed.rss.channel.item
        : [parsed.rss.channel.item]
    } else if (parsed?.feed?.entry) {
      entries = Array.isArray(parsed.feed.entry) ? parsed.feed.entry : [parsed.feed.entry]
    }

    const articles = entries
      .map((raw) => {
        if (!raw || typeof raw !== "object") return null
        const entry = raw as Record<string, unknown>

        const title = sanitizeText(resolveText(entry.title))
        const rawDescription = resolveText(entry.description) ?? resolveText(entry.summary) ?? resolveText(entry.content)
        const description = rawDescription ? clampText(stripHtml(rawDescription), 240) : undefined
        const url = resolveLink(entry) ?? source.homepage
        const publishedAt =
          resolveText(entry.pubDate) ??
          resolveText(entry.published) ??
          resolveText(entry.updated) ??
          resolveText(entry["dc:date"]) ??
          null

        if (!title || !url) {
          return null
        }

        return {
          title,
          description,
          url,
          imageUrl: null,
          publishedAt: toIsoOrNull(publishedAt),
        }
      })
      .filter((item): item is ScrapedArticle => item !== null)

    log(`✔ Completed (RSS) ${source.name} with ${articles.length} articles`)

    return {
      id: source.id,
      name: source.name,
      homepage: source.homepage,
      url: source.url,
      articles: uniqueBy(articles, (article) => article.url).slice(0, limit),
      lastUpdated: new Date().toISOString(),
    }
  } catch (error) {
    log(`✖ Failed (RSS) ${source.name}`, error)
    return {
      id: source.id,
      name: source.name,
      homepage: source.homepage,
      url: source.url,
      articles: [],
      lastUpdated: new Date().toISOString(),
      error:
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Unknown error",
    }
  }
}

const persistArticlesForSource = async (source: SourceConfig, articles: ScrapedArticle[]) => {
  if (!isServiceClient) {
    return
  }

  const startedAt = new Date().toISOString()
  const { data: ingestRun, error: ingestError } = await supabaseServerClient
    .from("geoinsight__news_ingest_runs")
    .insert([{ source_id: source.id, status: "running", started_at: startedAt }])
    .select()
    .single()

  if (ingestError) {
    log("⚠️  Failed to record ingest run", ingestError)
    return
  }

  try {
    let insertedCount = 0
    if (articles.length > 0) {
      const payload = articles.map((article) => ({
        source_id: source.id,
        ingest_run_id: ingestRun.id,
        title: article.title,
        summary: article.description,
        url: article.url,
        image_url: article.imageUrl ?? null,
        published_at: toIsoOrNull(article.publishedAt) ?? new Date().toISOString(),
        region_code: article.regionCode ?? null,
        risk_level: (article.riskLevel as any) ?? null,
        topics: article.topics ?? [],
        metadata: article.metadata ?? {},
      }))

      const { data: upserted, error: upsertError } = await supabaseServerClient
        .from("geoinsight__news_articles")
        .upsert(payload, { onConflict: "url" })
        .select("id")

      if (upsertError) {
        throw upsertError
      }
      insertedCount = upserted?.length ?? 0
    }

    await supabaseServerClient
      .from("geoinsight__news_ingest_runs")
      .update({
        status: "succeeded",
        completed_at: new Date().toISOString(),
        items_fetched: articles.length,
        items_inserted: insertedCount,
      })
      .eq("id", ingestRun.id)
  } catch (error) {
    await supabaseServerClient
      .from("geoinsight__news_ingest_runs")
      .update({
        status: "failed",
        completed_at: new Date().toISOString(),
        error_message:
          error instanceof Error ? error.message : typeof error === "string" ? error : "Unknown error",
      })
      .eq("id", ingestRun.id)

    log("✖ Failed to persist articles", error)
  }
}

export const loadNewsFromDatabase = async (limitPerSource = 12): Promise<ScrapedSource[]> => {
  const { data, error } = await supabaseServerClient
    .from("geoinsight__news_sources")
    .select(
      `id,
       name,
       homepage_url,
       feed_url,
       metadata,
       articles:geoinsight__news_articles (id, title, summary, url, image_url, published_at, risk_level, region_code, topics, metadata, updated_at)
      `
    )
    .eq("is_active", true)
    .order("name", { ascending: true })
    .order("published_at", { ascending: false, referencedTable: "geoinsight__news_articles" })
    .limit(limitPerSource, { referencedTable: "geoinsight__news_articles" })

  if (error) {
    log("⚠️  Failed to load news from Supabase", error)
    return []
  }

  return (data ?? []).map((source: Record<string, any>) => {
    const articles = (source.articles ?? []).map((article: Record<string, any>) => ({
      title: article.title,
      description: article.summary ?? undefined,
      url: article.url,
      imageUrl: article.image_url ?? undefined,
      publishedAt: article.published_at ?? undefined,
      riskLevel: article.risk_level ?? undefined,
      regionCode: article.region_code ?? undefined,
      topics: article.topics ?? [],
      metadata: article.metadata ?? undefined,
    })) as ScrapedArticle[]

    const lastUpdated = articles.reduce<string | null>((latest, article) => {
      const candidate = article.publishedAt ?? null
      if (!candidate) return latest
      if (!latest) return candidate
      return new Date(candidate).getTime() > new Date(latest).getTime() ? candidate : latest
    }, null)

    return {
      id: source.id,
      name: source.name,
      homepage: source.homepage_url,
      url: source.feed_url ?? source.homepage_url,
      articles,
      lastUpdated: lastUpdated ?? new Date().toISOString(),
    }
  })
}

const syncNewsSources = async (): Promise<ScrapedSource[]> => {
  const responses: ScrapedSource[] = []

  const rssSources = NEWS_SOURCES.filter((source) => source.mode === "rss")
  if (rssSources.length) {
    const rssResults = await Promise.all(
      rssSources.map(async (source) => {
        const result = await scrapeRss(source)
        if (result.articles.length) {
          await persistArticlesForSource(source, result.articles)
        }
        return result
      })
    )
    responses.push(...rssResults)
  }

  const pageSources = NEWS_SOURCES.filter((source) => source.mode !== "rss")
  if (pageSources.length) {
    const browser = await chromium.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-http2"],
      ignoreHTTPSErrors: true,
    })

    try {
      const batches = chunk(pageSources, MAX_CONCURRENCY)
      for (const batch of batches) {
        const batchResults = await Promise.all(batch.map((source) => scrapeWithPage(browser, source)))
        for (const result of batchResults) {
          if (result.articles.length) {
            await persistArticlesForSource(
              pageSources.find((s) => s.id === result.id) ?? {
                ...NEWS_SOURCES.find((s) => s.id === result.id)!,
                limit: result.articles.length,
              },
              result.articles
            )
          }
          responses.push(result)
        }
      }
    } finally {
      log("Closing browser instance")
      await browser.close()
    }
  }

  return responses
}

const isSourceStale = (source: ScrapedSource, timestamp: number) => {
  const lastUpdated = new Date(source.lastUpdated).getTime()
  if (Number.isNaN(lastUpdated)) {
    return true
  }
  return timestamp - lastUpdated > NEWS_REFRESH_INTERVAL_MS
}

export const getAggregatedNews = async (force = false): Promise<AggregatedNews> => {
  const now = Date.now()
  if (!force && cache && cache.expiresAt > now) {
    log("Cache hit; returning cached news payload")
    return cache.data
  }

  let shouldSync = force
  let sources: ScrapedSource[] = []

  if (!shouldSync) {
    const dbSources = await loadNewsFromDatabase()
    const hasArticles = dbSources.some((source) => source.articles.length > 0)
    if (hasArticles) {
      const stale = dbSources.some((source) => isSourceStale(source, now))
      if (!stale) {
        const data: AggregatedNews = {
          sources: dbSources,
          fetchedAt: new Date().toISOString(),
        }
        cache = { data, expiresAt: now + CACHE_TTL_MS }
        return data
      }
      shouldSync = true
    } else {
      shouldSync = true
    }
  }

  if (shouldSync) {
    sources = await syncNewsSources()
  }

  const finalSources = isServiceClient ? await loadNewsFromDatabase() : sources

  const data: AggregatedNews = {
    sources: finalSources,
    fetchedAt: new Date().toISOString(),
  }

  cache = {
    data,
    expiresAt: now + Math.min(CACHE_TTL_MS, NEWS_REFRESH_INTERVAL_MS),
  }

  log("Aggregated news payload ready", {
    totalSources: data.sources.length,
    totalArticles: data.sources.reduce((acc, source) => acc + source.articles.length, 0),
  })

  return data
}
