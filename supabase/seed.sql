begin;

-- Base tenant & subscription
insert into geoinsight__tenants (id, slug, name, status, plan, trial_started_at, trial_expires_at, metadata)
values
  ('00000000-0000-0000-0000-000000000001', 'demo', 'GeoInsight Demo', 'active', 'professional', timezone('utc', now()) - interval '30 days', timezone('utc', now()) + interval '365 days', '{}'::jsonb)
on conflict (id) do update set
  slug = excluded.slug,
  name = excluded.name,
  status = excluded.status,
  plan = excluded.plan,
  trial_started_at = excluded.trial_started_at,
  trial_expires_at = excluded.trial_expires_at,
  metadata = excluded.metadata,
  updated_at = timezone('utc', now());

insert into geoinsight__subscriptions (id, tenant_id, plan, status, billing_cycle, trial_starts_at, trial_ends_at, current_period_end, metadata)
values
  ('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'professional', 'active', 'annual', timezone('utc', now()) - interval '30 days', timezone('utc', now()) - interval '16 days', timezone('utc', now()) + interval '335 days', '{}'::jsonb)
on conflict (id) do update set
  plan = excluded.plan,
  status = excluded.status,
  billing_cycle = excluded.billing_cycle,
  trial_starts_at = excluded.trial_starts_at,
  trial_ends_at = excluded.trial_ends_at,
  current_period_end = excluded.current_period_end,
  metadata = excluded.metadata,
  updated_at = timezone('utc', now());

-- Regions hierarchy
insert into geoinsight__regions (code, name, parent_code, latitude, longitude, metadata)
values
  ('global', 'Global View', null, 0, 0, '{}'),
  ('north_america', 'North America', 'global', 54.5260, -105.2551, '{}'),
  ('europe', 'Europe', 'global', 54.5260, 15.2551, '{}'),
  ('asia_pacific', 'Asia Pacific', 'global', -5.0, 120.0, '{}'),
  ('latin_america', 'Latin America', 'global', -9.0, -60.0, '{}'),
  ('middle_east', 'Middle East', 'global', 26.0, 50.0, '{}'),
  ('africa', 'Africa', 'global', 1.0, 17.0, '{}'),
  ('oceania', 'Oceania', 'global', -25.0, 134.0, '{}'),
  ('south_asia', 'South Asia', 'asia_pacific', 20.0, 78.0, '{}'),
  ('eastern_europe', 'Eastern Europe', 'europe', 55.0, 25.0, '{}'),
  ('east_asia', 'East Asia', 'asia_pacific', 35.0, 139.0, '{}'),
  ('south_america', 'South America', 'global', -15.0, -55.0, '{}')
on conflict (code) do update set
  name = excluded.name,
  parent_code = excluded.parent_code,
  latitude = excluded.latitude,
  longitude = excluded.longitude,
  metadata = excluded.metadata;

-- Topics
insert into geoinsight__topics (slug, name, description, category)
values
  ('energy-security', 'Energy Security', 'Tracking energy supply disruptions and infrastructure resilience.', 'economic'),
  ('trade-relations', 'Trade Relations', 'Alliances, sanctions, and strategic trade developments.', 'economic'),
  ('monetary-policy', 'Monetary Policy', 'Central bank actions and macro-economic indicators.', 'economic'),
  ('security-incidents', 'Security Incidents', 'Physical and cyber security alerts impacting stability.', 'security'),
  ('climate-risk', 'Climate Risk', 'Environmental hazards affecting geopolitical risk.', 'environmental'),
  ('political-transitions', 'Political Transitions', 'Leadership, elections, and governance changes.', 'political')
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  category = excluded.category;

-- News sources
insert into geoinsight__news_sources (id, name, homepage_url, feed_url, logo_url, description)
values
  ('scmp', 'South China Morning Post', 'https://www.scmp.com', 'https://www.scmp.com/rss/91/feed', null, 'Coverage on Asian geopolitics, trade, and security.'),
  ('smh', 'Sydney Morning Herald', 'https://www.smh.com.au', 'https://www.smh.com.au/rss/feed.xml', null, 'Australia''s perspective on regional geo-economics.'),
  ('washingtonpost', 'The Washington Post', 'https://www.washingtonpost.com', 'https://feeds.washingtonpost.com/rss/world', null, 'Global politics and U.S. foreign policy updates.'),
  ('guardian', 'The Guardian', 'https://www.theguardian.com', 'https://www.theguardian.com/world/rss', null, 'International reporting with investigative depth.'),
  ('nytimes', 'The New York Times', 'https://www.nytimes.com', 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml', null, 'World news and geo-economic analysis.'),
  ('ft', 'Financial Times', 'https://www.ft.com', 'https://www.ft.com/world?format=rss', null, 'Financial intelligence across global markets.')
on conflict (id) do update set
  name = excluded.name,
  homepage_url = excluded.homepage_url,
  feed_url = excluded.feed_url,
  description = excluded.description;

-- Dashboard headline metrics
insert into geoinsight__metrics_current (metric_key, label, value, unit, delta, delta_is_positive, trend_window, metadata)
values
  ('active_events', 'Active Events', 154, null, 12, true, '24h', '{"icon":"Globe"}'::jsonb),
  ('risk_index', 'Risk Index', 67.8, null, -4.2, false, '7d', '{"icon":"TrendingUp"}'::jsonb),
  ('market_volatility', 'Market Volatility', 1.2, null, -0.3, false, '24h', '{"icon":"BarChart4"}'::jsonb),
  ('critical_alerts', 'Critical Alerts', 5, null, null, null, '24h', '{"icon":"AlertTriangle"}'::jsonb)
on conflict (metric_key) do update set
  label = excluded.label,
  value = excluded.value,
  unit = excluded.unit,
  delta = excluded.delta,
  delta_is_positive = excluded.delta_is_positive,
  trend_window = excluded.trend_window,
  metadata = excluded.metadata,
  updated_at = timezone('utc', now());

-- Risk trend line (monthly)
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value)
values
  ('risk_trend_index', null, timestamptz '2024-01-01 00:00:00+00', 65),
  ('risk_trend_index', null, timestamptz '2024-02-01 00:00:00+00', 59),
  ('risk_trend_index', null, timestamptz '2024-03-01 00:00:00+00', 80),
  ('risk_trend_index', null, timestamptz '2024-04-01 00:00:00+00', 81),
  ('risk_trend_index', null, timestamptz '2024-05-01 00:00:00+00', 56),
  ('risk_trend_index', null, timestamptz '2024-06-01 00:00:00+00', 55),
  ('risk_trend_index', null, timestamptz '2024-07-01 00:00:00+00', 40),
  ('risk_trend_index', null, timestamptz '2024-08-01 00:00:00+00', 70),
  ('risk_trend_index', null, timestamptz '2024-09-01 00:00:00+00', 90),
  ('risk_trend_index', null, timestamptz '2024-10-01 00:00:00+00', 75),
  ('risk_trend_index', null, timestamptz '2024-11-01 00:00:00+00', 60),
  ('risk_trend_index', null, timestamptz '2024-12-01 00:00:00+00', 85)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value;

-- Quarterly risk category trends (stacked area)
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value)
values
  ('risk_category_quarterly', 'political', timestamptz '2024-03-31 00:00:00+00', 40),
  ('risk_category_quarterly', 'economic',  timestamptz '2024-03-31 00:00:00+00', 24),
  ('risk_category_quarterly', 'security',  timestamptz '2024-03-31 00:00:00+00', 60),
  ('risk_category_quarterly', 'political', timestamptz '2024-06-30 00:00:00+00', 30),
  ('risk_category_quarterly', 'economic',  timestamptz '2024-06-30 00:00:00+00', 13),
  ('risk_category_quarterly', 'security',  timestamptz '2024-06-30 00:00:00+00', 70),
  ('risk_category_quarterly', 'political', timestamptz '2024-09-30 00:00:00+00', 20),
  ('risk_category_quarterly', 'economic',  timestamptz '2024-09-30 00:00:00+00', 98),
  ('risk_category_quarterly', 'security',  timestamptz '2024-09-30 00:00:00+00', 50),
  ('risk_category_quarterly', 'political', timestamptz '2024-12-31 00:00:00+00', 27),
  ('risk_category_quarterly', 'economic',  timestamptz '2024-12-31 00:00:00+00', 39),
  ('risk_category_quarterly', 'security',  timestamptz '2024-12-31 00:00:00+00', 40)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value;

-- Regional risk comparison (bar chart)
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value, metadata)
values
  ('regional_risk_score', 'Europe', timestamptz '2024-10-01 00:00:00+00', 78, '{}'::jsonb),
  ('regional_risk_score', 'Asia', timestamptz '2024-10-01 00:00:00+00', 65, '{}'::jsonb),
  ('regional_risk_score', 'Americas', timestamptz '2024-10-01 00:00:00+00', 42, '{}'::jsonb),
  ('regional_risk_score', 'Africa', timestamptz '2024-10-01 00:00:00+00', 53, '{}'::jsonb),
  ('regional_risk_score', 'Oceania', timestamptz '2024-10-01 00:00:00+00', 28, '{}'::jsonb)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value;

-- Risk category distribution (pie)
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value, metadata)
values
  ('risk_category_distribution', 'Geopolitical', timestamptz '2024-10-01 00:00:00+00', 35, '{"color":"#3B82F6"}'::jsonb),
  ('risk_category_distribution', 'Economic', timestamptz '2024-10-01 00:00:00+00', 25, '{"color":"#10B981"}'::jsonb),
  ('risk_category_distribution', 'Security', timestamptz '2024-10-01 00:00:00+00', 20, '{"color":"#F59E0B"}'::jsonb),
  ('risk_category_distribution', 'Environmental', timestamptz '2024-10-01 00:00:00+00', 15, '{"color":"#EF4444"}'::jsonb),
  ('risk_category_distribution', 'Social', timestamptz '2024-10-01 00:00:00+00', 5, '{"color":"#8B5CF6"}'::jsonb)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value,
  metadata = excluded.metadata;

-- Incident trends (Geo Analysis line chart)
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value)
values
  ('incident_trends', 'incidents', timestamptz '2024-01-01 00:00:00+00', 45),
  ('incident_trends', 'resolved',  timestamptz '2024-01-01 00:00:00+00', 38),
  ('incident_trends', 'incidents', timestamptz '2024-02-01 00:00:00+00', 52),
  ('incident_trends', 'resolved',  timestamptz '2024-02-01 00:00:00+00', 41),
  ('incident_trends', 'incidents', timestamptz '2024-03-01 00:00:00+00', 38),
  ('incident_trends', 'resolved',  timestamptz '2024-03-01 00:00:00+00', 35),
  ('incident_trends', 'incidents', timestamptz '2024-04-01 00:00:00+00', 61),
  ('incident_trends', 'resolved',  timestamptz '2024-04-01 00:00:00+00', 48),
  ('incident_trends', 'incidents', timestamptz '2024-05-01 00:00:00+00', 55),
  ('incident_trends', 'resolved',  timestamptz '2024-05-01 00:00:00+00', 52),
  ('incident_trends', 'incidents', timestamptz '2024-06-01 00:00:00+00', 42),
  ('incident_trends', 'resolved',  timestamptz '2024-06-01 00:00:00+00', 39)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value;

-- Risk distribution (Geo Analysis pie)
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value)
values
  ('risk_distribution', 'Low Risk', timestamptz '2024-10-01 00:00:00+00', 35),
  ('risk_distribution', 'Medium Risk', timestamptz '2024-10-01 00:00:00+00', 40),
  ('risk_distribution', 'High Risk', timestamptz '2024-10-01 00:00:00+00', 20),
  ('risk_distribution', 'Critical', timestamptz '2024-10-01 00:00:00+00', 5)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value;

-- Region risk breakdown (stacked columns)
insert into geoinsight__region_risk_breakdown (region_code, risk_bucket, value)
values
  ('north_america', 'low', 15), ('north_america', 'medium', 25), ('north_america', 'high', 10), ('north_america', 'critical', 5),
  ('europe', 'low', 20),        ('europe', 'medium', 30),        ('europe', 'high', 15),        ('europe', 'critical', 8),
  ('asia_pacific', 'low', 25),  ('asia_pacific', 'medium', 35),  ('asia_pacific', 'high', 20),  ('asia_pacific', 'critical', 12),
  ('latin_america', 'low', 18), ('latin_america', 'medium', 28), ('latin_america', 'high', 18), ('latin_america', 'critical', 10),
  ('middle_east', 'low', 12),   ('middle_east', 'medium', 22),   ('middle_east', 'high', 25),   ('middle_east', 'critical', 15),
  ('africa', 'low', 22),        ('africa', 'medium', 32),        ('africa', 'high', 22),        ('africa', 'critical', 14)
on conflict (region_code, risk_bucket) do update set value = excluded.value,
  updated_at = timezone('utc', now());

-- Region summary cards
insert into geoinsight__region_snapshots (region_code, status, incidents, metadata)
values
  ('global', 'active', 234, '{"trend":"up"}'::jsonb),
  ('north_america', 'stable', 45, '{"change":2}'::jsonb),
  ('europe', 'moderate', 67, '{"change":4}'::jsonb),
  ('asia_pacific', 'high', 89, '{"change":6}'::jsonb),
  ('latin_america', 'moderate', 33, '{"change":1}'::jsonb)
on conflict (region_code) do update set
  status = excluded.status,
  incidents = excluded.incidents,
  metadata = excluded.metadata,
  updated_at = timezone('utc', now());

-- Geo risk map points
insert into geoinsight__geo_risk_points (id, label, description, region_code, latitude, longitude, risk_level, category, metadata, last_observed_at)
values
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1001', 'Trade Tensions', 'Trade negotiations under strain impacting supply flows.', 'north_america', 40, -100, 'medium', 'economic', '{}'::jsonb, timezone('utc', now()) - interval '3 hours'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1002', 'Energy Crisis', 'Gas storage levels declining amid import volatility.', 'europe', 50, 10, 'high', 'economic', '{}'::jsonb, timezone('utc', now()) - interval '5 hours'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1003', 'Monetary Policy', 'Central bank signalling further tightening.', 'east_asia', 35, 139, 'low', 'economic', '{}'::jsonb, timezone('utc', now()) - interval '8 hours'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1004', 'Geopolitical Conflict', 'Force mobilisation observed near border region.', 'eastern_europe', 55, 37, 'high', 'security', '{}'::jsonb, timezone('utc', now()) - interval '1 hours'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1005', 'Supply Chain', 'Port congestion slowing critical exports.', 'oceania', -33, 151, 'low', 'economic', '{}'::jsonb, timezone('utc', now()) - interval '6 hours'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1006', 'Political Instability', 'Coalition talks stalled with rising demonstrations.', 'middle_east', 30, 31, 'critical', 'political', '{}'::jsonb, timezone('utc', now()) - interval '45 minutes'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1007', 'Economic Reform', 'Fiscal reform package faces parliamentary delay.', 'south_america', -15, -55, 'medium', 'economic', '{}'::jsonb, timezone('utc', now()) - interval '12 hours'),
  ('a97d5c0c-8d21-401f-8fdc-0a41a6af1008', 'Market Volatility', 'Currency pressure as capital controls debated.', 'south_asia', 20, 77, 'medium', 'economic', '{}'::jsonb, timezone('utc', now()) - interval '2 hours')
on conflict (id) do update set
  label = excluded.label,
  description = excluded.description,
  region_code = excluded.region_code,
  latitude = excluded.latitude,
  longitude = excluded.longitude,
  risk_level = excluded.risk_level,
  category = excluded.category,
  metadata = excluded.metadata,
  last_observed_at = excluded.last_observed_at;

-- Live events feed
insert into geoinsight__live_events (id, title, message, event_type, region_code, priority, source_url, occurred_at, metadata)
values
  ('dca3d3c9-0c7b-4b6b-bd2e-11b6d8941001', 'Military Exercise Expansion', 'Military exercises expanded near disputed territory.', 'alert', 'eastern_europe', 'high', null, timezone('utc', now()) - interval '12 minutes', '{}'::jsonb),
  ('dca3d3c9-0c7b-4b6b-bd2e-11b6d8941002', 'Demonstrations Escalate', 'Demonstrations escalating in capital city with organised groups.', 'alert', 'latin_america', 'medium', null, timezone('utc', now()) - interval '25 minutes', '{}'::jsonb),
  ('dca3d3c9-0c7b-4b6b-bd2e-11b6d8941003', 'Cyber Attack Reported', 'Cyber attack reported on critical infrastructure nodes.', 'intelligence', 'north_america', 'critical', null, timezone('utc', now()) - interval '5 minutes', '{}'::jsonb),
  ('dca3d3c9-0c7b-4b6b-bd2e-11b6d8941004', 'Trade Negotiations Update', 'Trade negotiations entering final phase with outstanding disputes.', 'update', 'asia_pacific', 'medium', null, timezone('utc', now()) - interval '35 minutes', '{}'::jsonb),
  ('dca3d3c9-0c7b-4b6b-bd2e-11b6d8941005', 'Energy Market Volatility', 'Energy prices surging following production disruption.', 'market', 'middle_east', 'high', null, timezone('utc', now()) - interval '18 minutes', '{}'::jsonb)
on conflict (id) do update set
  title = excluded.title,
  message = excluded.message,
  event_type = excluded.event_type,
  region_code = excluded.region_code,
  priority = excluded.priority,
  occurred_at = excluded.occurred_at;

-- Market indicators (settings & dashboard ancillary data)
insert into geoinsight__market_indicators (name, value, unit, change_percent, category, metadata)
values
  ('Global Risk Index', 67.8, null, -4.2, 'political', '{"trend":"down"}'::jsonb),
  ('Market Volatility', 1.2, null, -0.3, 'economic', '{"trend":"down"}'::jsonb),
  ('Critical Alerts', 5, null, null, 'security', '{"severity":"critical"}'::jsonb)
on conflict (name) do update set
  value = excluded.value,
  unit = excluded.unit,
  change_percent = excluded.change_percent,
  category = excluded.category,
  metadata = excluded.metadata;

-- Alerts & risk events (mirroring Alerts page)
insert into geoinsight__risk_events (id, title, summary, category, region_code, severity, status, detected_at, source, confidence, metadata)
values
  ('7f22f5c1-7c86-4f14-9b10-39e8c3011001', 'Political Unrest Detected', 'Elevated political tensions detected with potential for civil unrest.', 'political', 'eastern_europe', 'critical', 'active', timestamptz '2024-06-21 10:30:00+00', 'Intelligence Network', 95, '{}'::jsonb),
  ('7f22f5c1-7c86-4f14-9b10-39e8c3011002', 'Economic Sanctions Update', 'New economic sanctions implemented affecting trade routes and supply chains.', 'economic', 'global', 'high', 'under_review', timestamptz '2024-06-21 08:15:00+00', 'Economic Monitor', 88, '{}'::jsonb),
  ('7f22f5c1-7c86-4f14-9b10-39e8c3011003', 'Cyber Security Threat Increased', 'Detected increase in cyber attack attempts targeting infrastructure.', 'security', 'north_america', 'high', 'resolved', timestamptz '2024-06-21 07:45:00+00', 'Cyber Intelligence', 92, '{}'::jsonb),
  ('7f22f5c1-7c86-4f14-9b10-39e8c3011004', 'Natural Disaster Early Warning', 'Severe weather patterns detected with potential impact.', 'environmental', 'asia_pacific', 'medium', 'monitoring', timestamptz '2024-06-21 06:20:00+00', 'Weather Intelligence', 78, '{}'::jsonb),
  ('7f22f5c1-7c86-4f14-9b10-39e8c3011005', 'Border Security Incident', 'Unusual activity detected at border crossing points.', 'security', 'latin_america', 'medium', 'active', timestamptz '2024-06-20 22:10:00+00', 'Border Patrol', 85, '{}'::jsonb)
on conflict (id) do update set
  summary = excluded.summary,
  category = excluded.category,
  region_code = excluded.region_code,
  severity = excluded.severity,
  status = excluded.status,
  detected_at = excluded.detected_at,
  source = excluded.source,
  confidence = excluded.confidence;

insert into geoinsight__alerts (id, risk_event_id, title, description, severity, category, region_code, status, source, confidence, tags, acknowledged, acknowledged_at, metadata)
values
  ('9c13313f-2c10-4c9a-a427-1bfaad7c1001', '7f22f5c1-7c86-4f14-9b10-39e8c3011001', 'High Risk Political Unrest Detected', 'Elevated political tensions detected in Eastern Europe region with potential for civil unrest.', 'critical', 'political', 'eastern_europe', 'active', 'Intelligence Network', 95, ARRAY['politics','unrest','europe'], false, null, '{}'::jsonb),
  ('9c13313f-2c10-4c9a-a427-1bfaad7c1002', '7f22f5c1-7c86-4f14-9b10-39e8c3011002', 'Economic Sanctions Update', 'New economic sanctions implemented affecting trade routes and supply chains.', 'high', 'economic', 'global', 'under_review', 'Economic Monitor', 88, ARRAY['economy','sanctions','trade'], true, timestamptz '2024-06-21 09:00:00+00', '{}'::jsonb),
  ('9c13313f-2c10-4c9a-a427-1bfaad7c1003', '7f22f5c1-7c86-4f14-9b10-39e8c3011003', 'Cyber Security Threat Level Increased', 'Detected increase in cyber attack attempts targeting critical infrastructure.', 'high', 'security', 'north_america', 'resolved', 'Cyber Intelligence', 92, ARRAY['cyber','security','infrastructure'], true, timestamptz '2024-06-21 08:30:00+00', '{}'::jsonb),
  ('9c13313f-2c10-4c9a-a427-1bfaad7c1004', '7f22f5c1-7c86-4f14-9b10-39e8c3011004', 'Natural Disaster Early Warning', 'Severe weather patterns detected with potential for natural disaster impact.', 'medium', 'environmental', 'asia_pacific', 'monitoring', 'Weather Intelligence', 78, ARRAY['weather','disaster','environment'], false, null, '{}'::jsonb),
  ('9c13313f-2c10-4c9a-a427-1bfaad7c1005', '7f22f5c1-7c86-4f14-9b10-39e8c3011005', 'Border Security Incident', 'Unusual activity detected at border crossing points requiring attention.', 'medium', 'security', 'latin_america', 'active', 'Border Patrol', 85, ARRAY['border','security','migration'], true, timestamptz '2024-06-21 07:00:00+00', '{}'::jsonb)
on conflict (id) do update set
  description = excluded.description,
  severity = excluded.severity,
  status = excluded.status,
  source = excluded.source,
  confidence = excluded.confidence,
  tags = excluded.tags,
  acknowledged = excluded.acknowledged,
  acknowledged_at = excluded.acknowledged_at;

-- Alert rules (Settings)
insert into geoinsight__alert_rules (id, name, description, enabled, severity_threshold, category, regions, notification_channels, metadata)
values
  (
    'c90dfe41-1a09-4c23-9351-a5f0fa551001',
    'Political Unrest Monitor',
    'Monitors political instability indicators',
    true,
    'medium',
    'political',
    ARRAY['europe','middle_east'],
    ARRAY['email','sms']::geoinsight__notification_channel[],
    '{}'::jsonb
  ),
  (
    'c90dfe41-1a09-4c23-9351-a5f0fa551002',
    'Economic Risk Tracker',
    'Tracks economic risk factors and market volatility',
    true,
    'high',
    'economic',
    ARRAY['global'],
    ARRAY['email','dashboard']::geoinsight__notification_channel[],
    '{}'::jsonb
  ),
  (
    'c90dfe41-1a09-4c23-9351-a5f0fa551003',
    'Security Threat Alert',
    'Monitors security threats and incidents',
    false,
    'critical',
    'security',
    ARRAY['north_america','europe'],
    ARRAY['email','sms','push']::geoinsight__notification_channel[],
    '{}'::jsonb
  ),
  (
    'c90dfe41-1a09-4c23-9351-a5f0fa551004',
    'Environmental Risk Warning',
    'Early warning system for environmental risks',
    true,
    'low',
    'environmental',
    ARRAY['asia_pacific','africa'],
    ARRAY['email']::geoinsight__notification_channel[],
    '{}'::jsonb
  )
on conflict (id) do update set
  description = excluded.description,
  enabled = excluded.enabled,
  severity_threshold = excluded.severity_threshold,
  regions = excluded.regions,
  notification_channels = excluded.notification_channels;

-- Reports catalogue
insert into geoinsight__reports (id, title, summary, report_type, status, author_user_id, published_at, file_url, file_size_bytes, downloads_count, metadata)
values
  ('fe88b63f-2f90-4f22-8ab0-4dd1b6411001', 'Q2 2024 Risk Assessment Report', 'Comprehensive quarterly risk assessment covering all major regions and threat categories.', 'risk_analysis', 'published', null, timestamptz '2024-06-20 00:00:00+00', 'https://example.com/reports/q2-2024-risk.pdf', 2400000, 45, '{}'::jsonb),
  ('fe88b63f-2f90-4f22-8ab0-4dd1b6411002', 'Eastern Europe Security Brief', 'Detailed security analysis focusing on Eastern European geopolitical developments.', 'security', 'draft', null, null, null, null, 0, '{}'::jsonb),
  ('fe88b63f-2f90-4f22-8ab0-4dd1b6411003', 'Global Economic Impact Analysis', 'Analysis of global economic trends and their impact on geopolitical stability.', 'economic', 'published', null, timestamptz '2024-06-12 00:00:00+00', 'https://example.com/reports/global-economic-impact.pdf', 3100000, 78, '{}'::jsonb),
  ('fe88b63f-2f90-4f22-8ab0-4dd1b6411004', 'Climate Risk Forecast 2024', 'Predictive analysis of climate-related risks and geopolitical implications.', 'environmental', 'under_review', null, null, null, null, 12, '{}'::jsonb),
  ('fe88b63f-2f90-4f22-8ab0-4dd1b6411005', 'Weekly Intelligence Summary', 'Weekly compilation of key intelligence updates and emerging threats.', 'intelligence', 'published', null, timestamptz '2024-06-21 00:00:00+00', 'https://example.com/reports/weekly-intel.pdf', 856000, 23, '{}'::jsonb)
on conflict (id) do update set
  summary = excluded.summary,
  report_type = excluded.report_type,
  status = excluded.status,
  published_at = excluded.published_at,
  file_url = excluded.file_url,
  file_size_bytes = excluded.file_size_bytes,
  downloads_count = excluded.downloads_count;

-- Report stats (monthly chart)
insert into geoinsight__report_stats (id, metric_key, period_start, period_end, generated_count, downloaded_count)
values
  ('6d3f37c7-f3f5-4bf6-93f8-1001e56d0001', 'reports_monthly', date '2024-01-01', date '2024-01-31', 12, 145),
  ('6d3f37c7-f3f5-4bf6-93f8-1001e56d0002', 'reports_monthly', date '2024-02-01', date '2024-02-29', 15, 178),
  ('6d3f37c7-f3f5-4bf6-93f8-1001e56d0003', 'reports_monthly', date '2024-03-01', date '2024-03-31', 18, 203),
  ('6d3f37c7-f3f5-4bf6-93f8-1001e56d0004', 'reports_monthly', date '2024-04-01', date '2024-04-30', 14, 156),
  ('6d3f37c7-f3f5-4bf6-93f8-1001e56d0005', 'reports_monthly', date '2024-05-01', date '2024-05-31', 20, 234),
  ('6d3f37c7-f3f5-4bf6-93f8-1001e56d0006', 'reports_monthly', date '2024-06-01', date '2024-06-30', 16, 198)
on conflict (id) do update set
  generated_count = excluded.generated_count,
  downloaded_count = excluded.downloaded_count;

-- Report type distribution
insert into geoinsight__metrics_series (metric_key, segment, recorded_at, value)
values
  ('report_type_distribution', 'Risk Analysis', timestamptz '2024-06-30 00:00:00+00', 35),
  ('report_type_distribution', 'Security', timestamptz '2024-06-30 00:00:00+00', 25),
  ('report_type_distribution', 'Economic', timestamptz '2024-06-30 00:00:00+00', 20),
  ('report_type_distribution', 'Environmental', timestamptz '2024-06-30 00:00:00+00', 12),
  ('report_type_distribution', 'Intelligence', timestamptz '2024-06-30 00:00:00+00', 8)
on conflict (metric_key, segment, recorded_at) do update set value = excluded.value;

-- Team directory (settings)
insert into geoinsight__user_profiles (id, display_name, title, organization, metadata)
values
  ('4c9fb36b-1248-4a93-8b3a-1001abcf0001', 'John Smith', 'Chief Analyst', 'GeoInsight', '{"email":"john.smith@geoinsight.com","status":"Active"}'::jsonb),
  ('4c9fb36b-1248-4a93-8b3a-1001abcf0002', 'Sarah Johnson', 'Senior Analyst', 'GeoInsight', '{"email":"sarah.johnson@geoinsight.com","status":"Active"}'::jsonb),
  ('4c9fb36b-1248-4a93-8b3a-1001abcf0003', 'Michael Chen', 'Risk Analyst', 'GeoInsight', '{"email":"michael.chen@geoinsight.com","status":"Active"}'::jsonb),
  ('4c9fb36b-1248-4a93-8b3a-1001abcf0004', 'Emma Davis', 'Environmental Analyst', 'GeoInsight', '{"email":"emma.davis@geoinsight.com","status":"Inactive"}'::jsonb)
on conflict (id) do update set
  display_name = excluded.display_name,
  title = excluded.title,
  organization = excluded.organization,
  metadata = excluded.metadata;

-- API keys (masked values)
insert into geoinsight__api_keys (id, user_id, name, key_hash, status, permissions, last_used_at, metadata)
values
  ('8cdd1f6b-5b3b-4f1e-9d3d-1001caa10001', null, 'Production API Key', '***-production-key-masked-***', 'active', ARRAY['read','write'], timestamptz '2024-06-21 09:30:00+00', '{}'::jsonb),
  ('8cdd1f6b-5b3b-4f1e-9d3d-1001caa10002', null, 'Development API Key', '***-development-key-masked-***', 'active', ARRAY['read'], timestamptz '2024-06-20 12:00:00+00', '{}'::jsonb),
  ('8cdd1f6b-5b3b-4f1e-9d3d-1001caa10003', null, 'Testing API Key', '***-testing-key-masked-***', 'inactive', ARRAY['read'], null, '{}'::jsonb)
on conflict (id) do update set
  name = excluded.name,
  status = excluded.status,
  permissions = excluded.permissions,
  last_used_at = excluded.last_used_at;

-- Integrations
insert into geoinsight__integrations (id, integration_type, name, status, config, metadata)
values
  ('436592cd-6da5-4ad7-9c7a-1001aa120001', 'slack', 'Slack', 'connected', '{"channel":"#geo-alerts"}'::jsonb, '{}'::jsonb),
  ('436592cd-6da5-4ad7-9c7a-1001aa120002', 'teams', 'Microsoft Teams', 'disconnected', '{}'::jsonb, '{}'::jsonb),
  ('436592cd-6da5-4ad7-9c7a-1001aa120003', 'webhook', 'Webhook', 'connected', '{"url":"https://hooks.example.com/geoinsight"}'::jsonb, '{}'::jsonb),
  ('436592cd-6da5-4ad7-9c7a-1001aa120004', 'email', 'Email Service', 'connected', '{}'::jsonb, '{}'::jsonb),
  ('436592cd-6da5-4ad7-9c7a-1001aa120005', 'sms', 'SMS Gateway', 'disconnected', '{}'::jsonb, '{}'::jsonb)
on conflict (id) do update set
  integration_type = excluded.integration_type,
  name = excluded.name,
  status = excluded.status,
  config = excluded.config;

-- Seed article content based on dashboard examples
insert into geoinsight__news_articles (source_id, title, summary, url, published_at, region_code, risk_level, topics, metadata)
values
  ('guardian', 'European Energy Crisis Intensifies as Supply Chains Disrupted', 'European nations face mounting pressure as energy supplies continue to be affected by ongoing geopolitical tensions and supply chain disruptions.', 'https://www.theguardian.com/world/2024/jun/21/european-energy-crisis-intensifies', timestamptz '2024-06-21 08:00:00+00', 'europe', 'high', ARRAY['energy-security','trade-relations'], '{}'::jsonb),
  ('ft', 'Southeast Asian Nations Form New Economic Alliance', 'A coalition of Southeast Asian nations announced a new economic partnership aimed at strengthening regional trade and reducing dependency on external markets.', 'https://www.ft.com/content/sea-alliance-2024', timestamptz '2024-06-21 05:00:00+00', 'asia_pacific', 'medium', ARRAY['trade-relations'], '{}'::jsonb),
  ('washingtonpost', 'Central Bank Policy Shifts Signal Economic Uncertainty', 'Major central banks across developed economies are signaling potential policy shifts as inflation concerns and growth outlooks remain uncertain.', 'https://www.washingtonpost.com/business/2024/06/20/central-bank-policy-shifts', timestamptz '2024-06-20 12:00:00+00', 'global', 'medium', ARRAY['monetary-policy'], '{}'::jsonb),
  ('nytimes', 'Cyber Operations Intensify Amid Global Tensions', 'Intelligence officials warn of coordinated cyber operations targeting energy infrastructure across multiple regions.', 'https://www.nytimes.com/2024/06/19/world/cyber-operations-global-tensions.html', timestamptz '2024-06-19 16:30:00+00', 'north_america', 'high', ARRAY['security-incidents'], '{}'::jsonb),
  ('scmp', 'South Asia Braces for Monsoon Disruptions to Supply Lines', 'Logistics operators warn of significant delays as monsoon patterns shift trade flows through South Asia.', 'https://www.scmp.com/economy/2024/06/18/monsoon-disruptions-supply-lines', timestamptz '2024-06-18 04:45:00+00', 'south_asia', 'medium', ARRAY['trade-relations','climate-risk'], '{}'::jsonb),
  ('smh', 'Australia Expands Joint Patrols in Indo-Pacific', 'Government announces expanded maritime patrols with regional partners amid contested sea lanes.', 'https://www.smh.com.au/world/asia/australia-expands-joint-patrols-20240617-p5jj0a.html', timestamptz '2024-06-17 06:20:00+00', 'asia_pacific', 'high', ARRAY['security-incidents','trade-relations'], '{}'::jsonb)
on conflict (url) do update set
  title = excluded.title,
  summary = excluded.summary,
  published_at = excluded.published_at,
  region_code = excluded.region_code,
  risk_level = excluded.risk_level,
  topics = excluded.topics,
  metadata = excluded.metadata;

-- Assign seeded data to demo tenant
update geoinsight__news_sources set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__news_ingest_runs set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__news_articles set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__metrics_current set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__metrics_series set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__geo_risk_points set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__live_events set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__risk_events set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__alerts set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__alert_rules set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__alert_activity set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__reports set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__report_sections set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__report_assets set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__report_downloads set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__report_stats set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__region_snapshots set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__region_risk_breakdown set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__market_indicators set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__user_preferences set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__user_profiles set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__api_keys set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__integrations set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;
update geoinsight__integration_logs set tenant_id = '00000000-0000-0000-0000-000000000001' where tenant_id is null;

commit;
