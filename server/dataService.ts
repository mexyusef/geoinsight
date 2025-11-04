import { supabaseServerClient } from './supabaseClient'
import { loadNewsFromDatabase } from './scraper'

const handleList = async <T>(promise: Promise<{ data: T[] | null; error: any }>): Promise<T[]> => {
  const { data, error } = await promise
  if (error) {
    console.error('[geoinsight] Supabase query failed', error)
    return []
  }
  return data ?? []
}

const handleSingle = async <T>(promise: Promise<{ data: T | null; error: any }>, fallback: T): Promise<T> => {
  const { data, error } = await promise
  if (error) {
    console.error('[geoinsight] Supabase query failed', error)
    return fallback
  }
  return data ?? fallback
}

export const fetchDashboardOverview = async () => {
  const [metrics, riskTrend, riskCategoryTrends, regionalRisk, riskDistribution, geoRiskPoints, liveEvents, marketIndicators, newsSources] = await Promise.all([
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_current')
        .select('*')
        .order('label')
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('recorded_at, value')
        .eq('metric_key', 'risk_trend_index')
        .order('recorded_at', { ascending: true })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, recorded_at, value')
        .eq('metric_key', 'risk_category_quarterly')
        .order('recorded_at', { ascending: true })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, value, metadata')
        .eq('metric_key', 'regional_risk_score')
        .order('value', { ascending: false })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, value, metadata')
        .eq('metric_key', 'risk_category_distribution')
        .order('value', { ascending: false })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__geo_risk_points')
        .select('id, label, description, region_code, latitude, longitude, risk_level, category, metadata, last_observed_at')
        .order('last_observed_at', { ascending: false })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__live_events')
        .select('id, title, message, event_type, region_code, priority, occurred_at, metadata')
        .order('occurred_at', { ascending: false })
        .limit(25)
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__market_indicators')
        .select('*')
        .order('observed_at', { ascending: false })
    ),
    loadNewsFromDatabase(6),
  ])

  return {
    fetchedAt: new Date().toISOString(),
    metrics,
    riskTrend,
    riskCategoryTrends,
    regionalRisk,
    riskDistribution,
    geoRiskPoints,
    liveEvents,
    marketIndicators,
    newsSources,
  }
}

export const fetchGeoAnalysisData = async () => {
  const [regions, regionSnapshots, regionRiskBreakdown, incidentTrends, riskDistribution, regionalRiskScores] = await Promise.all([
    handleList(
      supabaseServerClient
        .from('geoinsight__regions')
        .select('code, name, parent_code, latitude, longitude')
        .order('name')
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__region_snapshots')
        .select('region_code, status, incidents, metadata')
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__region_risk_breakdown')
        .select('region_code, risk_bucket, value')
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, recorded_at, value')
        .eq('metric_key', 'incident_trends')
        .order('recorded_at', { ascending: true })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, value')
        .eq('metric_key', 'risk_distribution')
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, value')
        .eq('metric_key', 'regional_risk_score')
    ),
  ])

  return {
    fetchedAt: new Date().toISOString(),
    regions,
    regionSnapshots,
    regionRiskBreakdown,
    incidentTrends,
    riskDistribution,
    regionalRiskScores,
  }
}

export const fetchAlertsData = async () => {
  const [alerts, alertRules] = await Promise.all([
    handleList(
      supabaseServerClient
        .from('geoinsight__alerts')
        .select('id, title, description, severity, category, region_code, status, source, confidence, tags, acknowledged, acknowledged_at, created_at')
        .order('created_at', { ascending: false })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__alert_rules')
        .select('id, name, description, enabled, severity_threshold, category, regions, notification_channels, created_at')
        .order('name')
    ),
  ])

  const stats = {
    active: alerts.filter((alert) => alert.status === 'active').length,
    underReview: alerts.filter((alert) => alert.status === 'under_review').length,
    monitoring: alerts.filter((alert) => alert.status === 'monitoring').length,
    resolved: alerts.filter((alert) => alert.status === 'resolved').length,
    critical: alerts.filter((alert) => alert.severity === 'critical').length,
  }

  return {
    fetchedAt: new Date().toISOString(),
    stats,
    alerts,
    alertRules,
  }
}

export const fetchReportsData = async () => {
  const [reports, reportStats, reportTypeDistribution] = await Promise.all([
    handleList(
      supabaseServerClient
        .from('geoinsight__reports')
        .select('id, title, summary, report_type, status, author_user_id, created_at, updated_at, published_at, file_url, file_size_bytes, downloads_count, metadata')
        .order('created_at', { ascending: false })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__report_stats')
        .select('id, metric_key, period_start, period_end, generated_count, downloaded_count')
        .order('period_start', { ascending: true })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__metrics_series')
        .select('segment, value')
        .eq('metric_key', 'report_type_distribution')
    ),
  ])

  return {
    fetchedAt: new Date().toISOString(),
    reports,
    reportStats,
    reportTypeDistribution,
  }
}

export const fetchSettingsData = async () => {
  const [teamMembers, apiKeys, integrations] = await Promise.all([
    handleList(
      supabaseServerClient
        .from('geoinsight__user_profiles')
        .select('id, user_id, display_name, title, organization, avatar_url, bio, metadata, created_at')
        .order('display_name')
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__api_keys')
        .select('id, name, status, permissions, last_used_at, created_at, metadata')
        .order('created_at', { ascending: false })
    ),
    handleList(
      supabaseServerClient
        .from('geoinsight__integrations')
        .select('id, integration_type, name, status, config, metadata, updated_at')
        .order('name')
    ),
  ])

  return {
    fetchedAt: new Date().toISOString(),
    teamMembers,
    apiKeys,
    integrations,
  }
}
