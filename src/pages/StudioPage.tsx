import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, KeyRound, Laptop, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShowcaseSlot } from '../components/AppShowcaseSlot'
import { ArchetypeVisual } from '../components/ArchetypeVisuals'
import { MagneticButton } from '../components/MagneticButton'
import { CREATOR_MODES } from '../data/presets'

const EVOLVE_PILLARS = [
  {
    icon: RefreshCw,
    title: 'Automatic In-App Updates',
    detail:
      'Every new preset, transition pack, and engine upgrade arrives inside EDITZZ automatically.',
  },
  {
    icon: KeyRound,
    title: 'Bring Your Own Gemini Key',
    detail:
      'Connect your own Gemini API key directly. Zero platform markups and zero credit fees.',
  },
  {
    icon: Laptop,
    title: 'Native Windows & macOS',
    detail:
      'Built for desktop speed on Windows 10/11 and Apple Silicon or Intel Macs.',
  },
]

export function StudioPage() {
  const [activeModeId, setActiveModeId] = useState(CREATOR_MODES[0].id)
  const navigate = useNavigate()

  const activeMode =
    CREATOR_MODES.find((mode) => mode.id === activeModeId) ?? CREATOR_MODES[0]

  return (
    <div className="pt-36">
      {/* Monumental Studio Header */}
      <section className="px-6 pt-10 pb-14 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xl font-medium text-[#00F0FF] mb-4">Creator Modes</p>
          <h1 className="display-monumental font-bold text-white max-w-5xl">
            Six Modes. One Studio.
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-white/65">
            Select a video archetype below to inspect the exact pacing pipeline and live desktop workspace EDITZZ executes for your footage.
          </p>
        </motion.div>
      </section>

      {/* 6 Interactive Mode Selector Cards */}
      <section className="px-6 pb-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CREATOR_MODES.map((mode) => {
            const isSelected = mode.id === activeMode.id
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveModeId(mode.id)}
                className={`text-left rounded-3xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-5 border ${
                  isSelected
                    ? 'glass-surface bg-white/[0.04]'
                    : 'bg-white/[0.02] border-white/[0.06] hover:border-white/20'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: `${mode.accentColor}88`,
                        boxShadow: `0 0 34px ${mode.glowRgba}`,
                      }
                    : undefined
                }
              >
                <ArchetypeVisual modeId={mode.id} compact />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-white">{mode.title}</h2>
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: isSelected
                          ? mode.accentColor
                          : 'rgba(255,255,255,0.2)',
                      }}
                    />
                  </div>
                  <p
                    className="text-sm font-semibold mb-2"
                    style={{ color: mode.accentColor }}
                  >
                    {mode.pacingBadge}
                  </p>
                  <p className="text-lg leading-relaxed text-white/65">{mode.tagline}</p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Live Mode Breakdown Stage with Real Desktop Studio Screenshot */}
      <section className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="glass-surface rounded-3xl p-8 sm:p-12 shadow-[0_32px_100px_rgba(0,0,0,0.75)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p
                    className="text-lg font-medium mb-1"
                    style={{ color: activeMode.accentColor }}
                  >
                    {activeMode.specLine}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    {activeMode.title}
                  </h2>
                </div>

                <div className="space-y-3.5">
                  {activeMode.timelineSteps.map((step) => (
                    <div
                      key={step}
                      className="rounded-2xl bg-black/50 border border-white/[0.08] px-5 py-4 text-lg font-medium text-white"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <AppShowcaseSlot
                  activeTab="Canvas"
                  screenshotSrc={activeMode.screenshotSrc}
                  screenshotAlt={`EDITZZ ${activeMode.title} desktop workspace`}
                  accentColor={activeMode.accentColor}
                  statusText={activeMode.pacingBadge}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bold Built to Evolve Section */}
      <section className="px-6 py-28 max-w-7xl mx-auto">
        <div className="glass-surface rounded-3xl p-10 sm:p-14 lg:p-16">
          <div className="max-w-3xl mb-14">
            <p className="text-xl font-medium text-[#00F0FF] mb-4">Built to Evolve</p>
            <h2 className="display-monumental font-bold text-white">
              One Studio. Zero Credit Fees.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {EVOLVE_PILLARS.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="rounded-3xl bg-black/40 border border-white/[0.07] p-8 flex flex-col justify-between min-h-[240px]"
              >
                <Icon className="h-8 w-8 text-[#A855F7] mb-6" />
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
                  <p className="text-lg leading-relaxed text-white/65">{detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="text-xl text-white/70">
              Own the desktop studio once. Keep every future upgrade.
            </p>
            <MagneticButton
              onClick={() => navigate('/pricing')}
              variant="primary"
              className="px-8 py-4 text-lg"
            >
              <span>View Lifetime License</span>
              <ArrowRight className="h-5 w-5" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  )
}
