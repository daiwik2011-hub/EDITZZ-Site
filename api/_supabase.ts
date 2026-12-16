import type { IncomingMessage, ServerResponse } from 'node:http'

export interface ApiRequest extends IncomingMessage {
  body?: unknown
  query?: Record<string, string | string[] | undefined>
}

export interface ApiResponse extends ServerResponse {
  status?: (statusCode: number) => ApiResponse
  json?: (body: unknown) => void
}

export interface LicenseRow {
  id: string | number
  license_key: string
  email: string
  plan: string
  status: string
  bound_machine_id: string | null
  activated_at: string | null
  created_at?: string
}

export function sendJson(res: ApiResponse, statusCode: number, payload: unknown): void {
  if (typeof res.status === 'function') {
    const nextRes = res.status(statusCode)
    if (typeof nextRes.json === 'function') {
      nextRes.json(payload)
      return
    }
  }

  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

export function rejectMethod(res: ApiResponse, allowedMethod: string): void {
  res.setHeader('Allow', allowedMethod)
  sendJson(res, 405, { error: `Method not allowed. Use ${allowedMethod}.` })
}

export async function readJsonBody(req: ApiRequest): Promise<Record<string, unknown>> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      const parsed = JSON.parse(req.body) as unknown
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
      throw new Error('Invalid JSON payload')
    }

    if (typeof req.body === 'object' && !Array.isArray(req.body)) {
      return req.body as Record<string, unknown>
    }

    throw new Error('Invalid JSON payload')
  }

  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }

  if (chunks.length === 0) {
    return {}
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) {
    return {}
  }

  const parsed = JSON.parse(raw) as unknown
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Invalid JSON payload')
  }

  return parsed as Record<string, unknown>
}

function getSupabaseConfig(): { url: string; secretKey: string } {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '')
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim()

  if (!url || !secretKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variables')
  }

  return { url, secretKey }
}

export async function supabaseRestRequest(
  pathWithQuery: string,
  init: RequestInit = {},
): Promise<Response> {
  const { url, secretKey } = getSupabaseConfig()
  const headers = new Headers(init.headers)
  headers.set('apikey', secretKey)
  if (secretKey.startsWith('eyJ')) {
    headers.set('Authorization', `Bearer ${secretKey}`)
  } else {
    headers.delete('Authorization')
  }
  if (!headers.has('Content-Type') && init.body !== undefined) {
    headers.set('Content-Type', 'application/json')
  }

  return fetch(`${url}/rest/v1/${pathWithQuery}`, {
    ...init,
    headers,
  })
}

export async function readSupabaseError(
  response: Response,
): Promise<{ status: number; message: string }> {
  const status = response.status
  let raw = ''
  try {
    raw = (await response.text()).trim()
  } catch {
    return { status, message: response.statusText || 'Failed to read Supabase error body' }
  }

  if (!raw) {
    return { status, message: response.statusText || 'Empty error response from Supabase' }
  }

  try {
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const record = parsed as Record<string, unknown>
      const parts = ['message', 'error_description', 'error', 'hint', 'details']
        .map((key) => record[key])
        .filter((value): value is string => typeof value === 'string' && value.trim().length > 0)
        .map((value) => value.trim())
      if (parts.length > 0) {
        return { status, message: parts.join(' — ') }
      }
    }
  } catch {
    // Non-JSON error body; fall back to raw text
  }

  return { status, message: raw }
}

export function maskEmail(email: string): string {
  const trimmed = email.trim()
  const atIndex = trimmed.indexOf('@')
  if (atIndex <= 0) {
    return '***'
  }

  const local = trimmed.slice(0, atIndex)
  const domain = trimmed.slice(atIndex + 1)
  if (!domain) {
    return '***'
  }

  const prefix = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2)
  return `${prefix}***@${domain}`
}
