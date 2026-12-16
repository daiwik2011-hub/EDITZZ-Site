import {
  type ApiRequest,
  type ApiResponse,
  type LicenseRow,
  maskEmail,
  readJsonBody,
  readSupabaseError,
  rejectMethod,
  sendJson,
  supabaseRestRequest,
} from './_supabase.js'

const LICENSE_KEY_PATTERN = /^EDZ-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    rejectMethod(res, 'POST')
    return
  }

  let body: Record<string, unknown>
  try {
    body = await readJsonBody(req)
  } catch {
    sendJson(res, 400, { valid: false, error: 'Invalid JSON request body.' })
    return
  }

  const rawKey = typeof body.licenseKey === 'string' ? body.licenseKey : ''
  const licenseKey = rawKey.trim().toUpperCase()

  if (!licenseKey || !LICENSE_KEY_PATTERN.test(licenseKey)) {
    sendJson(res, 400, {
      valid: false,
      error: 'Enter a valid EDZ-XXXX-XXXX-XXXX license key.',
    })
    return
  }

  try {
    const query = `licenses?select=license_key,email,plan,status&license_key=eq.${encodeURIComponent(
      licenseKey,
    )}&limit=1`
    const response = await supabaseRestRequest(query, { method: 'GET' })

    if (!response.ok) {
      const detail = await readSupabaseError(response)
      sendJson(res, 502, {
        valid: false,
        status: detail.status,
        error: `Unable to verify license right now (${detail.status}): ${detail.message}`,
        details: detail.message,
      })
      return
    }

    const rows = (await response.json()) as Pick<
      LicenseRow,
      'license_key' | 'email' | 'plan' | 'status'
    >[]
    const row = rows[0]

    if (!row) {
      sendJson(res, 404, {
        valid: false,
        error: 'License key not found. Check your key or request beta access.',
      })
      return
    }

    if (row.status !== 'active') {
      sendJson(res, 403, {
        valid: false,
        error: 'This license key is not active.',
      })
      return
    }

    sendJson(res, 200, {
      valid: true,
      plan: row.plan || 'pro',
      emailMasked: maskEmail(row.email),
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    sendJson(res, 500, {
      valid: false,
      error: `License verification service is unavailable: ${message}`,
    })
  }
}
