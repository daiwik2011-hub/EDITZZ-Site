import { motion } from 'framer-motion'
import { Check, Download } from 'lucide-react'
import { LICENSE_PRICE_INR } from '../config/editzz'
import { MagneticButton } from '../components/MagneticButton'

interface PricingPageProps {
  isUnlocked: boolean
  onBuyOrDownload: () => void
}

const LICENSE_LINES = [
  'One-Time Payment',
  'Windows & macOS',
  'Unlimited Local Renders',
  'Free Lifetime Updates',
]

export function PricingPage({ isUnlocked, onBuyOrDownload }: PricingPageProps) {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center px-6 pt-40 pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[680px] max-w-full rounded-full bg-gradient-to-r from-[#8B5CF6]/18 to-[#06B6D4]/14 blur-[150px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-3xl glass-surface rounded-3xl p-10 sm:p-14 lg:p-16 shadow-[0_36px_110px_rgba(0,0,0,0.75)]"
      >
        <p className="text-xl font-medium text-[#06B6D4] mb-4">
          {isUnlocked ? 'License Active' : 'Transparent Lifetime License'}
        </p>

        <h1 className="display-monumental font-bold text-white mb-6">
          EDITZZ Lifetime License — ₹{LICENSE_PRICE_INR}
        </h1>

        <p className="text-xl text-white/65 mb-10">
          Pay once, install natively, and edit without subscriptions or watermarks.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {LICENSE_LINES.map((line) => (
            <div
              key={line}
              className="flex items-center gap-3.5 rounded-2xl bg-black/40 border border-white/[0.08] px-6 py-4"
            >
              <Check className="h-5 w-5 text-[#06B6D4] shrink-0" />
              <span className="text-lg font-medium text-white">{line}</span>
            </div>
          ))}
        </div>

        <MagneticButton
          onClick={onBuyOrDownload}
          variant="primary"
          className="w-full py-5 px-8 text-xl"
        >
          <Download className="h-5 w-5" />
          <span>{isUnlocked ? 'Download EDITZZ Now' : 'Buy & Download Now'}</span>
        </MagneticButton>
      </motion.div>
    </section>
  )
}
