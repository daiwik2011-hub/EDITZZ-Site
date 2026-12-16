import { createHmac } from 'node:crypto'
import {
  type ApiRequest,
  type ApiResponse,
  type LicenseRow,
  readJsonBody,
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

  const signingSecret = process.env.LICENSE_SIGNING_SECRET?.trim()
  if (!signingSecret) {
    sendJson(res, 500, { error: 'License signing configuration is incomplete.' })
    return
  }

  let body: Record<string, unknown>
  try {
    body = await readJsonBody(req)
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request body.' })
    return
  }

  const emailRaw = typeof body.email === 'string' ? body.email.trim() : ''
  const licenseKeyRaw = typeof body.licenseKey === 'string' ? body.licenseKey : ''
  const machineIdRaw = typeof body.machineId === 'string' ? body.machineId : ''

  const normalizedEmail = emailRaw.toLowerCase()
  const licenseKey = licenseKeyRaw.trim().toUpperCase()
  const machineId = machineIdRaw.trim()

  if (!normalizedEmail || !licenseKey || !machineId) {
    sendJson(res, 400, { error: 'email, licenseKey, and machineId are required.' })
    return
  }

  if (!LICENSE_KEY_PATTERN.test(licenseKey)) {
    sendJson(res, 400, { error: 'Invalid license key format.' })
    return
  }

  try {
    const query = `licenses?select=id,license_key,email,plan,status,bound_machine_id,activated_at&license_key=eq.${encodeURIComponent(
      licenseKey,
    )}&limit=1`
    const lookupResponse = await supabaseRestRequest(query, { method: 'GET' })

    if (!lookupResponse.ok) {
      sendJson(res, 502, { error: 'Unable to reach licensing database.' })
      return
    }

    const rows = (await lookupResponse.json()) as LicenseRow[]
    const row = rows[0]

    if (!row || row.email.trim().toLowerCase() !== normalizedEmail) {
      sendJson(res, 401, { error: 'Invalid email or license key.' })
      return
    }

    if (row.status !== 'active') {
      sendJson(res, 403, { error: 'This license key is not active.' })
      return
    }

    if (row.bound_machine_id === null || row.bound_machine_id === '') {
      const activatedAt = new Date().toISOString()
      const patchQuery = `licenses?id=eq.${encodeURIComponent(
        String(row.id),
      )}&bound_machine_id=is.null`
      const patchResponse = await supabaseRestRequest(patchQuery, {
        method: 'PATCH',
        headers: {
          Prefer: 'return=representation',
        },
        body: JSON.stringify({
          bound_machine_id: machineId,
          activated_at: activatedAt,
        }),
      })

      if (!patchResponse.ok) {
        sendJson(res, 502, { error: 'Failed to bind license key to this machine.' })
        return
      }

      const updatedRows = (await patchResponse.json()) as LicenseRow[]
      if (updatedRows.length === 0) {
        sendJson(res, 403, { error: 'This license key is already bound to another PC.' })
        return
      }
    } else if (row.bound_machine_id !== machineId) {
      sendJson(res, 403, { error: 'This license key is already bound to another PC.' })
      return
    }

    const plan = row.plan || 'pro'
    const payload = `${licenseKey}|${normalizedEmail}|${machineId}|${plan}`
    const signature = createHmac('sha256', signingSecret).update(payload).digest('hex')

    sendJson(res, 200, {
      activated: true,
      signature,
      plan,
      email: normalizedEmail,
    })
  } catch {
    sendJson(res, 500, { error: 'License activation failed.' })
  }
}
