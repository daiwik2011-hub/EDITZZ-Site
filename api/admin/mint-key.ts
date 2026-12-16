import { createHash, randomInt, timingSafeEqual } from 'node:crypto'
import {
  type ApiRequest,
  type ApiResponse,
  type LicenseRow,
  readJsonBody,
  rejectMethod,
  sendJson,
  supabaseRestRequest,
} from '../_supabase.js'

const KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function generateSegment(length: number): string {
  let out = ''
  for (let i = 0; i < length; i += 1) {
    out += KEY_ALPHABET[randomInt(0, KEY_ALPHABET.length)]
  }
  return out
}

function generateLicenseKey(): string {
  return `EDZ-${generateSegment(4)}-${generateSegment(4)}-${generateSegment(4)}`
}

function verifyBearerSecret(authHeader: string | undefined, expectedSecret: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false
  }

  const provided = authHeader.slice('Bearer '.length).trim()
  if (!provided) {
    return false
  }

  const providedDigest = createHash('sha256').update(provided).digest()
  const expectedDigest = createHash('sha256').update(expectedSecret).digest()
  return timingSafeEqual(providedDigest, expectedDigest)
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    rejectMethod(res, 'POST')
    return
  }

  const adminSecret = process.env.ADMIN_MINT_SECRET?.trim()
  if (!adminSecret) {
    sendJson(res, 500, { error: 'Admin minting is not configured.' })
    return
  }

  const authHeader =
    typeof req.headers.authorization === 'string' ? req.headers.authorization : undefined
  if (!verifyBearerSecret(authHeader, adminSecret)) {
    sendJson(res, 401, { error: 'Unauthorized' })
    return
  }

  let body: Record<string, unknown>
  try {
    body = await readJsonBody(req)
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request body.' })
    return
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || !EMAIL_PATTERN.test(email)) {
    sendJson(res, 400, { error: 'A valid email address is required.' })
    return
  }

  const planRaw = typeof body.plan === 'string' ? body.plan.trim() : ''
  const plan = planRaw || 'pro'

  try {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const licenseKey = generateLicenseKey()
      const response = await supabaseRestRequest('licenses', {
        method: 'POST',
        headers: {
          Prefer: 'return=representation',
        },
        body: JSON.stringify({
          license_key: licenseKey,
          email,
          plan,
          status: 'active',
        }),
      })

      if (response.ok) {
        const inserted = (await response.json()) as LicenseRow[]
        const row = inserted[0]
        sendJson(res, 201, {
          licenseKey: row?.license_key ?? licenseKey,
          email: row?.email ?? email,
          plan: row?.plan ?? plan,
        })
        return
      }

      if (response.status !== 409) {
        sendJson(res, 502, { error: 'Failed to mint license key in database.' })
        return
      }
    }

    sendJson(res, 500, { error: 'Unable to generate a unique license key.' })
  } catch {
    sendJson(res, 500, { error: 'License minting service failed.' })
  }
}
