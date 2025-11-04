import cors from "cors"
import express from "express"
import { randomUUID } from "node:crypto"
import { z } from "zod"

import { fetchAlertsData, fetchDashboardOverview, fetchGeoAnalysisData, fetchReportsData, fetchSettingsData } from "./dataService"
import { getAggregatedNews } from "./scraper"
import { supabaseServerClient } from "./supabaseClient"

const app = express()
app.use(cors())
app.use(express.json())

const PORT = Number(process.env.NEWS_SERVER_PORT ?? 4000)

app.get("/health", (_req, res) => {
  res.json({ status: "ok" })
})

app.get("/api/news", async (req, res) => {
  try {
    const force = req.query.refresh === "true"
    const data = await getAggregatedNews(force)
    res.json(data)
  } catch (error) {
    console.error("Failed to collect news:", error)
    res.status(500).json({
      message: "Failed to collect news",
      error:
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Unknown error",
    })
  }
})

const trialRequestSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1).max(120),
  organization: z.string().min(1).max(180),
  companySize: z.string().min(1).max(60),
  useCase: z.string().min(1).max(400),
})

app.post("/api/trial/activate", async (req, res) => {
  try {
    const { email, fullName, organization, companySize, useCase } = trialRequestSchema.parse(req.body ?? {})

    const existing = await supabaseServerClient
      .from("geoinsight__trial_requests")
      .select("id, status, created_at")
      .ilike("email", email)
      .order("created_at", { ascending: false })
      .limit(1)

    if (existing.error) {
      throw existing.error
    }

    if (existing.data && existing.data.length > 0) {
      const lastRequest = existing.data[0]
      const createdAt = lastRequest.created_at ? new Date(lastRequest.created_at) : null
      if (createdAt && Date.now() - createdAt.getTime() < 1000 * 60 * 60 * 24 * 30) {
        return res.status(409).json({
          message: "A trial has already been activated for this email.",
        })
      }
    }

    const tenantId = randomUUID()
    const subscriptionId = randomUUID()
    const trialDays = Number(process.env.TRIAL_DAYS ?? 14)
    const trialEndsAt = new Date(Date.now() + trialDays * 24 * 60 * 60 * 1000)

    const tenantInsert = await supabaseServerClient
      .from("geoinsight__tenants")
      .insert({
        id: tenantId,
        slug: `trial-${tenantId.slice(0, 8)}`,
        name: `${organization} Trial`,
        status: "trialing",
        plan: "trial",
        trial_started_at: new Date().toISOString(),
        trial_expires_at: trialEndsAt.toISOString(),
      })

    if (tenantInsert.error) {
      throw tenantInsert.error
    }

    const subscriptionInsert = await supabaseServerClient
      .from("geoinsight__subscriptions")
      .insert({
        id: subscriptionId,
        tenant_id: tenantId,
        plan: "trial",
        status: "trialing",
        billing_cycle: "trial",
        trial_starts_at: new Date().toISOString(),
        trial_ends_at: trialEndsAt.toISOString(),
        current_period_end: trialEndsAt.toISOString(),
      })

    if (subscriptionInsert.error) {
      await supabaseServerClient.from("geoinsight__tenants").delete().eq("id", tenantId)
      throw subscriptionInsert.error
    }

    const trialRequestInsert = await supabaseServerClient
      .from("geoinsight__trial_requests")
      .insert({
        email,
        full_name: fullName,
        organization,
        company_size: companySize,
        use_case: useCase,
        tenant_id: tenantId,
        metadata: {
          source: "web",
        },
      })

    if (trialRequestInsert.error) {
      await supabaseServerClient.from("geoinsight__subscriptions").delete().eq("id", subscriptionId)
      await supabaseServerClient.from("geoinsight__tenants").delete().eq("id", tenantId)
      throw trialRequestInsert.error
    }

    res.status(201).json({
      tenantId,
      status: "trialing",
      trialEndsAt: trialEndsAt.toISOString(),
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid payload", issues: error.flatten() })
    }

    console.error("Failed to activate trial", error)
    res.status(500).json({ message: "Failed to activate trial" })
  }
})

app.get("/api/trial/status", async (req, res) => {
  const tenantId = typeof req.query.tenantId === "string" ? req.query.tenantId : null
  if (!tenantId) {
    return res.status(400).json({ message: "tenantId query parameter is required" })
  }

  try {
    const { data, error } = await supabaseServerClient
      .from("geoinsight__tenants")
      .select("id, status, plan, trial_started_at, trial_expires_at, updated_at")
      .eq("id", tenantId)
      .maybeSingle()

    if (error) {
      throw error
    }

    if (!data) {
      return res.status(404).json({ message: "Tenant not found" })
    }

    res.json({
      tenantId: data.id,
      status: data.status,
      plan: data.plan,
      trialStartedAt: data.trial_started_at,
      trialExpiresAt: data.trial_expires_at,
      updatedAt: data.updated_at,
    })
  } catch (error) {
    console.error("Failed to load trial status", error)
    res.status(500).json({ message: "Failed to load trial status" })
  }
})

app.get("/api/dashboard", async (_req, res) => {
  try {
    const data = await fetchDashboardOverview()
    res.json(data)
  } catch (error) {
    console.error("Failed to load dashboard overview", error)
    res.status(500).json({ message: "Failed to load dashboard overview" })
  }
})

app.get("/api/geo-analysis", async (_req, res) => {
  try {
    const data = await fetchGeoAnalysisData()
    res.json(data)
  } catch (error) {
    console.error("Failed to load geo analysis data", error)
    res.status(500).json({ message: "Failed to load geo analysis data" })
  }
})

app.get("/api/alerts", async (_req, res) => {
  try {
    const data = await fetchAlertsData()
    res.json(data)
  } catch (error) {
    console.error("Failed to load alerts data", error)
    res.status(500).json({ message: "Failed to load alerts data" })
  }
})

app.get("/api/reports", async (_req, res) => {
  try {
    const data = await fetchReportsData()
    res.json(data)
  } catch (error) {
    console.error("Failed to load reports data", error)
    res.status(500).json({ message: "Failed to load reports data" })
  }
})

app.get("/api/settings", async (_req, res) => {
  try {
    const data = await fetchSettingsData()
    res.json(data)
  } catch (error) {
    console.error("Failed to load settings data", error)
    res.status(500).json({ message: "Failed to load settings data" })
  }
})

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🔎 News aggregation service running on http://localhost:${PORT}`)
})
