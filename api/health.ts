import {
  type ApiRequest,
  type ApiResponse,
  readSupabaseError,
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
      const detail = await readSupabaseError(response)
      sendJson(res, 503, {
        ok: false,
        status: detail.status,
        error: `Supabase health check failed (${detail.status}): ${detail.message}`,
        details: detail.message,
      })
      return
    }

    sendJson(res, 200, {
      ok: true,
      database: 'reachable',
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    sendJson(res, 503, {
      ok: false,
      error: `Supabase health check unavailable: ${message}`,
    })
  }
}
