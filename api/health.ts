import {
  type ApiRequest,
  type ApiResponse,
  rejectMethod,
  sendJson,
  supabaseRestRequest,
} from './_supabase.js'

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'GET') {
    rejectMethod(res, 'GET')
    return
  }

  try {
    const response = await supabaseRestRequest('licenses?select=id&limit=1', {
      method: 'GET',
    })

    if (!response.ok) {
      sendJson(res, 503, { ok: false, error: 'Supabase health check failed.' })
      return
    }

    sendJson(res, 200, {
      ok: true,
      database: 'reachable',
      timestamp: new Date().toISOString(),
    })
  } catch {
    sendJson(res, 503, { ok: false, error: 'Supabase health check unavailable.' })
  }
}
