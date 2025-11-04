export interface ApiResponseBase {
  fetchedAt: string
}

export interface DashboardOverview extends ApiResponseBase {
  metrics: Array<{
    metric_key: string
    label: string
    value: number
    unit: string | null
    delta: number | null
    delta_is_positive: boolean | null
    trend_window: string | null
    metadata: Record<string, unknown> | null
  }>
  riskTrend: Array<{ recorded_at: string; value: number }>
  riskCategoryTrends: Array<{ segment: string | null; recorded_at: string; value: number }>
  regionalRisk: Array<{ segment: string | null; value: number; metadata: Record<string, unknown> | null }>
  riskDistribution: Array<{ segment: string | null; value: number; metadata: Record<string, unknown> | null }>
  geoRiskPoints: Array<{
    id: string
    label: string
    description: string | null
    region_code: string | null
    latitude: number
    longitude: number
    risk_level: string
    category: string | null
    metadata: Record<string, unknown> | null
    last_observed_at: string | null
  }>
  liveEvents: Array<{
    id: string
    title: string
    message: string
    event_type: string
    region_code: string | null
    priority: string
    occurred_at: string
    metadata: Record<string, unknown> | null
  }>
  marketIndicators: Array<{
    id: string
    name: string
    value: number
    unit: string | null
    change_percent: number | null
    category: string | null
    observed_at: string
    metadata: Record<string, unknown> | null
  }>
  newsSources: Array<{
    id: string
    name: string
    homepage: string
    url: string
    articles: Array<{
      title: string
      description?: string
      url: string
      imageUrl?: string | null
      publishedAt?: string | null
      riskLevel?: string | null
      regionCode?: string | null
      topics?: string[]
      metadata?: Record<string, unknown>
    }>
    lastUpdated: string
    error?: string
  }>
}

export interface GeoAnalysisData extends ApiResponseBase {
  regions: Array<{ code: string; name: string; parent_code: string | null; latitude: number | null; longitude: number | null }>
  regionSnapshots: Array<{ region_code: string | null; status: string | null; incidents: number | null; metadata: Record<string, unknown> | null }>
  regionRiskBreakdown: Array<{ region_code: string | null; risk_bucket: string; value: number }>
  incidentTrends: Array<{ segment: string | null; recorded_at: string; value: number }>
  riskDistribution: Array<{ segment: string | null; value: number }>
  regionalRiskScores: Array<{ segment: string | null; value: number }>
}

export interface AlertsData extends ApiResponseBase {
  stats: {
    active: number
    underReview: number
    monitoring: number
    resolved: number
    critical: number
  }
  alerts: Array<{
    id: string
    title: string
    description: string | null
    severity: string
    category: string
    region_code: string | null
    status: string
    source: string | null
    confidence: number | null
    tags: string[] | null
    acknowledged: boolean | null
    acknowledged_at: string | null
    created_at: string | null
  }>
  alertRules: Array<{
    id: string
    name: string
    description: string | null
    enabled: boolean
    severity_threshold: string
    category: string | null
    regions: string[] | null
    notification_channels: string[] | null
    created_at: string | null
  }>
}

export interface ReportsData extends ApiResponseBase {
  reports: Array<{
    id: string
    title: string
    summary: string | null
    report_type: string
    status: string
    author_user_id: string | null
    created_at: string
    updated_at: string
    published_at: string | null
    file_url: string | null
    file_size_bytes: number | null
    downloads_count: number | null
    metadata: Record<string, unknown> | null
  }>
  reportStats: Array<{
    id: string
    metric_key: string
    period_start: string
    period_end: string
    generated_count: number | null
    downloaded_count: number | null
  }>
  reportTypeDistribution: Array<{ segment: string | null; value: number }>
}

export interface SettingsData extends ApiResponseBase {
  teamMembers: Array<{
    id: string
    user_id: string | null
    display_name: string | null
    title: string | null
    organization: string | null
    avatar_url: string | null
    bio: string | null
    metadata: Record<string, unknown> | null
    created_at: string
  }>
  apiKeys: Array<{
    id: string
    name: string
    status: string
    permissions: string[] | null
    last_used_at: string | null
    created_at: string
    metadata: Record<string, unknown> | null
  }>
  integrations: Array<{
    id: string
    integration_type: string
    name: string
    status: string
    config: Record<string, unknown> | null
    metadata: Record<string, unknown> | null
    updated_at: string
  }>
}

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url)
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`Request failed (${response.status}): ${body}`)
  }
  return response.json() as Promise<T>
}

export const getDashboardOverview = () => fetchJson<DashboardOverview>('/api/dashboard')
export const getGeoAnalysisData = () => fetchJson<GeoAnalysisData>('/api/geo-analysis')
export const getAlertsData = () => fetchJson<AlertsData>('/api/alerts')
export const getReportsData = () => fetchJson<ReportsData>('/api/reports')
export const getSettingsData = () => fetchJson<SettingsData>('/api/settings')
