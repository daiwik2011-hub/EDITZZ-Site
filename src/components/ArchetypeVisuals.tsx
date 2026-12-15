import { motion } from 'framer-motion'
import type { CreatorModeId } from '../data/presets'

interface ArchetypeVisualProps {
  modeId: CreatorModeId
  compact?: boolean
}

export function ArchetypeVisual({ modeId, compact = false }: ArchetypeVisualProps) {
  const heightClass = compact ? 'h-28' : 'h-56 sm:h-64'

  if (modeId === 'vlogs') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#070910] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="vlog-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          {/* Viewfinder corner reticles */}
          <path d="M24 38V20H48M312 20H336V38M24 102V120H48M312 120H336V102" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" fill="none" />
          {/* Beat-locked B-roll cut blocks */}
          <motion.rect
            x="44"
            y="42"
            width="68"
            height="22"
            rx="6"
            fill="rgba(139,92,246,0.35)"
            stroke="#8B5CF6"
            strokeWidth="1.5"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <motion.rect
            x="120"
            y="42"
            width="92"
            height="22"
            rx="6"
            fill="rgba(6,182,212,0.3)"
            stroke="#06B6D4"
            strokeWidth="1.5"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <rect
            x="220"
            y="42"
            width="96"
            height="22"
            rx="6"
            fill="rgba(139,92,246,0.28)"
            stroke="#8B5CF6"
            strokeWidth="1.5"
          />
          {/* Auto Voice-Over Ducking envelope (-14 dB) */}
          <path
            d="M44 92 L106 92 L126 108 L212 108 L232 92 L316 92"
            stroke="url(#vlog-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Playhead */}
          <motion.line
            x1="70"
            y1="26"
            x2="70"
            y2="114"
            stroke="#06B6D4"
            strokeWidth="2"
            animate={{ x1: [56, 296, 56], x2: [56, 296, 56] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    )
  }

  if (modeId === 'gaming') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#070910] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="game-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          {/* Baseline grid */}
          <line x1="28" y1="108" x2="332" y2="108" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <line x1="28" y1="70" x2="332" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" strokeWidth="1.5" />
          {/* Velocity Speed-Ramp Spline */}
          <motion.path
            d="M28 102 C82 102, 102 28, 146 28 C184 28, 198 96, 240 96 C276 96, 290 36, 332 36"
            stroke="url(#game-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0.25 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
          {/* Snare-drop transient flash markers */}
          <motion.circle
            cx="146"
            cy="28"
            r="8"
            fill="rgba(6,182,212,0.28)"
            stroke="#06B6D4"
            strokeWidth="2"
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <motion.circle
            cx="240"
            cy="96"
            r="7"
            fill="rgba(139,92,246,0.3)"
            stroke="#8B5CF6"
            strokeWidth="2"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.4, delay: 0.4, repeat: Infinity }}
          />
        </svg>
      </div>
    )
  }

  if (modeId === 'travel') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#070910] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="travel-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          {/* Three chained 9:16 scene frames */}
          <rect x="44" y="24" width="54" height="92" rx="10" fill="rgba(139,92,246,0.18)" stroke="rgba(139,92,246,0.6)" strokeWidth="1.8" />
          <rect x="153" y="24" width="54" height="92" rx="10" fill="rgba(6,182,212,0.16)" stroke="rgba(6,182,212,0.7)" strokeWidth="1.8" />
          <rect x="262" y="24" width="54" height="92" rx="10" fill="rgba(139,92,246,0.18)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.8" />
          {/* Directional whip match-cut arrows */}
          <motion.path
            d="M106 70 H144 M136 62 L145 70 L136 78"
            stroke="url(#travel-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={{ x: [-4, 4, -4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M215 70 H253 M245 62 L254 70 L245 78"
            stroke="url(#travel-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={{ x: [-4, 4, -4] }}
            transition={{ duration: 1.8, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Title lockup bar in final frame */}
          <rect x="272" y="88" width="34" height="6" rx="3" fill="#06B6D4" />
        </svg>
      </div>
    )
  }

  if (modeId === 'commercial') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#070910] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="comm-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          {/* Clean hero product frame */}
          <motion.rect
            x="116"
            y="26"
            width="128"
            height="88"
            rx="16"
            fill="rgba(255,255,255,0.03)"
            stroke="url(#comm-grad)"
            strokeWidth="2.2"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          {/* Inner hero silhouette */}
          <polygon points="180,44 212,70 180,96 148,70" fill="rgba(6,182,212,0.22)" stroke="#06B6D4" strokeWidth="1.8" />
          {/* Minimal kinetic callout leader lines */}
          <motion.path
            d="M198 56 L262 38 H314"
            stroke="#06B6D4"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse' }}
          />
          <circle cx="314" cy="38" r="4" fill="#06B6D4" />
          <path d="M162 84 L98 102 H46" stroke="#8B5CF6" strokeWidth="2" fill="none" />
          <circle cx="46" cy="102" r="4" fill="#8B5CF6" />
        </svg>
      </div>
    )
  }

  // talking-head
  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl bg-[#070910] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
    >
      <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="talk-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        {/* Contextual B-roll cutaway layer */}
        <rect
          x="132"
          y="24"
          width="104"
          height="26"
          rx="7"
          fill="rgba(6,182,212,0.26)"
          stroke="#06B6D4"
          strokeWidth="1.6"
        />
        {/* Vocal cadence bars with silence-trimmed gaps */}
        {Array.from({ length: 22 }).map((_, idx) => {
          const isTrimmedGap = idx === 7 || idx === 8 || idx === 15
          const barHeight = isTrimmedGap ? 6 : 22 + ((idx * 13) % 34)
          const x = 36 + idx * 13.5
          const y = 90 - barHeight / 2
          return (
            <motion.rect
              key={idx}
              x={x}
              y={y}
              width="7"
              height={barHeight}
              rx="3.5"
              fill={isTrimmedGap ? 'rgba(255,255,255,0.12)' : 'url(#talk-grad)'}
              animate={
                isTrimmedGap
                  ? undefined
                  : { scaleY: [0.82, 1.08, 0.82] }
              }
              transition={{
                duration: 1.5,
                delay: idx * 0.06,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${x + 3.5}px 90px` }}
            />
          )
        })}
      </svg>
    </div>
  )
}
