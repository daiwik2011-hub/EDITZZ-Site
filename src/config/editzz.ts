export const WINDOWS_DOWNLOAD_URL =
  'https://github.com/daiwik2011-hub/EDITZZ-Releases/releases/latest/download/EDITZZ-Setup.exe'

export const MACOS_DOWNLOAD_URL =
  'https://github.com/daiwik2011-hub/EDITZZ/releases/latest/download/EDITZZ-Setup-macOS.zip'

export const IS_RELEASE_LIVE = false

export const UPI_ID = 'editzz@upi'

export const UPI_NUMBER = '+91-9999999999'

export const LICENSE_PRICE_INR = 499

export const SUPPORT_EMAIL = 'support@editzz.studio'
export const UNLOCK_STORAGE_KEY = 'editzz_unlocked'
export const LICENSE_KEY_STORAGE_KEY = 'editzz_license_key'
export const PENDING_VERIFICATION_KEY = 'editzz_pending_verification'

export const MASTER_LICENSE_KEYS = [
  'EDZ-BOSS-2026-PRO1',
  'EDZ-VIP0-8842-BETA',
] as const

const LICENSE_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function computeLicenseChecksum(seg1: string, seg2: string): string {
  const combined = `${seg1}${seg2}`
  let accA = 17
  let accB = 31
  let accC = 53
  let accD = 79

  for (let i = 0; i < combined.length; i += 1) {
    const code = combined.charCodeAt(i)
    accA = (accA * 7 + code * (i + 3)) % 36
    accB = (accB * 11 + code * (i + 5)) % 36
    accC = (accC * 13 + code * (i + 7)) % 36
    accD = (accD * 19 + code * (i + 11)) % 36
  }

  return (
    LICENSE_ALPHABET[accA] +
    LICENSE_ALPHABET[accB] +
    LICENSE_ALPHABET[accC] +
    LICENSE_ALPHABET[accD]
  )
}

export function verifyEditzzLicenseKey(rawKey: string): boolean {
  const normalized = rawKey.trim().toUpperCase()
  if ((MASTER_LICENSE_KEYS as readonly string[]).includes(normalized)) {
    return true
  }

  const match = /^EDZ-([A-Z0-9]{4})-([A-Z0-9]{4})-([A-Z0-9]{4})$/.exec(normalized)
  if (!match) {
    return false
  }

  const [, seg1, seg2, seg3] = match
  return computeLicenseChecksum(seg1, seg2) === seg3
}
