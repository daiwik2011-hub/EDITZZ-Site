import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { STUDIO_STAGES, type StudioTab } from '../data/presets'
import { AppShowcaseSlot } from './AppShowcaseSlot'

export interface StudioPreviewHandle {
  jumpToTab: (tab: StudioTab) => void
}

const STAGE_SCROLL_RATIOS = [0.05, 0.37, 0.69, 0.96]

export const StudioPreview = forwardRef<StudioPreviewHandle>(function StudioPreview(
  _props,
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const manualLockUntilRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const scrollZoom = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0.99, 1.018, 0.995, 1.018, 1],
  )

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return
    if (Date.now() < manualLockUntilRef.current) return

    if (latest < 0.25) {
      setActiveIndex(0)
    } else if (latest < 0.5) {
      setActiveIndex(1)
    } else if (latest < 0.75) {
      setActiveIndex(2)
    } else {
      setActiveIndex(3)
    }
  })

  const selectStage = (index: number, scrollToStage = true) => {
    const clamped = Math.max(0, Math.min(STUDIO_STAGES.length - 1, index))
    setActiveIndex(clamped)
    manualLockUntilRef.current = Date.now() + 950

    if (!scrollToStage || !containerRef.current || typeof window === 'undefined') {
      return
    }

    if (window.innerWidth < 1024) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    const rect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollableDistance = Math.max(
      0,
      containerRef.current.offsetHeight - window.innerHeight,
    )
    const targetY =
      containerTop + scrollableDistance * STAGE_SCROLL_RATIOS[clamped]
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  useImperativeHandle(ref, () => ({
    jumpToTab(tab: StudioTab) {
      const idx = STUDIO_STAGES.findIndex((stage) => stage.tab === tab)
      if (idx !== -1) {
        selectStage(idx, true)
      }
    },
  }))

  const activeStage = STUDIO_STAGES[activeIndex] ?? STUDIO_STAGES[0]

  return (
    <section
      id="studio-walkthrough"
      ref={containerRef}
      className="relative px-4 sm:px-6 lg:min-h-[340vh]"
    >
      <div className="lg:sticky lg:top-20 lg:min-h-[calc(100vh-5.5rem)] flex items-center py-12 lg:py-4">
        <div className="w-full max-w-7xl mx-auto">
          <div className="relative rounded-[2rem] border border-white/[0.1] bg-[#050508]/85 backdrop-blur-2xl p-5 sm:p-8 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.85)] overflow-hidden">
            {/* Ambient Stage Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-80 w-[640px] max-w-full rounded-full blur-[130px] transition-colors duration-700"
              style={{
                background: `radial-gradient(circle, ${activeStage.accentColor}26 0%, rgba(168,85,247,0.14) 55%, transparent 100%)`,
              }}
            />

            {/* Header + 4 Step Pills */}
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pb-6 mb-7 border-b border-white/[0.08]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#00F0FF] mb-1">
                  Interactive Studio Walkthrough
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  One Native Workspace. Four Precision Stages.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Studio walkthrough stages"
                className="flex flex-wrap items-center gap-1.5 rounded-full bg-black/65 border border-white/[0.09] p-1.5 self-start lg:self-auto"
              >
                {STUDIO_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={stage.tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectStage(idx, true)}
                      className={`relative rounded-full px-4 sm:px-5 py-2 text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'text-white'
                          : 'text-white/50 hover:text-white/90'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="studio-walkthrough-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-full border bg-white/[0.06]"
                          style={{
                            borderColor: `${stage.accentColor}88`,
                            boxShadow: `0 0 26px ${stage.accentColor}30`,
                          }}
                        />
                      )}
                      <span className="relative z-10">{stage.pillLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Stage Callout + Curved AMOLED Desktop Screenshot */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
              {/* Left Column: Stage Step List & Active Feature Callout */}
              <div className="lg:col-span-4 space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {STUDIO_STAGES.map((stage, idx) => {
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={stage.tab}
                        type="button"
                        onClick={() => selectStage(idx, true)}
                        className={`text-left rounded-2xl px-4 py-3 transition-all duration-300 cursor-pointer border ${
                          isActive
                            ? 'bg-white/[0.05] border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
                            : 'bg-black/35 border-white/[0.06] opacity-55 hover:opacity-90'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-orbitron text-xs font-bold tracking-widest text-white/60">
                            {stage.step}
                          </span>
                          <span
                            className="h-2 w-2 rounded-full transition-opacity"
                            style={{
                              backgroundColor: stage.accentColor,
                              opacity: isActive ? 1 : 0.25,
                              boxShadow: isActive
                                ? `0 0 12px ${stage.accentColor}`
                                : 'none',
                            }}
                          />
                        </div>
                        <p className="mt-1 text-base sm:text-lg font-bold text-white">
                          {stage.tab}
                        </p>
                      </button>
                    )
                  })}
                </div>

                {/* Active Stage Feature Callout */}
                <div className="rounded-2xl bg-black/55 border border-white/[0.09] p-5 min-h-[168px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.tab}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-2.5"
                    >
                      <span
                        className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider border"
                        style={{
                          color: activeStage.accentColor,
                          borderColor: `${activeStage.accentColor}55`,
                          backgroundColor: `${activeStage.accentColor}12`,
                        }}
                      >
                        {activeStage.metric}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                        {activeStage.headline}
                      </h3>
                      <p className="text-base leading-relaxed text-white/65">
                        {activeStage.callout}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Column: Real Desktop Screenshot in Curved AMOLED Frame */}
              <div className="lg:col-span-8">
                <AppShowcaseSlot
                  activeTab={activeStage.tab}
                  accentColor={activeStage.accentColor}
                  statusText={activeStage.metric}
                  scrollZoom={scrollZoom}
                  onSelectTab={(tab) => {
                    const idx = STUDIO_STAGES.findIndex((s) => s.tab === tab)
                    if (idx !== -1) selectStage(idx, true)
                  }}
                />
              </div>
            </div>

            {/* Desktop Scroll Progress Strip */}
            <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-white/50">
                Stage {activeStage.step} of 04 — {activeStage.tab} Workspace
              </span>
              <div className="hidden lg:flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-white/40">
                  Scroll to advance
                </span>
                <div className="w-36 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#00F0FF] via-[#A855F7] to-[#FF2A5F]"
                    style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
