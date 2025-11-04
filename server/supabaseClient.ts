import { existsSync } from 'fs'
import { resolve } from 'path'
import { config as loadEnv } from 'dotenv'
import { createClient } from '@supabase/supabase-js'

const loadEnvironment = () => {
  const candidates = [
    process.env.SUPABASE_ENV_PATH,
    resolve(process.cwd(), '.env'),
    resolve(process.cwd(), 'server', '.env'),
  ].filter((candidate): candidate is string => Boolean(candidate))

  for (const candidate of candidates) {
    if (!existsSync(candidate)) continue
    const result = loadEnv({ path: candidate, override: false })
    if (!result.error) {
      break
    }
  }
}

loadEnvironment()

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? supabaseAnonKey

if (!supabaseUrl) {
  throw new Error('SUPABASE_URL is required in environment configuration')
}

if (!supabaseAnonKey) {
  throw new Error('SUPABASE_ANON_KEY is required in environment configuration')
}

export const supabaseServerClient = createClient(supabaseUrl, supabaseServiceKey as string, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
})

export const supabaseAnonClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
})

export const isServiceClient = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)
