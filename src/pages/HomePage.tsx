import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MagneticButton } from '../components/MagneticButton'
import { StudioPreview } from '../components/StudioPreview'

export type DesktopOS = 'windows' | 'macos'

interface HomePageProps {
  selectedOS: DesktopOS
  onToggleOS: (os: DesktopOS) => void
  onDownloadClick: () => void
  isUnlocked: boolean
}

export function HomePage({
  selectedOS,
  onToggleOS,
  onDownloadClick,
  isUnlocked,
}: HomePageProps) {
  const navigate = useNavigate()
  const isMac = selectedOS === 'macos'
  const primaryLabel = isMac ? 'Download for macOS' : 'Download for Windows'
  const alternateLabel = isMac ? 'Switch to Windows' : 'Switch to macOS'

  return (
    <div>
      {/* Full-Viewport Centered Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[480px] w-[760px] max-w-full rounded-full bg-gradient-to-r from-[#8B5CF6]/16 via-[#8B5CF6]/6 to-[#06B6D4]/16 blur-[150px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="display-monumental font-bold text-white"
          >
            <span className="block">Raw Clips In.</span>
            <span className="block bg-gradient-to-r from-white via-[#DDD6FE] to-[#67E8F9] bg-clip-text text-transparent">
              Cinema Out.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-8 max-w-3xl text-xl sm:text-2xl leading-relaxed text-white/65"
          >
            AI-directed, beat-synced video editing built natively for Windows and macOS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-col items-center gap-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-5">
              <MagneticButton
                onClick={onDownloadClick}
                variant="primary"
                className="px-9 py-4 text-lg"
              >
                <Download className="h-5 w-5" />
                <span>{isUnlocked ? `${primaryLabel} (Unlocked)` : primaryLabel}</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => navigate('/workflow')}
                variant="glass"
                className="px-9 py-4 text-lg"
              >
                <span>Explore Workflow</span>
                <ArrowRight className="h-5 w-5 text-[#06B6D4]" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => onToggleOS(isMac ? 'windows' : 'macos')}
              className="text-lg font-medium text-white/45 hover:text-white/85 transition-colors underline underline-offset-8 decoration-white/15 cursor-pointer"
            >
              {alternateLabel}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Below the Fold: Interactive Studio Preview */}
      <section className="relative px-6 py-32">
        <StudioPreview />
      </section>
    </div>
  )
}
