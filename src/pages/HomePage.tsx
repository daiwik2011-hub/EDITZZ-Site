import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreatorModesShowcase } from '../components/CreatorModesShowcase'
import { MagneticButton } from '../components/MagneticButton'
import { OrbitalAtomCore } from '../components/OrbitalAtomCore'
import { StudioPreview, type StudioPreviewHandle } from '../components/StudioPreview'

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
  const studioPreviewRef = useRef<StudioPreviewHandle | null>(null)

  const isMac = selectedOS === 'macos'
  const primaryLabel = isMac ? 'Download for macOS' : 'Download for Windows'
  const alternateLabel = isMac ? 'Switch to Windows' : 'Switch to macOS'

  return (
    <div>
      {/* Hero with Monumental Copy + 3D Orbital Atom Neural-Beat Core */}
      <section className="relative min-h-screen flex items-center px-6 pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[480px] w-[820px] max-w-full rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.16),rgba(0,240,255,0.14)_50%,transparent_75%)] blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="display-monumental font-bold text-white"
            >
              <span className="block">Raw Clips In.</span>
              <span className="block bg-gradient-to-r from-white via-[#DDD6FE] to-[#00F0FF] bg-clip-text text-transparent">
                Cinema Out.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto lg:mx-0 mt-7 max-w-2xl text-xl sm:text-2xl leading-relaxed text-white/65"
            >
              AI-directed, beat-synced video editing built natively for Windows and macOS.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col items-center lg:items-start gap-5"
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <MagneticButton
                  onClick={onDownloadClick}
                  variant="primary"
                  className="px-8 py-4 text-lg"
                >
                  <Download className="h-5 w-5" />
                  <span>
                    {isUnlocked ? `${primaryLabel} (Unlocked)` : primaryLabel}
                  </span>
                </MagneticButton>

                <MagneticButton
                  onClick={() => navigate('/workflow')}
                  variant="glass"
                  className="px-8 py-4 text-lg"
                >
                  <span>Explore Workflow</span>
                  <ArrowRight className="h-5 w-5 text-[#00F0FF]" />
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

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <OrbitalAtomCore
              onStageSelect={(tab) => studioPreviewRef.current?.jumpToTab(tab)}
            />
          </motion.div>
        </div>
      </section>

      {/* Scroll-Driven 4-Stage Studio Walkthrough (Media -> Canvas -> Tweaks -> Render) */}
      <StudioPreview ref={studioPreviewRef} />

      {/* Scroll-Driven 6 Universal Creator Modes Morph */}
      <CreatorModesShowcase />

      {/* Final Conversion Strip */}
      <section className="px-6 py-24 max-w-5xl mx-auto text-center">
        <div className="rounded-[2rem] border border-white/[0.1] bg-[#050508]/85 backdrop-blur-2xl p-10 sm:p-14 shadow-[0_32px_100px_rgba(0,0,0,0.8)]">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#00F0FF] mb-3">
            Lifetime Desktop License
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-5">
            Own the Studio. Zero Subscriptions.
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-white/65 mb-9">
            Every cut, beat lock, and 4K GPU render stays local on your machine. Bring your own Gemini key with zero platform fees.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={onDownloadClick}
              variant="primary"
              className="px-9 py-4 text-lg"
            >
              <Download className="h-5 w-5" />
              <span>{isUnlocked ? `${primaryLabel} (Unlocked)` : primaryLabel}</span>
            </MagneticButton>
            <MagneticButton
              onClick={() => navigate('/pricing')}
              variant="glass"
              className="px-9 py-4 text-lg"
            >
              <span>View License Details</span>
              <ArrowRight className="h-5 w-5 text-[#A855F7]" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  )
}
