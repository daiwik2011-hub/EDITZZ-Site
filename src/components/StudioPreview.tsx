import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Film, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { CREATOR_MODES, type StudioTab } from '../data/presets'
import { AppShowcaseSlot } from './AppShowcaseSlot'
import { ArchetypeVisual } from './ArchetypeVisuals'

const TABS: StudioTab[] = ['Media', 'Director', 'Render']

export function StudioPreview() {
  const [activeTab, setActiveTab] = useState<StudioTab>('Director')
  const [activeModeId, setActiveModeId] = useState(CREATOR_MODES[0].id)

  const activeMode =
    CREATOR_MODES.find((mode) => mode.id === activeModeId) ?? CREATOR_MODES[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-7xl mx-auto"
    >
      <div className="glass-surface rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_36px_110px_rgba(0,0,0,0.75)]">
        {/* Clean 3-Tab Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-8 mb-8 border-b border-white/[0.08]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              EDITZZ Studio
            </h2>
            <p className="text-lg text-white/55 mt-1">
              One workspace from raw folder to master export.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Studio workspace views"
            className="inline-flex items-center rounded-full bg-black/50 border border-white/[0.08] p-1.5 self-start sm:self-auto gap-1"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-full px-6 py-2.5 text-lg font-medium transition-all cursor-pointer border ${
                    active
                      ? 'text-white border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)]'
                      : 'text-white/55 hover:text-white border-transparent'
                  }`}
                >
                  <span>{tab}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Large Visual Stage */}
        <AnimatePresence mode="wait">
          {activeTab === 'Media' && (
            <motion.div
              key="media"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              <div className="lg:col-span-7 rounded-3xl bg-black/45 border border-white/[0.08] p-8 flex flex-col justify-between min-h-[360px]">
                <div className="flex items-center gap-3 text-xl font-semibold text-white">
                  <Film className="h-6 w-6 text-[#8B5CF6]" />
                  <span>Indexed Camera Pool</span>
                </div>

                <div className="space-y-4 my-8">
                  {[
                    { file: 'A004_Main_Camera.mov', role: 'Peak-Motion Hook' },
                    { file: 'A009_B_Roll_120fps.mov', role: 'Speed-Ramp Cut' },
                    { file: 'B002_Clean_Dialogue.mov', role: 'Voice Track' },
                  ].map((clip) => (
                    <div
                      key={clip.file}
                      className="rounded-2xl bg-white/[0.04] border border-white/[0.07] px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <span className="text-lg font-medium text-white truncate">{clip.file}</span>
                      <span className="text-lg text-[#67E8F9] shrink-0">{clip.role}</span>
                    </div>
                  ))}
                </div>

                <p className="text-lg text-white/55">
                  Scans footage and spoken audio locally with zero cloud uploads.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-black/45 border border-white/[0.08] p-8 flex flex-col justify-between min-h-[360px]">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-semibold text-white">Beat Grid</span>
                  <span className="text-xl font-semibold text-[#67E8F9]">118 BPM</span>
                </div>

                <div className="h-40 rounded-2xl bg-white/[0.03] border border-white/[0.06] px-5 py-6 flex items-end gap-1.5">
                  {Array.from({ length: 24 }).map((_, idx) => {
                    const heightPct = 28 + ((idx * 19) % 64)
                    const isDownbeat = idx % 4 === 0
                    return (
                      <div
                        key={idx}
                        className={`flex-1 rounded-t-md ${
                          isDownbeat
                            ? 'bg-gradient-to-t from-[#8B5CF6] to-[#06B6D4]'
                            : 'bg-white/15'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    )
                  })}
                </div>

                <p className="text-lg text-white/55">
                  Every transient is locked to the millisecond before assembly begins.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'Director' && (
            <motion.div
              key="director"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Interactive Mode Switcher inside Director Preview */}
              <div className="flex flex-wrap items-center gap-3">
                {CREATOR_MODES.map((mode) => {
                  const selected = mode.id === activeMode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveModeId(mode.id)}
                      className={`rounded-full px-5 py-2.5 text-lg font-medium transition-all cursor-pointer border ${
                        selected
                          ? 'text-white border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)]'
                          : 'text-white/55 border-white/[0.08] bg-black/30 hover:text-white'
                      }`}
                    >
                      {mode.title}
                    </button>
                  )
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <AppShowcaseSlot
                    screenshotAlt={`EDITZZ ${activeMode.title} timeline`}
                    fallback={<ArchetypeVisual modeId={activeMode.id} />}
                  />
                </div>

                <div className="lg:col-span-5 space-y-3.5">
                  <p className="text-lg font-medium text-[#67E8F9]">{activeMode.specLine}</p>
                  {activeMode.timelineSteps.map((step) => (
                    <div
                      key={step}
                      className="rounded-2xl bg-black/45 border border-white/[0.08] px-5 py-4 text-lg font-medium text-white"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Render' && (
            <motion.div
              key="render"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="rounded-3xl bg-black/45 border border-white/[0.08] p-8 min-h-[280px] flex flex-col justify-between">
                <Cpu className="h-7 w-7 text-[#8B5CF6]" />
                <div>
                  <p className="text-3xl font-bold text-white mb-2">4.8× Speed</p>
                  <p className="text-lg text-white/60">
                    Native NVENC and Apple VideoToolbox hardware acceleration.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-black/45 border border-white/[0.08] p-8 min-h-[280px] flex flex-col justify-between">
                <Sparkles className="h-7 w-7 text-[#06B6D4]" />
                <div>
                  <p className="text-3xl font-bold text-white mb-2">4K 10-Bit</p>
                  <p className="text-lg text-white/60">
                    Broadcast loudness normalization and clean color grading built in.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-black/45 border border-white/[0.08] p-8 min-h-[280px] flex flex-col justify-between">
                <Film className="h-7 w-7 text-[#8B5CF6]" />
                <div>
                  <p className="text-3xl font-bold text-white mb-2">100% Local</p>
                  <p className="text-lg text-white/60">
                    Zero cloud render queues. Every frame stays on your machine.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
