export const WINDOWS_DOWNLOAD_URL =
  'https://github.com/daiwik2011-hub/EDITZZ-Releases/releases/latest/download/EDITZZ-Setup.exe'

export const MACOS_DOWNLOAD_URL =
  'https://github.com/daiwik2011-hub/EDITZZ/releases/latest/download/EDITZZ-Setup-macOS.zip'

export const IS_RELEASE_LIVE = false

export const LICENSE_PRICE_INR = 499

export const SUPPORT_EMAIL = 'support@editzz.studio'
export const BETA_ACCESS_NOTICE = 'Direct beta access & key requests — contact the creator'
export const UNLOCK_STORAGE_KEY = 'editzz_unlocked'
export const LICENSE_KEY_STORAGE_KEY = 'editzz_license_key'

export interface VerifiedLicenseInfo {
  licenseKey: string
  plan: string
  emailMasked: string
}

export type VerifyDownloadResult =
  | {
      valid: true
      licenseKey: string
      plan: string
      emailMasked: string
    }
  | {
      valid: false
      error: string
    }

export function formatLicenseInput(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '')
  const body = cleaned.startsWith('EDZ') ? cleaned.slice(3) : cleaned
  const chunks: string[] = []
  for (let i = 0; i < Math.min(body.length, 12); i += 4) {
    chunks.push(body.slice(i, i + 4))
  }
  return chunks.length > 0 ? `EDZ-${chunks.join('-')}` : ''
}

export async function verifyLicenseForDownload(rawKey: string): Promise<VerifyDownloadResult> {
  const normalized = rawKey.trim().toUpperCase()
  if (!/^EDZ-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalized)) {
    return {
      valid: false,
      error: 'Enter a valid EDZ-XXXX-XXXX-XXXX license key.',
    }
  }

  try {
    const response = await fetch('/api/verify-download', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ licenseKey: normalized }),
    })

    const data = (await response.json().catch(() => null)) as {
      valid?: boolean
      plan?: string
      emailMasked?: string
      error?: string
    } | null

    if (!response.ok || !data?.valid) {
      return {
        valid: false,
        error: data?.error || 'Invalid or inactive license key.',
      }
    }

    return {
      valid: true,
      licenseKey: normalized,
      plan: data.plan || 'pro',
      emailMasked: data.emailMasked || '',
    }
  } catch {
    return {
      valid: false,
      error: 'Unable to reach license verification server. Please try again.',
    }
  }
}
