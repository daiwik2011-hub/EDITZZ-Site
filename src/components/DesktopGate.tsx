import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Monitor } from 'lucide-react'
import { useState } from 'react'
import { BrandLogo } from './BrandLogo'
import { MagneticButton } from './MagneticButton'

interface DesktopGateProps {
  onBypass: () => void
}

export function DesktopGate({ onBypass }: DesktopGateProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2400)
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 bg-[#050609] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[380px] w-[380px] rounded-full bg-[#8B5CF6]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/2 -translate-x-1/2 h-[340px] w-[340px] rounded-full bg-[#06B6D4]/12 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg glass-surface rounded-3xl p-8 sm:p-10 text-center shadow-[0_32px_90px_rgba(0,0,0,0.7)]"
      >
        <div className="flex justify-center mb-8">
          <BrandLogo size="lg" />
        </div>

        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/10 text-[#06B6D4]">
          <Monitor className="h-6 w-6" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
          Built Exclusively for Desktop.
        </h1>

        <p className="text-lg leading-relaxed text-white/65 mb-8">
          EDITZZ runs natively on Windows and macOS with local hardware-accelerated AI directing. Open this link on your desktop to download.
        </p>

        <MagneticButton
          onClick={handleCopyLink}
          variant="primary"
          className="w-full py-4 px-6 text-lg"
        >
          {copied ? (
            <>
              <Check className="h-5 w-5" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-5 w-5" />
              <span>Copy Site Link</span>
            </>
          )}
        </MagneticButton>

        <AnimatePresence>
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="mt-4 text-lg font-medium text-[#67E8F9]"
            >
              Copied to clipboard.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-8 pt-6 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={onBypass}
            className="text-lg font-medium text-white/45 hover:text-white/85 transition-colors underline underline-offset-4 decoration-white/20 cursor-pointer"
          >
            Preview Page Anyway
          </button>
        </div>
      </motion.div>
    </div>
  )
}
