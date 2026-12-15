import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Cpu, Film, Wand2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MagneticButton } from '../components/MagneticButton'
import { WORKFLOW_STAGES } from '../data/presets'

export function WorkflowPage() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const stageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1.01, 0.995])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      setActiveIndex(0)
    } else if (latest < 0.68) {
      setActiveIndex(1)
    } else {
      setActiveIndex(2)
    }
  })

  const jumpToStage = (index: number) => {
    setActiveIndex(index)
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollableDistance = Math.max(
      0,
      containerRef.current.offsetHeight - window.innerHeight,
    )
    const ratio = index === 0 ? 0.04 : index === 1 ? 0.5 : 0.92
    window.scrollTo({ top: containerTop + scrollableDistance * ratio, behavior: 'smooth' })
  }

  const activeStage = WORKFLOW_STAGES[activeIndex]

  return (
    <div className="pt-36">
      {/* Page Intro */}
      <section className="px-6 pt-8 pb-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xl font-medium text-[#06B6D4] mb-3">Autonomous Pipeline</p>
          <h1 className="display-monumental font-bold text-white max-w-5xl">
            From Raw Folder to Cinema Master.
          </h1>
        </motion.div>
      </section>

      {/* 320vh Sticky Scroll Walkthrough */}
      <section ref={containerRef} className="relative px-6 min-h-[320vh] max-w-7xl mx-auto">
        <div className="lg:sticky lg:top-28 lg:h-[calc(100vh-8.5rem)] flex items-center py-6 lg:py-0">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Compact Interactive Chapters Fitting Cleanly Inside Viewport */}
            <div className="lg:col-span-5 space-y-3.5">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`w-full text-left rounded-3xl p-5 sm:p-6 transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? 'glass-surface border-cyan-400/50 bg-white/[0.04] shadow-[0_0_32px_rgba(139,92,246,0.22)] opacity-100'
                        : 'bg-transparent border-white/[0.06] opacity-45 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 mb-1.5">
                      <span className="font-orbitron text-xl font-extrabold text-[#06B6D4]">
                        {stage.number}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                        {stage.headline}
                      </h2>
                    </div>
                    <p className="text-lg leading-snug text-white/70">
                      {stage.description}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Right: Pinned Glass Stage Constrained to max-h-[520px] */}
            <div className="lg:col-span-7">
              <motion.div
                style={{ scale: stageScale }}
                className="glass-surface rounded-3xl p-7 sm:p-9 max-h-[520px] flex flex-col justify-between relative overflow-hidden shadow-[0_36px_110px_rgba(0,0,0,0.75)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 right-0 h-72 w-72 rounded-full bg-[#8B5CF6]/18 blur-[120px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-28 left-0 h-72 w-72 rounded-full bg-[#06B6D4]/15 blur-[120px]"
                />

                <div className="relative z-10 flex items-center justify-between gap-6 pb-5 border-b border-white/[0.08]">
                  <span className="text-xl font-semibold text-white">
                    {activeStage.stageLabel}
                  </span>
                  <div className="w-36 h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
                      style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                    />
                  </div>
                </div>

                <div className="relative z-10 my-6 flex-1 flex items-center">
                  <AnimatePresence mode="wait">
                    {activeIndex === 0 && (
                      <motion.div
                        key="wf-01"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.28 }}
                        className="w-full space-y-5"
                      >
                        <div className="flex items-center gap-3 text-lg font-medium text-white/80">
                          <Film className="h-6 w-6 text-[#8B5CF6]" />
                          <span>Multimodal Vision &amp; Transient Analysis</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Card 1: Peak Hook */}
                          <div className="rounded-2xl bg-black/50 border border-white/[0.09] p-4 flex flex-col justify-between">
                            <div className="h-24 rounded-xl bg-[#070910] border border-white/[0.06] flex items-center justify-center p-2 mb-3">
                              <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                                <motion.path
                                  d="M16 22V10H32M88 10H104V22M16 50V62H32M88 62H104V50"
                                  stroke="#8B5CF6"
                                  strokeWidth="2.5"
                                  fill="none"
                                  animate={{ opacity: [0.6, 1, 0.6] }}
                                  transition={{ duration: 1.8, repeat: Infinity }}
                                />
                                <motion.rect
                                  x="34"
                                  y="20"
                                  width="52"
                                  height="32"
                                  rx="6"
                                  fill="rgba(139,92,246,0.2)"
                                  stroke="#06B6D4"
                                  strokeWidth="1.6"
                                  animate={{ scale: [0.96, 1.04, 0.96] }}
                                  transition={{ duration: 2.2, repeat: Infinity }}
                                  style={{ transformOrigin: '60px 36px' }}
                                />
                              </svg>
                            </div>
                            <p className="text-lg font-semibold text-white">Peak Hook</p>
                            <p className="text-sm font-medium text-[#DDD6FE] mt-0.5">
                              +94% Motion Peak
                            </p>
                          </div>

                          {/* Card 2: Clean Speech */}
                          <div className="rounded-2xl bg-black/50 border border-white/[0.09] p-4 flex flex-col justify-between">
                            <div className="h-24 rounded-xl bg-[#070910] border border-white/[0.06] flex items-center justify-center p-2 mb-3">
                              <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                                {[20, 34, 48, 30, 52, 40, 26, 44, 22].map((h, i) => (
                                  <motion.rect
                                    key={i}
                                    x={14 + i * 11}
                                    y={36 - h / 2}
                                    width="6"
                                    height={h}
                                    rx="3"
                                    fill={i % 2 === 0 ? '#06B6D4' : '#8B5CF6'}
                                    animate={{ scaleY: [0.72, 1.12, 0.72] }}
                                    transition={{
                                      duration: 1.4,
                                      delay: i * 0.1,
                                      repeat: Infinity,
                                    }}
                                    style={{ transformOrigin: `${17 + i * 11}px 36px` }}
                                  />
                                ))}
                              </svg>
                            </div>
                            <p className="text-lg font-semibold text-white">Clean Speech</p>
                            <p className="text-sm font-medium text-[#67E8F9] mt-0.5">
                              -14 dB Auto-Duck
                            </p>
                          </div>

                          {/* Card 3: Downbeat */}
                          <div className="rounded-2xl bg-black/50 border border-white/[0.09] p-4 flex flex-col justify-between">
                            <div className="h-24 rounded-xl bg-[#070910] border border-white/[0.06] flex items-center justify-center p-2 mb-3">
                              <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                                {[18, 42, 66, 90].map((xPos, i) => (
                                  <g key={xPos}>
                                    <line
                                      x1={xPos}
                                      y1="14"
                                      x2={xPos}
                                      y2="58"
                                      stroke="rgba(6,182,212,0.55)"
                                      strokeWidth="2"
                                    />
                                    <motion.circle
                                      cx={xPos}
                                      cy="22"
                                      r="4"
                                      fill="#06B6D4"
                                      animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.25, 0.85] }}
                                      transition={{ duration: 1.2, delay: i * 0.25, repeat: Infinity }}
                                    />
                                  </g>
                                ))}
                                <motion.line
                                  x1="14"
                                  y1="12"
                                  x2="14"
                                  y2="60"
                                  stroke="#8B5CF6"
                                  strokeWidth="2.5"
                                  animate={{ x1: [14, 102, 14], x2: [14, 102, 14] }}
                                  transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                                />
                              </svg>
                            </div>
                            <p className="text-lg font-semibold text-white">Downbeat</p>
                            <p className="text-sm font-medium text-[#67E8F9] mt-0.5">
                              118 BPM Locked
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 1 && (
                      <motion.div
                        key="wf-02"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.28 }}
                        className="w-full space-y-5"
                      >
                        <div className="flex items-center gap-3 text-lg font-medium text-white/80">
                          <Wand2 className="h-6 w-6 text-[#06B6D4]" />
                          <span>Autonomous Story Arc &amp; Motion-Graphics Cues</span>
                        </div>
                        <div className="space-y-3.5">
                          {[
                            { label: '01. Peak-Motion Cold Open', width: '78%' },
                            { label: '02. Beat-Locked J/L Cut Montage', width: '94%' },
                            { label: '03. Snare-Drop Outro & Title Lockup', width: '88%' },
                          ].map((act) => (
                            <div
                              key={act.label}
                              className="rounded-2xl bg-black/45 border border-white/[0.08] px-5 py-4 space-y-2.5"
                            >
                              <p className="text-lg font-semibold text-white">{act.label}</p>
                              <div className="h-2.5 rounded-full bg-white/[0.08] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
                                  style={{ width: act.width }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 2 && (
                      <motion.div
                        key="wf-03"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.28 }}
                        className="w-full space-y-5"
                      >
                        <div className="flex items-center gap-3 text-lg font-medium text-white/80">
                          <Cpu className="h-6 w-6 text-[#8B5CF6]" />
                          <span>Hardware-Accelerated Local Master Pipeline</span>
                        </div>
                        <div className="rounded-3xl bg-black/45 border border-white/[0.08] p-7 space-y-5">
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-2xl font-bold text-white">
                              EDITZZ_Master_4K60.mp4
                            </span>
                            <span className="text-xl font-semibold text-[#67E8F9]">
                              4.8× Speed
                            </span>
                          </div>
                          <div className="h-3 rounded-full bg-white/[0.08] overflow-hidden">
                            <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]" />
                          </div>
                          <p className="text-lg text-white/60">
                            NVENC &amp; Apple VideoToolbox export complete—zero cloud upload wait.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-5 border-t border-white/[0.08]">
                  <span className="text-lg text-white/55">Stage {activeStage.number} of 03</span>
                  <span className="text-xl font-semibold text-[#67E8F9]">
                    {activeStage.stageMetric}
                  </span>
                </div>
              </motion.div>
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
          <ArrowRight className="h-5 w-5 text-[#06B6D4]" />
        </MagneticButton>
      </section>
    </div>
  )
}
