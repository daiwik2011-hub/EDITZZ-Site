import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'
import { CREATOR_MODES } from '../data/presets'
import { ArchetypeVisual } from './ArchetypeVisuals'

const MODE_SCROLL_RATIOS = [0.04, 0.22, 0.4, 0.58, 0.76, 0.94]

export function CreatorModesShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const manualLockUntilRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const cardScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.985, 1.012, 0.99],
  )
  const previewY = useTransform(scrollYProgress, [0, 1], [10, -10])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return
    if (Date.now() < manualLockUntilRef.current) return

    const idx = Math.min(
      CREATOR_MODES.length - 1,
      Math.max(0, Math.floor(latest * CREATOR_MODES.length)),
    )
    setActiveIndex(idx)
  })

  const selectMode = (index: number) => {
    const clamped = Math.max(0, Math.min(CREATOR_MODES.length - 1, index))
    setActiveIndex(clamped)
    manualLockUntilRef.current = Date.now() + 950

    if (!containerRef.current || typeof window === 'undefined') return
    if (window.innerWidth < 1024) return

    const rect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollableDistance = Math.max(
      0,
      containerRef.current.offsetHeight - window.innerHeight,
    )
    const targetY =
      containerTop + scrollableDistance * MODE_SCROLL_RATIOS[clamped]
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  const activeMode = CREATOR_MODES[activeIndex] ?? CREATOR_MODES[0]

  return (
    <section
      id="creator-modes"
      ref={containerRef}
      className="relative px-4 sm:px-6 lg:min-h-[380vh]"
    >
      <div className="lg:sticky lg:top-20 lg:min-h-[calc(100vh-5.5rem)] flex items-center py-14 lg:py-4">
        <div className="w-full max-w-7xl mx-auto">
          <motion.div
            style={{ scale: cardScale }}
            className="relative rounded-[2rem] border border-white/[0.1] bg-[#050508]/88 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.85)] overflow-hidden will-change-transform"
          >
            {/* Dynamic Mode Neon Accent Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full blur-[140px] transition-all duration-700"
              style={{ backgroundColor: activeMode.glowRgba }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full blur-[140px] opacity-55 transition-all duration-700"
              style={{ backgroundColor: activeMode.glowRgba }}
            />

            {/* Header */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-7 border-b border-white/[0.08]">
              <div>
                <p
                  className="text-sm font-semibold uppercase tracking-[0.2em] mb-1.5 transition-colors duration-500"
                  style={{ color: activeMode.accentColor }}
                >
                  6 Universal Creator Modes
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Tailored Pacing for Every Genre.
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-500"
                  style={{
                    color: activeMode.accentColor,
                    borderColor: `${activeMode.accentColor}66`,
                    backgroundColor: `${activeMode.accentColor}14`,
                    boxShadow: `0 0 24px ${activeMode.glowRgba}`,
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeMode.accentColor }}
                  />
                  <span>{activeMode.pacingBadge}</span>
                </span>
              </div>
            </div>

            {/* 6 Modes List + Morphing Visual Stage */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left: 6 Interactive Mode Pills */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {CREATOR_MODES.map((mode, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => selectMode(idx)}
                      className={`text-left rounded-2xl px-4 py-3.5 transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'bg-white/[0.05] text-white'
                          : 'bg-black/35 border-white/[0.06] text-white/60 hover:text-white hover:border-white/15'
                      }`}
                      style={
                        isActive
                          ? {
                              borderColor: `${mode.accentColor}80`,
                              boxShadow: `0 0 28px ${mode.glowRgba}`,
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-base sm:text-lg font-bold">
                          {mode.title}
                        </span>
                        <span
                          className="text-xs font-semibold px-2.5 py-0.5 rounded-full border shrink-0"
                          style={{
                            color: isActive ? mode.accentColor : 'rgba(255,255,255,0.5)',
                            borderColor: isActive
                              ? `${mode.accentColor}55`
                              : 'rgba(255,255,255,0.1)',
                          }}
                        >
                          {mode.pacingBadge.split('•')[0].trim()}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Right: Morphing Mode Preview */}
              <motion.div
                style={{ y: previewY }}
                className="lg:col-span-7 rounded-3xl border border-white/[0.1] bg-black/55 p-5 sm:p-7 min-h-[400px] flex flex-col justify-between"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode.id}
                    initial={{ opacity: 0, scale: 0.97, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p
                          className="text-sm font-semibold uppercase tracking-wider"
                          style={{ color: activeMode.accentColor }}
                        >
                          {activeMode.specLine}
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                          {activeMode.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-lg text-white/70 leading-relaxed">
                      {activeMode.tagline}
                    </p>

                    {/* Kinetic Visual Curve + Real Studio Frame Preview */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                      <div className="sm:col-span-7">
                        <ArchetypeVisual modeId={activeMode.id} />
                      </div>
                      <div className="sm:col-span-5 rounded-2xl border border-white/[0.08] bg-[#050508] overflow-hidden flex flex-col justify-between">
                        <div className="relative flex-1 min-h-[140px] overflow-hidden">
                          <img
                            src={activeMode.screenshotSrc}
                            alt={`${activeMode.title} in EDITZZ Studio`}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent"
                          />
                        </div>
                        <div className="px-3.5 py-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white/80">
                            Canvas Preset Active
                          </span>
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: activeMode.accentColor }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3 Pipeline Execution Steps */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeMode.timelineSteps.map((step) => (
                        <div
                          key={step}
                          className="rounded-xl bg-white/[0.03] border border-white/[0.08] px-3.5 py-3 text-sm font-semibold text-white/90"
                        >
                          {step}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Bottom Scroll Progress */}
            <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-white/50">
                Mode 0{activeIndex + 1} of 0{CREATOR_MODES.length} — {activeMode.title}
              </span>
              <div className="hidden lg:flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-white/40">
                  Scroll to morph modes
                </span>
                <div className="w-36 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#FF2A5F] via-[#A855F7] to-[#00F0FF]"
                    style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
