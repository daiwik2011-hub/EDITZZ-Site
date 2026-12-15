import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LICENSE_PRICE_INR, SUPPORT_EMAIL } from '../config/editzz'
import { BrandLogo } from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export function FooterAndTerms() {
  const [termsOpen, setTermsOpen] = useState(false)

  useEffect(() => {
    if (!termsOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTermsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [termsOpen])

  return (
    <>
      <footer className="relative z-10 border-t border-white/[0.06] px-6 py-12">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 text-lg text-white/55">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <BrandLogo size="md" />
            <span className="hidden sm:inline text-white/25">•</span>
            <span>Windows 10/11 &amp; macOS 13+ Native</span>
          </div>

          <div className="flex items-center gap-8">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=EDITZZ%20Studio%20Support`}
              className="hover:text-white transition-colors"
            >
              Support
            </a>
            <button
              type="button"
              onClick={() => setTermsOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms
            </button>
            <span className="text-white/40">© {CURRENT_YEAR} EDITZZ</span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {termsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setTermsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="terms-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl glass-surface-strong rounded-3xl p-8 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
            >
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close terms modal"
                className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <h2 id="terms-modal-title" className="text-2xl font-bold text-white mb-5">
                EDITZZ License &amp; Terms
              </h2>

              <div className="space-y-4 text-lg leading-relaxed text-white/65">
                <p>
                  Your ₹{LICENSE_PRICE_INR} one-time purchase grants a perpetual desktop license for EDITZZ Studio on Windows and macOS workstations you operate.
                </p>
                <p>
                  All video analysis, beat locking, and rendering run locally on your machine. Bring your own Gemini API key directly with zero platform markups.
                </p>
                <p>
                  For support or license recovery, email{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-[#67E8F9] underline underline-offset-4"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
