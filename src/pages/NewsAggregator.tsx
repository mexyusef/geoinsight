import React from "react"
import Autoplay from "embla-carousel-autoplay"
import { useQuery } from "@tanstack/react-query"

import DashboardLayout from "@/components/layout/DashboardLayout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { fetchAggregatedNews, NewsArticle, NewsSource } from "@/lib/news"
import { formatDistanceToNow } from "date-fns"
import { ExternalLink, RefreshCw, Newspaper } from "lucide-react"

const useActiveIndices = (sources: NewsSource[] | undefined) => {
  const [activeState, setActiveState] = React.useState<Record<string, number>>({})

  React.useEffect(() => {
    if (!sources?.length) return
    setActiveState((prev) => {
      const next = { ...prev }
      for (const source of sources) {
        if (typeof next[source.id] !== "number") {
          next[source.id] = 0
        }
      }
      return next
    })
  }, [sources])

  const setActive = React.useCallback((sourceId: string, index: number) => {
    setActiveState((prev) => ({ ...prev, [sourceId]: index }))
  }, [])

  return [activeState, setActive] as const
}

const ArticleList = ({
  source,
  activeIndex,
  onSelect,
}: {
  source: NewsSource
  activeIndex: number
  onSelect: (index: number) => void
}) => (
  <ScrollArea className="h-[28rem] pr-2">
    <div className="space-y-2">
      {source.articles.map((article, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={`${source.id}-${index}`}
            onClick={() => onSelect(index)}
            className={`w-full text-left rounded-lg px-3 py-2 transition-colors ${
              isActive ? "bg-primary/10 text-primary" : "hover:bg-muted"
            }`}
          >
            <p className="font-medium line-clamp-2">{article.title}</p>
            {article.description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {article.description}
              </p>
            )}
          </button>
        )
      })}
    </div>
  </ScrollArea>
)

const ArticleCarousel = ({
  source,
  activeIndex,
  onSelect,
}: {
  source: NewsSource
  activeIndex: number
  onSelect: (index: number) => void
}) => {
  const [api, setApi] = React.useState<CarouselApi | null>(null)
  const autoplay = React.useRef(
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })
  )

  React.useEffect(() => {
    if (!api) return
    api.scrollTo(activeIndex)
  }, [api, activeIndex])

  React.useEffect(() => {
    if (!api) return
    const handler = () => {
      const index = api.selectedScrollSnap()
      onSelect(index)
    }
    api.on("select", handler)
    return () => {
      api.off("select", handler)
    }
  }, [api, onSelect])

  return (
    <Carousel
      className="w-full overflow-hidden"
      opts={{ align: "start", loop: true }}
      plugins={[autoplay.current]}
      setApi={setApi}
    >
      <CarouselContent className="-ml-2">
        {source.articles.map((article, index) => (
          <CarouselItem
            key={`${source.id}-carousel-${index}`}
            className="pl-2 md:basis-[min(32rem,100%)] lg:basis-[min(36rem,100%)]"
          >
            <ArticleCard article={article} source={source} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  )
}

const ArticleCard = ({ article, source }: { article: NewsArticle; source: NewsSource }) => {
  const relativePublished = React.useMemo(() => {
    if (!article.publishedAt) return null
    const parsed = new Date(article.publishedAt)
    if (Number.isNaN(parsed.getTime())) {
      return null
    }
    return formatDistanceToNow(parsed, { addSuffix: true })
  }, [article.publishedAt])

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Newspaper className="h-4 w-4" />
          <span>{source.name}</span>
          {relativePublished && <Badge variant="outline">{relativePublished}</Badge>}
        </div>
        <CardTitle className="text-xl leading-tight">{article.title}</CardTitle>
        {article.description && (
          <CardDescription className="text-base leading-relaxed">
            {article.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="mt-auto flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>Source:</span>
          <a
            href={source.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {new URL(source.homepage).hostname}
          </a>
        </div>
        <Button asChild size="sm" className="self-start">
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            Read Full Article
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}

const SourceSection = ({
  source,
  activeIndex,
  onSelect,
}: {
  source: NewsSource
  activeIndex: number
  onSelect: (index: number) => void
}) => {
  const hasError = !!source.error
  return (
    <Card className="glass-card border border-white/10">
      <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle>{source.name}</CardTitle>
          <CardDescription>
            Latest coverage aggregated directly from {new URL(source.homepage).hostname}
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>Articles: {source.articles.length}</span>
          <span>
            Updated {formatDistanceToNow(new Date(source.lastUpdated), { addSuffix: true })}
          </span>
          {hasError && <Badge variant="destructive">Partial feed</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-[minmax(18rem,28rem)_1fr]">
          <ArticleList source={source} activeIndex={activeIndex} onSelect={onSelect} />
          <ArticleCarousel source={source} activeIndex={activeIndex} onSelect={onSelect} />
        </div>
        {hasError && (
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>We had trouble collecting some stories</AlertTitle>
            <AlertDescription>{source.error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}

const LoadingState = () => (
  <div className="grid gap-6">
    {Array.from({ length: 3 }).map((_, index) => (
      <Card key={`loading-${index}`}>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-72" />
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-[minmax(18rem,28rem)_1fr]">
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((__, idx) => (
              <Skeleton key={`list-${idx}`} className="h-14 w-full" />
            ))}
          </div>
          <Skeleton className="h-72 w-full" />
        </CardContent>
      </Card>
    ))}
  </div>
)

const NewsAggregator = () => {
  const { data, isLoading, isFetching, isRefetching, error, refetch } = useQuery({
    queryKey: ["news-aggregator"],
    queryFn: fetchAggregatedNews,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5,
  })

  const [activeIndices, setActiveIndex] = useActiveIndices(data?.sources)

  const hasError = Boolean(error)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gradient">Global News Intelligence</h1>
            <p className="text-muted-foreground mt-1 max-w-2xl">
              Aggregated headlines sourced directly from leading geopolitical and geo-economic publishers. Compare narratives side-by-side and jump into full coverage instantly.
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => refetch({ cancelRefetch: false })}
            disabled={isFetching || isRefetching}
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isFetching || isRefetching ? "animate-spin" : ""}`} />
            Refresh feeds
          </Button>
        </div>

        {hasError && (
          <Alert variant="destructive">
            <AlertTitle>Unable to refresh news</AlertTitle>
            <AlertDescription>
              {error instanceof Error ? error.message : "Unexpected error occurred while fetching news."}
            </AlertDescription>
          </Alert>
        )}

        {isLoading && <LoadingState />}

        {!isLoading && data?.sources && (
          <div className="space-y-6">
            {data.sources.map((source) => (
              <SourceSection
                key={source.id}
                source={source}
                activeIndex={activeIndices[source.id] ?? 0}
                onSelect={(index) => setActiveIndex(source.id, index)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default NewsAggregator
