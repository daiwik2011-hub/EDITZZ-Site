import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShowcaseSlot } from '../components/AppShowcaseSlot'
import { MagneticButton } from '../components/MagneticButton'
import { WORKFLOW_STAGES } from '../data/presets'

const STAGE_RATIOS = [0.04, 0.36, 0.68, 0.95]

export function WorkflowPage() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const manualLockUntilRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const stageZoom = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    [0.99, 1.015, 0.995, 1.012],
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

  const jumpToStage = (index: number) => {
    const clamped = Math.max(0, Math.min(WORKFLOW_STAGES.length - 1, index))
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
    const ratio = STAGE_RATIOS[clamped] ?? 0.04
    window.scrollTo({
      top: containerTop + scrollableDistance * ratio,
      behavior: 'smooth',
    })
  }

  const activeStage = WORKFLOW_STAGES[activeIndex] ?? WORKFLOW_STAGES[0]

  return (
    <div className="pt-36">
      {/* Page Intro */}
      <section className="px-6 pt-8 pb-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xl font-medium text-[#00F0FF] mb-3">Autonomous Pipeline</p>
          <h1 className="display-monumental font-bold text-white max-w-5xl">
            From Raw Folder to Cinema Master.
          </h1>
        </motion.div>
      </section>

      {/* 340vh Sticky 4-Stage Walkthrough with Real Studio Screenshots */}
      <section ref={containerRef} className="relative px-6 lg:min-h-[340vh] max-w-7xl mx-auto">
        <div className="lg:sticky lg:top-20 lg:min-h-[calc(100vh-5.5rem)] flex items-center py-6 lg:py-4">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: 4 Interactive Pipeline Chapters */}
            <div className="lg:col-span-5 space-y-3">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`w-full text-left rounded-3xl p-4 sm:p-5 transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? 'glass-surface border-[#00F0FF]/50 bg-white/[0.04] shadow-[0_0_32px_rgba(0,240,255,0.16)] opacity-100'
                        : 'bg-transparent border-white/[0.06] opacity-45 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="font-orbitron text-lg font-extrabold text-[#00F0FF]">
                        {stage.number}
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-white">
                        {stage.headline}
                      </h2>
                    </div>
                    <p className="text-base leading-snug text-white/70">
                      {stage.description}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Right: Real Desktop Studio Screenshot inside AMOLED Frame */}
            <div className="lg:col-span-7 space-y-4">
              <AppShowcaseSlot
                activeTab={activeStage.tab}
                scrollZoom={stageZoom}
                statusText={activeStage.stageMetric}
                onSelectTab={(tab) => {
                  const idx = WORKFLOW_STAGES.findIndex((s) => s.tab === tab)
                  if (idx !== -1) jumpToStage(idx)
                }}
              />

              <div className="glass-surface rounded-2xl px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="text-base font-semibold text-white">
                  {activeStage.stageLabel}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-[#00F0FF]">
                    {activeStage.stageMetric}
                  </span>
                  <div className="hidden sm:block w-28 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#A855F7] to-[#00F0FF]"
                      style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Route Continuation */}
      <section className="px-6 py-28 max-w-7xl mx-auto text-center">
        <MagneticButton
          onClick={() => navigate('/studio')}
          variant="glass"
          className="px-10 py-5 text-xl"
        >
          <span>Explore Creator Modes</span>
          <ArrowRight className="h-5 w-5 text-[#00F0FF]" />
        </MagneticButton>
      </section>
    </div>
  )
}
