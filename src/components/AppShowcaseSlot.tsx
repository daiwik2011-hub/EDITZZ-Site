import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import type { MouseEvent } from 'react'
import { useId, useRef } from 'react'
import { STUDIO_STAGES, type StudioTab } from '../data/presets'

interface AppShowcaseSlotProps {
  activeTab?: StudioTab
  screenshotSrc?: string
  screenshotAlt?: string
  onSelectTab?: (tab: StudioTab) => void
  scrollZoom?: MotionValue<number>
  accentColor?: string
  statusText?: string
  className?: string
  showTabPills?: boolean
}

/**
 * Curved AMOLED #050508 glass desktop window frame with subtle hover 3D parallax,
 * active studio tab pills (Media, Canvas, Tweaks, Render), and crisp cross-fading
 * real desktop screenshots.
 */
export function AppShowcaseSlot({
  activeTab = 'Media',
  screenshotSrc,
  screenshotAlt,
  onSelectTab,
  scrollZoom,
  accentColor = '#00F0FF',
  statusText = 'Local GPU • 0 MB Uploaded',
  className = '',
  showTabPills = true,
}: AppShowcaseSlotProps) {
  const frameRef = useRef<HTMLDivElement | null>(null)
  const pillLayoutId = useId()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 26, mass: 0.5 })
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 26, mass: 0.5 })

  const rotateY = useTransform(smoothX, [-1, 1], [-4.5, 4.5])
  const rotateX = useTransform(smoothY, [-1, 1], [3.5, -3.5])
  const innerShiftX = useTransform(smoothX, [-1, 1], [-8, 8])
  const innerShiftY = useTransform(smoothY, [-1, 1], [-6, 6])

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return
    const rect = frameRef.current.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
    pointerX.set(Math.max(-1, Math.min(1, nx)))
    pointerY.set(Math.max(-1, Math.min(1, ny)))
  }

  const handleMouseLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const useStageCrossfade = !screenshotSrc
  const activeStage =
    STUDIO_STAGES.find((stage) => stage.tab === activeTab) ?? STUDIO_STAGES[0]

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative [perspective:1400px] ${className}`}
    >
      {/* Subtle outer neon aura keyed to active stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-45 blur-2xl transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${accentColor}26, rgba(168, 85, 247, 0.12) 45%, transparent 75%)`,
        }}
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative rounded-[1.75rem] border border-white/[0.12] bg-[#050508]/95 shadow-[0_36px_110px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.08)] overflow-hidden will-change-transform"
      >
        {/* AMOLED Glass Top Desktop Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#08090F]/95 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF2A5F]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00F0FF]/80" />
            </div>
            <span className="hidden sm:inline-block font-orbitron text-[11px] font-bold tracking-[0.2em] text-white/60 uppercase">
              EDITZZ Studio
            </span>
          </div>

          {showTabPills && (
            <div
              role="tablist"
              aria-label="Desktop workspace tabs"
              className="flex items-center gap-1 rounded-full bg-black/70 border border-white/[0.08] p-1"
            >
              {STUDIO_STAGES.map((stage) => {
                const isActive = stage.tab === activeTab
                const pillContent = (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId={`window-active-pill-${pillLayoutId}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full border border-[#00F0FF]/45 bg-[#00F0FF]/10 shadow-[0_0_20px_rgba(0,240,255,0.22)]"
                      />
                    )}
                    <span className="relative z-10">{stage.tab}</span>
                  </>
                )

                if (onSelectTab) {
                  return (
                    <button
                      key={stage.tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectTab(stage.tab)}
                      className={`relative rounded-full px-3 sm:px-3.5 py-1 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isActive ? 'text-white' : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      {pillContent}
                    </button>
                  )
                }

                return (
                  <span
                    key={stage.tab}
                    className={`relative rounded-full px-3 sm:px-3.5 py-1 text-xs sm:text-sm font-medium ${
                      isActive ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    {pillContent}
                  </span>
                )
              })}
            </div>
          )}

          <div className="hidden md:flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1">
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: accentColor }}
            />
            <span className="text-xs font-medium text-white/70 whitespace-nowrap">
              {statusText}
            </span>
          </div>
        </div>

        {/* Crisp Real Desktop Screenshot Viewport */}
        <motion.div
          style={{
            x: innerShiftX,
            y: innerShiftY,
            scale: scrollZoom ?? 1,
          }}
          className="relative w-full aspect-[2/1] bg-[#050508] overflow-hidden will-change-transform"
        >
          {useStageCrossfade ? (
            STUDIO_STAGES.map((stage) => {
              const isCurrent = stage.tab === activeStage.tab
              return (
                <motion.img
                  key={stage.tab}
                  src={stage.screenshotSrc}
                  alt={stage.screenshotAlt}
                  initial={false}
                  animate={{
                    opacity: isCurrent ? 1 : 0,
                    scale: isCurrent ? 1 : 1.035,
                  }}
                  transition={{
                    opacity: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className={`absolute inset-0 h-full w-full object-contain bg-[#050508] select-none ${
                    isCurrent ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'
                  }`}
                  draggable={false}
                />
              )
            })
          ) : (
            <motion.img
              key={screenshotSrc}
              src={screenshotSrc}
              alt={screenshotAlt ?? 'EDITZZ Studio desktop workspace'}
              initial={{ opacity: 0.4, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-contain bg-[#050508] select-none"
              draggable={false}
            />
          )}

          {/* Subtle glass edge reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/[0.015] to-white/[0.05]"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
