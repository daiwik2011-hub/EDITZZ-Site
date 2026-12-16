import { AnimatePresence, motion } from 'framer-motion'
import { KeyRound, Mail, X } from 'lucide-react'
import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import {
  BETA_ACCESS_NOTICE,
  LICENSE_KEY_STORAGE_KEY,
  LICENSE_PRICE_INR,
  SUPPORT_EMAIL,
  type VerifiedLicenseInfo,
  formatLicenseInput,
  verifyLicenseForDownload,
} from '../config/editzz'
import { MagneticButton } from './MagneticButton'

interface UpiCheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  onUnlockSuccess: (verified: VerifiedLicenseInfo) => void
}

export function UpiCheckoutModal({
  isOpen,
  onClose,
  onUnlockSuccess,
}: UpiCheckoutModalProps) {
  const [licenseKey, setLicenseKey] = useState('')
  const [licenseError, setLicenseError] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleLicenseSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (isVerifying) return

    setLicenseError('')
    setIsVerifying(true)
    try {
      const result = await verifyLicenseForDownload(licenseKey)
      if (!result.valid) {
        setLicenseError(result.error)
        return
      }

      try {
        window.localStorage.setItem(LICENSE_KEY_STORAGE_KEY, result.licenseKey)
      } catch {
        // Ignore storage quota errors
      }

      onUnlockSuccess({
        licenseKey: result.licenseKey,
        plan: result.plan,
        emailMasked: result.emailMasked,
      })
    } finally {
      setIsVerifying(false)
    }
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
                Verify License Key
              </h2>
            </div>

            <div className="rounded-3xl bg-black/45 border border-cyan-400/35 p-6 mb-6 space-y-3">
              <p className="text-lg font-semibold text-white">{BETA_ACCESS_NOTICE}</p>
              <p className="text-base text-white/65">
                Need a license key for EDITZZ Studio? Reach out directly to request beta access or
                purchase activation.
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=EDITZZ%20Beta%20Access%20%26%20License%20Key%20Request`}
                className="inline-flex items-center gap-2 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 py-2.5 px-4 text-base font-semibold text-[#67E8F9] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{SUPPORT_EMAIL}</span>
              </a>
            </div>

            <form onSubmit={handleLicenseSubmit} className="space-y-5">
              <div className="rounded-2xl bg-black/45 border border-white/[0.08] p-5 flex items-start gap-4">
                <KeyRound className="h-6 w-6 text-[#06B6D4] shrink-0 mt-1" />
                <p className="text-lg text-white/70">
                  Enter your server-issued <span className="font-mono text-white">EDZ-XXXX-XXXX-XXXX</span>{' '}
                  license key to unlock the desktop installer immediately.
                </p>
              </div>

              <div>
                <label
                  htmlFor="editzz-license-input"
                  className="block text-lg font-medium text-white/85 mb-2"
                >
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
                disabled={isVerifying}
                variant="primary"
                className="w-full py-4 px-6 text-lg"
              >
                {isVerifying ? 'Verifying License...' : 'Verify License & Download'}
              </MagneticButton>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
