import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { 
  Globe, 
  BarChart4, 
  TrendingUp, 
  AlertTriangle, 
  Newspaper, 
  PieChart,
  Activity,
  LineChart,
  BarChart
} from 'lucide-react';
import GeoRiskMap, { type RiskPoint } from '@/components/ui/GeoRiskMap';
import NewsCard, { type NewsItem } from '@/components/ui/NewsCard';
import StatCard from '@/components/ui/StatCard';
import LiveDataFeed, { type LiveFeedItem } from '@/components/ui/LiveDataFeed';
import { 
  ResponsiveContainer, 
  LineChart as ReLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  AreaChart, 
  Area,
  BarChart as ReBarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell
} from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { format, parseISO, formatDistanceToNow } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getDashboardOverview } from '@/lib/api';
import type { DashboardOverview } from '@/lib/api';

const DEFAULT_PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6366F1'];
const NEWS_RISK_LEVELS: Array<NewsItem['riskLevel']> = ['low', 'medium', 'high', 'critical'];
const LIVE_FEED_TYPES: Array<LiveFeedItem['type']> = ['alert', 'update', 'intelligence', 'market'];
const LIVE_FEED_PRIORITIES: Array<LiveFeedItem['priority']> = ['low', 'medium', 'high', 'critical'];

const REGION_NAME_MAP: Record<string, string> = {
  global: 'Global',
  north_america: 'North America',
  south_america: 'South America',
  latin_america: 'Latin America',
  europe: 'Europe',
  eastern_europe: 'Eastern Europe',
  middle_east: 'Middle East',
  middle_east_africa: 'Middle East & Africa',
  africa: 'Africa',
  west_africa: 'West Africa',
  east_africa: 'East Africa',
  asia: 'Asia',
  east_asia: 'East Asia',
  south_asia: 'South Asia',
  southeast_asia: 'Southeast Asia',
  asia_pacific: 'Asia Pacific',
  oceania: 'Oceania',
};

const resolveMetricIcon = (iconName?: string | null) => {
  switch (iconName) {
    case 'TrendingUp':
      return <TrendingUp className="h-5 w-5" />;
    case 'BarChart4':
      return <BarChart4 className="h-5 w-5" />;
    case 'AlertTriangle':
      return <AlertTriangle className="h-5 w-5" />;
    case 'Newspaper':
      return <Newspaper className="h-5 w-5" />;
    case 'Activity':
      return <Activity className="h-5 w-5" />;
    case 'LineChart':
      return <LineChart className="h-5 w-5" />;
    case 'BarChart':
      return <BarChart className="h-5 w-5" />;
    default:
      return <Globe className="h-5 w-5" />;
  }
};

const formatMetricValue = (value: number, unit?: string | null) => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '0';
  }

  const absValue = Math.abs(value);
  const maximumFractionDigits = absValue < 10 && !Number.isInteger(value) ? 1 : 0;
  const formatted = value.toLocaleString(undefined, {
    maximumFractionDigits,
  });

  if (!unit) return formatted;
  if (unit.trim() === '%') return `${formatted}%`;
  return `${formatted} ${unit}`;
};

const getRegionName = (code?: string | null) => {
  if (!code) return 'Global';
  const mapped = REGION_NAME_MAP[code];
  if (mapped) return mapped;
  return code
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

const toRelativeTime = (value?: string | null) => {
  if (!value) return 'Just now';
  let date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    try {
      date = parseISO(value);
    } catch (error) {
      return 'Recently';
    }
  }
  if (Number.isNaN(date.getTime())) {
    return 'Recently';
  }
  return formatDistanceToNow(date, { addSuffix: true });
};

const resolveNewsRiskLevel = (value?: string | null): NewsItem['riskLevel'] => {
  if (value) {
    const normalized = value.toLowerCase() as NewsItem['riskLevel'];
    if (NEWS_RISK_LEVELS.includes(normalized)) {
      return normalized;
    }
  }
  return 'medium';
};

const resolveLiveFeedType = (value?: string | null): LiveFeedItem['type'] => {
  if (value) {
    const normalized = value.toLowerCase() as LiveFeedItem['type'];
    if (LIVE_FEED_TYPES.includes(normalized)) {
      return normalized;
    }
  }
  return 'update';
};

const resolveLiveFeedPriority = (value?: string | null): LiveFeedItem['priority'] => {
  if (value) {
    const normalized = value.toLowerCase() as LiveFeedItem['priority'];
    if (LIVE_FEED_PRIORITIES.includes(normalized)) {
      return normalized;
    }
  }
  return 'medium';
};


const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'live'>('global');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/sign-in');
    }
  }, [isAuthenticated, navigate]);

  const {
    data,
    isLoading: isDashboardLoading,
    error,
    refetch,
    isFetching,
  } = useQuery<DashboardOverview>({
    queryKey: ['dashboard-overview'],
    queryFn: getDashboardOverview,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const metricsCards = useMemo(() => {
    if (!data?.metrics) return [];
    return data.metrics.map((metric) => ({
      id: metric.metric_key,
      label: metric.label,
      value: formatMetricValue(metric.value, metric.unit ?? undefined),
      icon: resolveMetricIcon((metric.metadata?.icon as string) ?? undefined),
      trend:
        metric.delta !== null && metric.delta_is_positive !== null
          ? {
              value: Number(metric.delta ?? 0),
              isPositive: Boolean(metric.delta_is_positive),
            }
          : undefined,
    }));
  }, [data?.metrics]);

  const lineChartData = useMemo(() => {
    if (!data?.riskTrend) return [];
    return data.riskTrend.map((point) => {
      const date = parseISO(point.recorded_at);
      return {
        name: Number.isNaN(date.getTime()) ? point.recorded_at : format(date, 'MMM'),
        value: Number(point.value ?? 0),
      };
    });
  }, [data?.riskTrend]);

  const areaChartData = useMemo(() => {
    if (!data?.riskCategoryTrends) return [];
    const grouped = new Map<string, { name: string; political?: number; economic?: number; security?: number }>();

    data.riskCategoryTrends.forEach((entry) => {
      const date = parseISO(entry.recorded_at);
      if (Number.isNaN(date.getTime())) {
        return;
      }

      const quarter = Math.floor(date.getUTCMonth() / 3) + 1;
      const key = `${date.getUTCFullYear()}-Q${quarter}`;
      const label = `Q${quarter} ${date.getUTCFullYear()}`;

      const existing = grouped.get(key) ?? { name: label };
      const segment = (entry.segment ?? '').toLowerCase();

      if (segment.includes('politic')) {
        existing.political = Number(entry.value ?? 0);
      } else if (segment.includes('economic')) {
        existing.economic = Number(entry.value ?? 0);
      } else if (segment.includes('security')) {
        existing.security = Number(entry.value ?? 0);
      }

      grouped.set(key, existing);
    });

    return Array.from(grouped.values());
  }, [data?.riskCategoryTrends]);

  const barChartData = useMemo(() => {
    if (!data?.regionalRisk) return [];
    return data.regionalRisk.map((item) => ({
      name: getRegionName(item.segment ?? undefined),
      value: Number(item.value ?? 0),
    }));
  }, [data?.regionalRisk]);

  const pieChartData = useMemo(() => {
    if (!data?.riskDistribution) return [];
    return data.riskDistribution.map((item, index) => ({
      name: item.segment ?? `Segment ${index + 1}`,
      value: Number(item.value ?? 0),
      color: (item.metadata?.color as string) ?? DEFAULT_PIE_COLORS[index % DEFAULT_PIE_COLORS.length],
    }));
  }, [data?.riskDistribution]);

  const geoRiskPoints = useMemo<RiskPoint[]>(() => {
    if (!data?.geoRiskPoints) return [];
    return data.geoRiskPoints
      .filter((point) => typeof point.latitude === 'number' && typeof point.longitude === 'number')
      .map((point) => ({
        id: point.id,
        lat: point.latitude,
        lng: point.longitude,
        level: resolveNewsRiskLevel(point.risk_level as string | null) as RiskPoint['level'],
        label: point.label,
        region: getRegionName(point.region_code ?? undefined),
        description: point.description ?? undefined,
      }));
  }, [data?.geoRiskPoints]);

  const newsItems = useMemo<NewsItem[]>(() => {
    if (!data?.newsSources?.length) return [];
    const articles = data.newsSources.flatMap((source) =>
      source.articles.map((article) => ({
        title: article.title,
        description: article.description ?? undefined,
        url: article.url,
        publishedAt: article.publishedAt ?? null,
        riskLevel: article.riskLevel ?? null,
        topics: article.topics ?? [],
        sourceName: source.name,
      }))
    );

    articles.sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    });

    return articles.slice(0, 6).map<NewsItem>((article) => ({
      id: article.url,
      title: article.title,
      source: article.sourceName,
      timestamp: toRelativeTime(article.publishedAt ?? undefined),
      snippet: article.description ?? 'No summary available.',
      sentiment: 'neutral',
      riskLevel: resolveNewsRiskLevel(article.riskLevel as string | null),
      credibility: 8,
      category: article.topics?.[0] ?? 'Global Affairs',
      url: article.url,
    }));
  }, [data?.newsSources]);

  const liveFeedItems = useMemo<LiveFeedItem[]>(() => {
    if (!data?.liveEvents) return [];
    return data.liveEvents.map((item) => ({
      id: item.id,
      message: item.message ?? item.title ?? 'Live update available',
      timestamp: toRelativeTime(item.occurred_at),
      type: resolveLiveFeedType(item.event_type ?? undefined),
      region: getRegionName(item.region_code ?? undefined),
      priority: resolveLiveFeedPriority(item.priority ?? undefined),
    }));
  }, [data?.liveEvents]);

  const tickerHeadlines = useMemo(() => newsItems.map((item) => item.title), [newsItems]);
  const liveMetrics = metricsCards.slice(0, 4);
  const isLoading = isDashboardLoading && !data;
  const isRefreshing = isFetching && !isLoading;
  const errorMessage = error instanceof Error ? error.message : null;

  return (
    <DashboardLayout>
      <div className="py-6 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h1 className="text-3xl font-bold mb-2">
              Intelligence Dashboard
            </h1>
            <p className="text-foreground/70">
              Monitor global risks, track emerging trends, and access actionable insights
            </p>
          </motion.div>

          {errorMessage && (
            <Alert variant="destructive" className="mb-6">
              <AlertTitle>Unable to load dashboard data</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}
          
          <div className="glass-card rounded-xl border border-white/20 shadow-xl overflow-hidden mb-10">
            <div className="p-4 border-b border-white/10 flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
              <div className="flex items-center">
                <Globe className="mr-2 h-5 w-5 text-primary" />
                <h3 className="font-semibold">GeoInsight Dashboard</h3>
              </div>
              
              <div className="flex items-center space-x-3">
                {isRefreshing && (
                  <span className="text-xs text-foreground/60">Refreshing…</span>
                )}
                <button
                  onClick={() => refetch()}
                  className="px-3 py-1 text-xs rounded-full glass-card hover:bg-white/5 transition-colors"
                >
                  Refresh
                </button>
                <div className="flex space-x-2">
                <button 
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    activeTab === 'global' 
                      ? 'bg-primary/10 text-primary' 
                      : 'glass-card hover:bg-white/5'
                  }`}
                  onClick={() => setActiveTab('global')}
                >
                  Global View
                </button>
                <button 
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    activeTab === 'live' 
                      ? 'bg-primary/10 text-primary' 
                      : 'glass-card hover:bg-white/5'
                  }`}
                  onClick={() => setActiveTab('live')}
                >
                  <span className="flex items-center">
                    {activeTab === 'live' && (
                      <span className="h-1.5 w-1.5 bg-primary rounded-full mr-1 animate-pulse" />
                    )}
                    Live Data
                  </span>
                </button>
                </div>
              </div>
            </div>
            
            {activeTab === 'global' ? (
              <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left column - Stats and map */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Stats row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {metricsCards.length > 0 ? (
                      metricsCards.map((metric, index) => (
                        <StatCard
                          key={metric.id ?? metric.label ?? index}
                          icon={metric.icon}
                          value={metric.value}
                          label={metric.label}
                          trend={metric.trend}
                          delay={index + 1}
                        />
                      ))
                    ) : (
                      <div className="glass-card rounded-xl p-4 text-sm text-foreground/60">
                        {isLoading ? 'Loading metrics…' : 'No metrics available.'}
                      </div>
                    )}
                  </div>
                  
                  {/* Map */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h4 className="font-medium mb-3 flex items-center">
                      <Globe className="mr-2 h-4 w-4 text-primary" />
                      Global Risk Heatmap
                    </h4>
                    <GeoRiskMap height="350px" className="w-full" points={geoRiskPoints} isLoading={isLoading} />
                  </motion.div>
                  
                  {/* Line Chart */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="glass-card rounded-xl p-4"
                  >
                    <h4 className="font-medium mb-3 flex items-center">
                      <LineChart className="mr-2 h-4 w-4 text-primary" />
                      Risk Trend Analysis (12 Month)
                    </h4>
                    {lineChartData.length > 0 ? (
                      <div className="h-60">
                        <ResponsiveContainer width="100%" height="100%">
                          <ReLineChart data={lineChartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip 
                              contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', border: 'none', borderRadius: '8px' }}
                              itemStyle={{ color: '#E5E7EB' }}
                              labelStyle={{ color: 'white' }}
                            />
                            <Line type="monotone" dataKey="value" stroke="#3B82F6" activeDot={{ r: 8 }} strokeWidth={2} />
                          </ReLineChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="h-60 flex items-center justify-center text-sm text-foreground/60">
                        {isLoading ? 'Loading risk trend…' : 'No trend data available.'}
                      </div>
                    )}
                  </motion.div>
                  
                  {/* Area Chart & Bar Chart Side by Side */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="glass-card rounded-xl p-4"
                    >
                      <h4 className="font-medium mb-3 flex items-center">
                        <BarChart className="mr-2 h-4 w-4 text-primary" />
                        Regional Risk Comparison
                      </h4>
                      {barChartData.length > 0 ? (
                        <div className="h-60">
                          <ResponsiveContainer width="100%" height="100%">
                            <ReBarChart data={barChartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                              <XAxis dataKey="name" stroke="#9CA3AF" />
                              <YAxis stroke="#9CA3AF" />
                              <Tooltip
                                contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', border: 'none', borderRadius: '8px' }}
                                itemStyle={{ color: '#E5E7EB' }}
                                labelStyle={{ color: 'white' }}
                              />
                              <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                            </ReBarChart>
                          </ResponsiveContainer>
                        </div>
                      ) : (
                        <div className="h-60 flex items-center justify-center text-sm text-foreground/60">
                          {isLoading ? 'Loading regional breakdown…' : 'No regional data available.'}
                        </div>
                      )}
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="glass-card rounded-xl p-4"
                    >
                      <h4 className="font-medium mb-3 flex items-center">
                        <Activity className="mr-2 h-4 w-4 text-primary" />
                        Risk Category Distribution
                      </h4>
                      {pieChartData.length > 0 ? (
                        <div className="h-60 flex items-center justify-center">
                          <ResponsiveContainer width="100%" height="100%">
                            <RePieChart>
                              <Pie
                                data={pieChartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                              >
                                {pieChartData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip
                                contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', border: 'none', borderRadius: '8px' }}
                                itemStyle={{ color: '#E5E7EB' }}
                                labelStyle={{ color: 'white' }}
                              />
                            </RePieChart>
                          </ResponsiveContainer>
                        </div>
                      ) : (
                        <div className="h-60 flex items-center justify-center text-sm text-foreground/60">
                          {isLoading ? 'Loading distribution…' : 'No distribution data available.'}
                        </div>
                      )}
                    </motion.div>
                  </div>
                  
                  {/* Area Chart */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="glass-card rounded-xl p-4"
                  >
                    <h4 className="font-medium mb-3 flex items-center">
                      <TrendingUp className="mr-2 h-4 w-4 text-primary" />
                      Risk Category Trends (Quarterly)
                    </h4>
                    {areaChartData.length > 0 ? (
                      <div className="h-60">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={areaChartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip
                              contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', border: 'none', borderRadius: '8px' }}
                              itemStyle={{ color: '#E5E7EB' }}
                              labelStyle={{ color: 'white' }}
                            />
                            <Area type="monotone" dataKey="political" stackId="1" stroke="#3B82F6" fill="#3B82F680" />
                            <Area type="monotone" dataKey="economic" stackId="1" stroke="#10B981" fill="#10B98180" />
                            <Area type="monotone" dataKey="security" stackId="1" stroke="#F59E0B" fill="#F59E0B80" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="h-60 flex items-center justify-center text-sm text-foreground/60">
                        {isLoading ? 'Loading category trends…' : 'No trend data available.'}
                      </div>
                    )}
                  </motion.div>
                </div>
                
                {/* Right column - News feed */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="space-y-4"
                >
                  <h4 className="font-medium mb-3 flex items-center">
                    <Newspaper className="mr-2 h-4 w-4 text-primary" />
                    Latest Intelligence
                  </h4>
                  
                  <div className="space-y-4">
                    {newsItems.length > 0 ? (
                      newsItems.map((item) => <NewsCard key={item.id} item={item} />)
                    ) : (
                      <div className="glass-card rounded-xl p-4 text-sm text-foreground/60">
                        {isLoading ? 'Loading intelligence highlights…' : 'No articles available yet.'}
                      </div>
                    )}
                  </div>
                  
                  <div className="glass-card rounded-xl p-4 border border-dashed border-white/20 flex items-center justify-center">
                    <button className="text-sm text-primary hover:text-primary/80 transition-colors">
                      View All Intelligence Reports →
                    </button>
                  </div>
                </motion.div>
              </div>
            ) : (
              <div className="p-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {liveMetrics.length > 0 ? (
                      liveMetrics.map((metric, index) => (
                        <StatCard
                          key={`live-${metric.id ?? metric.label ?? index}`}
                          icon={metric.icon}
                          value={metric.value}
                          label={metric.label}
                          trend={metric.trend}
                          delay={index + 1}
                        />
                      ))
                    ) : (
                      <div className="glass-card rounded-xl p-4 text-sm text-foreground/60">
                        {isLoading ? 'Loading live metrics…' : 'No metrics available.'}
                      </div>
                    )}
                  </div>
                  
                  <LiveDataFeed items={liveFeedItems} tickerHeadlines={tickerHeadlines} isLoading={isLoading} />
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
