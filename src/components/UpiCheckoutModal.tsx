import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Copy, ExternalLink, KeyRound, X } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import {
  LICENSE_KEY_STORAGE_KEY,
  LICENSE_PRICE_INR,
  PENDING_VERIFICATION_KEY,
  UPI_ID,
  UPI_NUMBER,
  verifyEditzzLicenseKey,
} from '../config/editzz'
import { MagneticButton } from './MagneticButton'

interface UpiCheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  onUnlockSuccess: () => void
}

interface PendingVerification {
  utr: string
  email: string
  submittedAt: string
}

type CheckoutTab = 'upi' | 'license'

function readPendingVerification(): PendingVerification | null {
  try {
    const raw = window.localStorage.getItem(PENDING_VERIFICATION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as PendingVerification
  } catch {
    return null
  }
}

function formatLicenseInput(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '')
  const body = cleaned.startsWith('EDZ') ? cleaned.slice(3) : cleaned
  const chunks: string[] = []
  for (let i = 0; i < Math.min(body.length, 12); i += 4) {
    chunks.push(body.slice(i, i + 4))
  }
  return chunks.length > 0 ? `EDZ-${chunks.join('-')}` : ''
}

export function UpiCheckoutModal({
  isOpen,
  onClose,
  onUnlockSuccess,
}: UpiCheckoutModalProps) {
  const [activeTab, setActiveTab] = useState<CheckoutTab>('upi')
  const [utr, setUtr] = useState('')
  const [email, setEmail] = useState('')
  const [upiError, setUpiError] = useState('')
  const [pendingRequest, setPendingRequest] = useState<PendingVerification | null>(
    readPendingVerification,
  )

  const [licenseKey, setLicenseKey] = useState('')
  const [licenseError, setLicenseError] = useState('')
  const [copiedField, setCopiedField] = useState<'id' | 'number' | null>(null)

  const upiUri = `upi://pay?pa=${UPI_ID}&pn=EDITZZ&am=${LICENSE_PRICE_INR}&cu=INR`

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const copyText = async (value: string, field: 'id' | 'number') => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedField(field)
    window.setTimeout(() => setCopiedField(null), 2000)
  }

  const handleUpiSubmit = (event: FormEvent) => {
    event.preventDefault()
    const normalizedUtr = utr.replace(/\s+/g, '')
    const normalizedEmail = email.trim()

    if (!/^\d{12}$/.test(normalizedUtr)) {
      setUpiError('Enter the exact 12-digit numeric UPI UTR from your payment receipt.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setUpiError('Enter a valid email address to receive your EDZ- license key.')
      return
    }

    const record: PendingVerification = {
      utr: normalizedUtr,
      email: normalizedEmail,
      submittedAt: new Date().toISOString(),
    }

    try {
      window.localStorage.setItem(PENDING_VERIFICATION_KEY, JSON.stringify(record))
    } catch {
      // Ignore storage quota errors
    }

    setUpiError('')
    setPendingRequest(record)
  }

  const handleLicenseSubmit = (event: FormEvent) => {
    event.preventDefault()
    const normalized = licenseKey.trim().toUpperCase()
    if (!verifyEditzzLicenseKey(normalized)) {
      setLicenseError(
        'Invalid license key. Enter a valid EDZ-XXXX-XXXX-XXXX key from your confirmation email.',
      )
      return
    }

    try {
      window.localStorage.setItem(LICENSE_KEY_STORAGE_KEY, normalized)
    } catch {
      // Ignore storage quota errors
    }

    setLicenseError('')
    onUnlockSuccess()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upi-checkout-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl glass-surface-strong rounded-3xl p-8 sm:p-10 shadow-[0_36px_110px_rgba(0,0,0,0.88)] max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout modal"
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 pr-12">
              <p className="text-lg font-medium text-[#06B6D4] mb-1">
                EDITZZ Lifetime License — ₹{LICENSE_PRICE_INR}
              </p>
              <h2 id="upi-checkout-title" className="text-2xl sm:text-3xl font-bold text-white">
                {activeTab === 'upi' ? 'Pay via UPI' : 'Activate License Key'}
              </h2>
            </div>

            {/* 2-Step Checkout / Activation Tabs */}
            <div className="grid grid-cols-2 gap-3 mb-7">
              <button
                type="button"
                onClick={() => setActiveTab('upi')}
                className={`rounded-2xl py-3 px-4 text-lg font-semibold border transition-all cursor-pointer ${
                  activeTab === 'upi'
                    ? 'border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)] text-white'
                    : 'border-white/[0.08] bg-black/35 text-white/55 hover:text-white'
                }`}
              >
                1. Pay via UPI
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('license')}
                className={`rounded-2xl py-3 px-4 text-lg font-semibold border transition-all cursor-pointer ${
                  activeTab === 'license'
                    ? 'border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)] text-white'
                    : 'border-white/[0.08] bg-black/35 text-white/55 hover:text-white'
                }`}
              >
                2. Enter License Key
              </button>
            </div>

            {activeTab === 'upi' ? (
              <>
                <div className="rounded-3xl bg-black/45 border border-white/[0.08] p-6 flex flex-col sm:flex-row items-center gap-6 mb-6">
                  <div className="rounded-2xl bg-white p-3.5 shrink-0 shadow-lg">
                    <QRCodeSVG
                      value={upiUri}
                      size={152}
                      level="M"
                      bgColor="#FFFFFF"
                      fgColor="#050609"
                    />
                  </div>

                  <div className="w-full space-y-3">
                    <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-3">
                      <span className="text-lg font-mono text-white truncate">{UPI_ID}</span>
                      <button
                        type="button"
                        onClick={() => copyText(UPI_ID, 'id')}
                        className="inline-flex items-center gap-1.5 text-lg font-medium text-[#67E8F9] hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        {copiedField === 'id' ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        <span>{copiedField === 'id' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-3">
                      <span className="text-lg font-mono text-white truncate">{UPI_NUMBER}</span>
                      <button
                        type="button"
                        onClick={() => copyText(UPI_NUMBER, 'number')}
                        className="inline-flex items-center gap-1.5 text-lg font-medium text-[#67E8F9] hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        {copiedField === 'number' ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        <span>{copiedField === 'number' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <a
                      href={upiUri}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 py-3 px-4 text-lg font-semibold text-[#67E8F9] transition-colors"
                    >
                      <span>Open in UPI App</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {pendingRequest ? (
                  <div className="rounded-2xl border border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)] p-6 space-y-4">
                    <div className="flex items-center gap-3 text-xl font-semibold text-white">
                      <CheckCircle2 className="h-6 w-6 text-[#06B6D4]" />
                      <span>Verification Request Recorded</span>
                    </div>
                    <p className="text-lg text-white/75">
                      UTR <span className="font-mono text-white">{pendingRequest.utr}</span> is queued for{' '}
                      <span className="text-[#67E8F9]">{pendingRequest.email}</span>. Once verified, enter your{' '}
                      <span className="font-mono text-white">EDZ-</span> key in Step 2 to unlock.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <MagneticButton
                        onClick={() => setActiveTab('license')}
                        variant="primary"
                        className="px-6 py-3 text-lg"
                      >
                        Enter License Key
                      </MagneticButton>
                      <button
                        type="button"
                        onClick={() => setPendingRequest(null)}
                        className="text-lg text-white/50 hover:text-white transition-colors cursor-pointer px-3"
                      >
                        Submit Another UTR
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleUpiSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="upi-utr-input" className="block text-lg font-medium text-white/85 mb-2">
                        12-Digit UPI UTR Number
                      </label>
                      <input
                        id="upi-utr-input"
                        type="text"
                        inputMode="numeric"
                        maxLength={14}
                        value={utr}
                        onChange={(e) => {
                          const digitsOnly = e.target.value.replace(/[^\d]/g, '').slice(0, 12)
                          setUtr(digitsOnly)
                          if (upiError) setUpiError('')
                        }}
                        placeholder="429810472910"
                        className="w-full rounded-2xl bg-black/55 border border-white/15 px-5 py-3.5 text-lg font-mono tracking-wider text-white placeholder:text-white/30 focus:outline-none focus:border-[#06B6D4] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="upi-email-input" className="block text-lg font-medium text-white/85 mb-2">
                        Email for License Key Delivery
                      </label>
                      <input
                        id="upi-email-input"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (upiError) setUpiError('')
                        }}
                        placeholder="creator@domain.com"
                        className="w-full rounded-2xl bg-black/55 border border-white/15 px-5 py-3.5 text-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#06B6D4] transition-colors"
                      />
                    </div>

                    {upiError && (
                      <p role="alert" className="text-lg text-rose-400">
                        {upiError}
                      </p>
                    )}

                    <MagneticButton
                      type="submit"
                      variant="primary"
                      className="w-full py-4 px-6 text-lg"
                    >
                      Submit Payment Verification
                    </MagneticButton>
                  </form>
                )}
              </>
            ) : (
              <form onSubmit={handleLicenseSubmit} className="space-y-5">
                <div className="rounded-2xl bg-black/45 border border-white/[0.08] p-5 flex items-start gap-4">
                  <KeyRound className="h-6 w-6 text-[#06B6D4] shrink-0 mt-1" />
                  <p className="text-lg text-white/70">
                    Enter your verified <span className="font-mono text-white">EDZ-XXXX-XXXX-XXXX</span> license key to unlock the desktop installer immediately.
                  </p>
                </div>

                <div>
                  <label htmlFor="editzz-license-input" className="block text-lg font-medium text-white/85 mb-2">
                    EDITZZ License Key
                  </label>
                  <input
                    id="editzz-license-input"
                    type="text"
                    maxLength={19}
                    value={licenseKey}
                    onChange={(e) => {
                      setLicenseKey(formatLicenseInput(e.target.value))
                      if (licenseError) setLicenseError('')
                    }}
                    placeholder="EDZ-XXXX-XXXX-XXXX"
                    className="w-full rounded-2xl bg-black/55 border border-white/15 px-5 py-4 text-lg font-mono tracking-widest uppercase text-white placeholder:text-white/30 focus:outline-none focus:border-[#06B6D4] transition-colors"
                  />
                </div>

                {licenseError && (
                  <p role="alert" className="text-lg text-rose-400">
                    {licenseError}
                  </p>
                )}

                <MagneticButton
                  type="submit"
                  variant="primary"
                  className="w-full py-4 px-6 text-lg"
                >
                  Activate License &amp; Download
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
