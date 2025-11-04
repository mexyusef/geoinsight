-- GeoInsight Supabase schema
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

create type geoinsight__risk_level as enum ('low', 'medium', 'high', 'critical');
create type geoinsight__risk_category as enum ('political', 'economic', 'security', 'environmental', 'social', 'other');
create type geoinsight__alert_status as enum ('active', 'under_review', 'monitoring', 'resolved');
create type geoinsight__report_status as enum ('draft', 'under_review', 'published', 'archived');
create type geoinsight__report_type as enum ('risk_analysis', 'security', 'economic', 'environmental', 'intelligence', 'custom');
create type geoinsight__ingest_status as enum ('queued', 'running', 'succeeded', 'failed');
create type geoinsight__notification_channel as enum ('email', 'sms', 'push', 'dashboard', 'webhook');
create type geoinsight__integration_type as enum ('slack', 'teams', 'webhook', 'email', 'sms', 'custom');
create type geoinsight__integration_status as enum ('connected', 'disconnected', 'error');
create type geoinsight__priority_level as enum ('low', 'medium', 'high', 'critical');
create type geoinsight__subscription_plan as enum ('trial', 'essential', 'professional', 'enterprise');
create type geoinsight__subscription_status as enum ('trialing', 'active', 'past_due', 'canceled', 'expired');
create type geoinsight__membership_role as enum ('owner', 'admin', 'analyst', 'viewer');

create or replace function geoinsight__set_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$ language plpgsql;

create table if not exists geoinsight__regions (
  code text primary key,
  name text not null,
  parent_code text references geoinsight__regions(code) on delete cascade,
  latitude double precision,
  longitude double precision,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists geoinsight__topics (
  id uuid primary key default uuid_generate_v4(),
  slug text not null unique,
  name text not null,
  description text,
  category geoinsight__risk_category default 'other',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  metadata jsonb default '{}'::jsonb
);
create trigger trg_topics_updated_at
before update on geoinsight__topics
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__news_sources (
  id text primary key,
  name text not null,
  homepage_url text not null,
  feed_url text,
  logo_url text,
  description text,
  is_active boolean not null default true,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_news_sources_updated_at
before update on geoinsight__news_sources
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__news_ingest_runs (
  id uuid primary key default uuid_generate_v4(),
  source_id text not null references geoinsight__news_sources(id) on delete cascade,
  status geoinsight__ingest_status not null default 'queued',
  started_at timestamptz not null default timezone('utc', now()),
  completed_at timestamptz,
  items_fetched integer default 0,
  items_inserted integer default 0,
  error_message text,
  metadata jsonb default '{}'::jsonb
);
create index idx_news_ingest_runs_source on geoinsight__news_ingest_runs(source_id, started_at desc);

create table if not exists geoinsight__news_articles (
  id uuid primary key default uuid_generate_v4(),
  source_id text not null references geoinsight__news_sources(id) on delete cascade,
  ingest_run_id uuid references geoinsight__news_ingest_runs(id) on delete set null,
  title text not null,
  summary text,
  url text not null unique,
  author text,
  image_url text,
  published_at timestamptz,
  region_code text references geoinsight__regions(code) on delete set null,
  risk_level geoinsight__risk_level,
  topics text[] default '{}',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create index idx_news_articles_source_published on geoinsight__news_articles(source_id, published_at desc);
create index idx_news_articles_topics on geoinsight__news_articles using gin (topics);
create trigger trg_news_articles_updated_at
before update on geoinsight__news_articles
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__article_topics (
  article_id uuid references geoinsight__news_articles(id) on delete cascade,
  topic_id uuid references geoinsight__topics(id) on delete cascade,
  primary key (article_id, topic_id)
);

create table if not exists geoinsight__metrics_current (
  metric_key text primary key,
  label text not null,
  value numeric not null,
  unit text,
  delta numeric,
  delta_is_positive boolean,
  trend_window text,
  metadata jsonb default '{}'::jsonb,
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists geoinsight__metrics_series (
  id uuid primary key default uuid_generate_v4(),
  metric_key text not null,
  segment text,
  region_code text references geoinsight__regions(code) on delete set null,
  recorded_at timestamptz not null,
  value numeric not null,
  metadata jsonb default '{}'::jsonb
);
create index idx_metrics_series_key_time on geoinsight__metrics_series(metric_key, recorded_at);
create index idx_metrics_series_segment on geoinsight__metrics_series(metric_key, segment);
alter table geoinsight__metrics_series
  add constraint metrics_series_unique unique (metric_key, segment, recorded_at);

create table if not exists geoinsight__geo_risk_points (
  id uuid primary key default uuid_generate_v4(),
  label text not null,
  description text,
  region_code text references geoinsight__regions(code) on delete set null,
  latitude double precision not null,
  longitude double precision not null,
  risk_level geoinsight__risk_level not null,
  category geoinsight__risk_category default 'other',
  metadata jsonb default '{}'::jsonb,
  last_observed_at timestamptz default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_geo_risk_points_updated_at
before update on geoinsight__geo_risk_points
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__live_events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  message text not null,
  event_type text not null,
  region_code text references geoinsight__regions(code) on delete set null,
  priority geoinsight__priority_level not null default 'medium',
  source_url text,
  occurred_at timestamptz not null default timezone('utc', now()),
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);
create index idx_live_events_recent on geoinsight__live_events(occurred_at desc);

create table if not exists geoinsight__risk_events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  summary text,
  category geoinsight__risk_category not null,
  region_code text references geoinsight__regions(code) on delete set null,
  severity geoinsight__risk_level not null,
  status geoinsight__alert_status not null default 'active',
  detected_at timestamptz not null default timezone('utc', now()),
  resolved_at timestamptz,
  source text,
  confidence integer,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_risk_events_updated_at
before update on geoinsight__risk_events
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__alerts (
  id uuid primary key default uuid_generate_v4(),
  risk_event_id uuid references geoinsight__risk_events(id) on delete set null,
  title text not null,
  description text,
  severity geoinsight__risk_level not null,
  category geoinsight__risk_category not null,
  region_code text references geoinsight__regions(code) on delete set null,
  status geoinsight__alert_status not null default 'active',
  source text,
  confidence integer,
  tags text[] default '{}',
  acknowledged boolean default false,
  acknowledged_by uuid references auth.users(id) on delete set null,
  acknowledged_at timestamptz,
  assignee_user_id uuid references auth.users(id) on delete set null,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create index idx_alerts_status on geoinsight__alerts(status);
create index idx_alerts_region on geoinsight__alerts(region_code);
create trigger trg_alerts_updated_at
before update on geoinsight__alerts
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__alert_rules (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  enabled boolean not null default true,
  severity_threshold geoinsight__risk_level not null default 'medium',
  category geoinsight__risk_category default 'other',
  regions text[] default '{}',
  notification_channels geoinsight__notification_channel[] default '{dashboard}',
  created_by uuid references auth.users(id) on delete set null,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_alert_rules_updated_at
before update on geoinsight__alert_rules
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__alert_activity (
  id uuid primary key default uuid_generate_v4(),
  alert_id uuid not null references geoinsight__alerts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  action text not null,
  details text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);
create index idx_alert_activity_alert on geoinsight__alert_activity(alert_id, created_at desc);

create table if not exists geoinsight__reports (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  summary text,
  report_type geoinsight__report_type not null,
  status geoinsight__report_status not null default 'draft',
  author_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  published_at timestamptz,
  file_url text,
  file_size_bytes bigint,
  downloads_count integer default 0,
  metadata jsonb default '{}'::jsonb
);
create trigger trg_reports_updated_at
before update on geoinsight__reports
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__report_sections (
  id uuid primary key default uuid_generate_v4(),
  report_id uuid not null references geoinsight__reports(id) on delete cascade,
  title text not null,
  content text,
  position integer not null default 0,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);
create index idx_report_sections_report on geoinsight__report_sections(report_id, position);

create table if not exists geoinsight__report_assets (
  id uuid primary key default uuid_generate_v4(),
  report_id uuid not null references geoinsight__reports(id) on delete cascade,
  asset_type text not null,
  title text,
  url text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists geoinsight__report_downloads (
  id uuid primary key default uuid_generate_v4(),
  report_id uuid not null references geoinsight__reports(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  downloaded_at timestamptz not null default timezone('utc', now()),
  metadata jsonb default '{}'::jsonb
);

create table if not exists geoinsight__report_stats (
  id uuid primary key default uuid_generate_v4(),
  metric_key text not null,
  period_start date not null,
  period_end date not null,
  generated_count integer default 0,
  downloaded_count integer default 0,
  metadata jsonb default '{}'::jsonb
);
create index idx_report_stats_period on geoinsight__report_stats(metric_key, period_start);

create table if not exists geoinsight__region_snapshots (
  id uuid primary key default uuid_generate_v4(),
  region_code text references geoinsight__regions(code) on delete cascade,
  status text not null,
  incidents integer default 0,
  updated_at timestamptz not null default timezone('utc', now()),
  metadata jsonb default '{}'::jsonb
);
alter table geoinsight__region_snapshots
  add constraint region_snapshots_unique unique (region_code);

create table if not exists geoinsight__region_risk_breakdown (
  id uuid primary key default uuid_generate_v4(),
  region_code text references geoinsight__regions(code) on delete cascade,
  risk_bucket geoinsight__risk_level not null,
  value integer not null,
  updated_at timestamptz not null default timezone('utc', now())
);
create index idx_region_risk_breakdown_region on geoinsight__region_risk_breakdown(region_code);
alter table geoinsight__region_risk_breakdown
  add constraint region_risk_breakdown_unique unique (region_code, risk_bucket);

create table if not exists geoinsight__market_indicators (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  value numeric not null,
  unit text,
  change_percent numeric,
  category geoinsight__risk_category default 'economic',
  observed_at timestamptz not null default timezone('utc', now()),
  metadata jsonb default '{}'::jsonb
);
alter table geoinsight__market_indicators
  add constraint market_indicators_unique unique (name);

create table if not exists geoinsight__user_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique references auth.users(id) on delete cascade,
  display_name text,
  role_id uuid references user_roles(id) on delete set null,
  title text,
  organization text,
  avatar_url text,
  bio text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_user_profiles_updated_at
before update on geoinsight__user_profiles
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__user_preferences (
  user_id uuid references auth.users(id) on delete cascade,
  preference_key text not null,
  preference_value jsonb not null,
  updated_at timestamptz not null default timezone('utc', now()),
  primary key (user_id, preference_key)
);

create table if not exists geoinsight__api_keys (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  key_hash text not null,
  status text not null,
  permissions text[] default '{}',
  last_used_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  metadata jsonb default '{}'::jsonb
);
create index idx_api_keys_user on geoinsight__api_keys(user_id, status);

create table if not exists geoinsight__integrations (
  id uuid primary key default uuid_generate_v4(),
  integration_type geoinsight__integration_type not null,
  name text not null,
  status geoinsight__integration_status not null,
  config jsonb default '{}'::jsonb,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_integrations_updated_at
before update on geoinsight__integrations
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__integration_logs (
  id uuid primary key default uuid_generate_v4(),
  integration_id uuid references geoinsight__integrations(id) on delete cascade,
  log_level text not null,
  message text not null,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);
create index idx_integration_logs_integration on geoinsight__integration_logs(integration_id, created_at desc);

-- Tenancy & subscriptions
create table if not exists geoinsight__tenants (
  id uuid primary key default uuid_generate_v4(),
  slug text unique,
  name text not null,
  status geoinsight__subscription_status not null default 'trialing',
  plan geoinsight__subscription_plan not null default 'trial',
  trial_started_at timestamptz default timezone('utc', now()),
  trial_expires_at timestamptz,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create trigger trg_tenants_updated_at
before update on geoinsight__tenants
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__tenant_members (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid not null references geoinsight__tenants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role geoinsight__membership_role not null default 'viewer',
  invited_at timestamptz default timezone('utc', now()),
  joined_at timestamptz,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (tenant_id, user_id)
);
create index idx_tenant_members_tenant on geoinsight__tenant_members(tenant_id, role);
create trigger trg_tenant_members_updated_at
before update on geoinsight__tenant_members
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__subscriptions (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid not null references geoinsight__tenants(id) on delete cascade,
  plan geoinsight__subscription_plan not null,
  status geoinsight__subscription_status not null,
  billing_cycle text default 'monthly',
  trial_starts_at timestamptz,
  trial_ends_at timestamptz,
  current_period_end timestamptz,
  cancel_at timestamptz,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (tenant_id, plan, status)
);
create index idx_subscriptions_tenant on geoinsight__subscriptions(tenant_id, status);
create trigger trg_subscriptions_updated_at
before update on geoinsight__subscriptions
for each row execute procedure geoinsight__set_updated_at();

create table if not exists geoinsight__trial_requests (
  id uuid primary key default uuid_generate_v4(),
  email text not null,
  full_name text,
  organization text,
  company_size text,
  use_case text,
  status geoinsight__subscription_status not null default 'trialing',
  ip_address inet,
  user_agent text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  processed_at timestamptz,
  tenant_id uuid references geoinsight__tenants(id) on delete set null
);
create index idx_trial_requests_email on geoinsight__trial_requests(lower(email));

-- Tenant scoping columns
alter table geoinsight__news_sources add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__news_ingest_runs add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__news_articles add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__metrics_current add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__metrics_series add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__geo_risk_points add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__live_events add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__risk_events add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__alerts add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__alert_rules add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__alert_activity add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__reports add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__report_sections add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__report_assets add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__report_downloads add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__report_stats add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__region_snapshots add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__region_risk_breakdown add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__market_indicators add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__user_preferences add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__user_profiles add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__api_keys add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__integrations add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;
alter table geoinsight__integration_logs add column if not exists tenant_id uuid references geoinsight__tenants(id) on delete cascade;

create index if not exists idx_news_sources_tenant on geoinsight__news_sources(tenant_id);
create index if not exists idx_news_articles_tenant on geoinsight__news_articles(tenant_id, published_at desc);
create index if not exists idx_metrics_current_tenant on geoinsight__metrics_current(tenant_id);
create index if not exists idx_metrics_series_tenant on geoinsight__metrics_series(tenant_id, metric_key);
create index if not exists idx_geo_risk_points_tenant on geoinsight__geo_risk_points(tenant_id);
create index if not exists idx_live_events_tenant on geoinsight__live_events(tenant_id, occurred_at desc);
create index if not exists idx_risk_events_tenant on geoinsight__risk_events(tenant_id, detected_at desc);
create index if not exists idx_alerts_tenant on geoinsight__alerts(tenant_id, status);
create index if not exists idx_alert_rules_tenant on geoinsight__alert_rules(tenant_id, enabled);
create index if not exists idx_alert_activity_tenant on geoinsight__alert_activity(tenant_id, created_at desc);
create index if not exists idx_reports_tenant on geoinsight__reports(tenant_id, created_at desc);
create index if not exists idx_report_sections_tenant on geoinsight__report_sections(tenant_id, report_id);
create index if not exists idx_report_assets_tenant on geoinsight__report_assets(tenant_id, report_id);
create index if not exists idx_report_downloads_tenant on geoinsight__report_downloads(tenant_id, downloaded_at desc);
create index if not exists idx_report_stats_tenant on geoinsight__report_stats(tenant_id, period_start);
create index if not exists idx_region_snapshots_tenant on geoinsight__region_snapshots(tenant_id, region_code);
create index if not exists idx_region_risk_breakdown_tenant on geoinsight__region_risk_breakdown(tenant_id, region_code);
create index if not exists idx_market_indicators_tenant on geoinsight__market_indicators(tenant_id, observed_at desc);
create index if not exists idx_user_preferences_tenant on geoinsight__user_preferences(tenant_id, user_id);
create index if not exists idx_user_profiles_tenant on geoinsight__user_profiles(tenant_id, user_id);
create index if not exists idx_api_keys_tenant on geoinsight__api_keys(tenant_id, status);
create index if not exists idx_integrations_tenant on geoinsight__integrations(tenant_id, integration_type);
create index if not exists idx_trial_requests_status on geoinsight__trial_requests(status, created_at desc);

-- RLS scaffolding
alter table geoinsight__tenants enable row level security;
alter table geoinsight__tenant_members enable row level security;
alter table geoinsight__subscriptions enable row level security;
alter table geoinsight__trial_requests enable row level security;

create policy tenants_access on geoinsight__tenants
  using (
    coalesce(nullif(current_setting('app.current_tenant', true), ''), id::text) = id::text
  )
  with check (
    coalesce(nullif(current_setting('app.current_tenant', true), ''), id::text) = id::text
  );

create policy tenant_members_access on geoinsight__tenant_members
  using (
    coalesce(nullif(current_setting('app.current_tenant', true), ''), tenant_id::text) = tenant_id::text
  )
  with check (
    coalesce(nullif(current_setting('app.current_tenant', true), ''), tenant_id::text) = tenant_id::text
  );

create policy subscriptions_access on geoinsight__subscriptions
  using (
    coalesce(nullif(current_setting('app.current_tenant', true), ''), tenant_id::text) = tenant_id::text
  )
  with check (
    coalesce(nullif(current_setting('app.current_tenant', true), ''), tenant_id::text) = tenant_id::text
  );

create policy trial_requests_public_insert on geoinsight__trial_requests
  for insert to public
  with check (true);

create policy trial_requests_access on geoinsight__trial_requests
  using (
    tenant_id is null or coalesce(nullif(current_setting('app.current_tenant', true), ''), tenant_id::text) = tenant_id::text
  )
  with check (
    tenant_id is null or coalesce(nullif(current_setting('app.current_tenant', true), ''), tenant_id::text) = tenant_id::text
  );

comment on table geoinsight__metrics_current is 'Latest dashboard headline metrics';
comment on table geoinsight__metrics_series is 'Time-series metrics for charts and analytics';
comment on table geoinsight__geo_risk_points is 'Geospatial risk annotations for global map';
