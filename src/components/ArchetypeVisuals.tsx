import { motion } from 'framer-motion'
import type { CreatorModeId } from '../data/presets'

interface ArchetypeVisualProps {
  modeId: CreatorModeId
  compact?: boolean
}

export function ArchetypeVisual({ modeId, compact = false }: ArchetypeVisualProps) {
  const heightClass = compact ? 'h-28' : 'h-56 sm:h-64'

  if (modeId === 'automotive') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#050508] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="auto-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF2A5F" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
          </defs>
          {/* RPM / Speed ramp horizon grid */}
          <line x1="24" y1="112" x2="336" y2="112" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M40 94 L110 94 L152 34 L224 34 L258 84 L328 24" stroke="url(#auto-grad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Telemetry hit markers */}
          <motion.circle
            cx="152"
            cy="34"
            r="7"
            fill="rgba(255,42,95,0.28)"
            stroke="#FF2A5F"
            strokeWidth="2"
            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.3, repeat: Infinity }}
          />
          <motion.circle
            cx="328"
            cy="24"
            r="7"
            fill="rgba(0,240,255,0.28)"
            stroke="#00F0FF"
            strokeWidth="2"
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 1.3, delay: 0.35, repeat: Infinity }}
          />
          <motion.line
            x1="40"
            y1="20"
            x2="40"
            y2="118"
            stroke="#FF2A5F"
            strokeWidth="2"
            animate={{ x1: [40, 328, 40], x2: [40, 328, 40] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    )
  }

  if (modeId === 'travel-vlog') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#050508] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="travel-vlog-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          {/* Chained directional scenes */}
          <rect x="34" y="26" width="66" height="86" rx="10" fill="rgba(0,240,255,0.14)" stroke="rgba(0,240,255,0.65)" strokeWidth="1.8" />
          <rect x="147" y="26" width="66" height="86" rx="10" fill="rgba(168,85,247,0.16)" stroke="rgba(168,85,247,0.7)" strokeWidth="1.8" />
          <rect x="260" y="26" width="66" height="86" rx="10" fill="rgba(0,240,255,0.12)" stroke="rgba(255,255,255,0.32)" strokeWidth="1.8" />
          {/* Whip match-cut arrows */}
          <motion.path
            d="M108 69 H138 M130 61 L139 69 L130 77"
            stroke="url(#travel-vlog-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={{ x: [-4, 4, -4] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M221 69 H251 M243 61 L252 69 L243 77"
            stroke="url(#travel-vlog-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={{ x: [-4, 4, -4] }}
            transition={{ duration: 1.7, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Auto-duck audio envelope */}
          <path
            d="M46 96 L94 96 L114 106 L246 106 L266 96 L314 96"
            stroke="#00F0FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    )
  }

  if (modeId === 'saas-launch') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#050508] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="saas-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
          </defs>
          <motion.rect
            x="108"
            y="24"
            width="144"
            height="92"
            rx="16"
            fill="rgba(168,85,247,0.08)"
            stroke="url(#saas-grad)"
            strokeWidth="2.2"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <rect x="128" y="42" width="104" height="14" rx="5" fill="rgba(0,240,255,0.22)" />
          <rect x="128" y="64" width="68" height="34" rx="8" fill="rgba(168,85,247,0.25)" stroke="#A855F7" strokeWidth="1.5" />
          <rect x="204" y="64" width="28" height="34" rx="8" fill="rgba(0,240,255,0.22)" stroke="#00F0FF" strokeWidth="1.5" />
          <motion.path
            d="M236 48 L278 34 H322"
            stroke="#00F0FF"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse' }}
          />
          <circle cx="322" cy="34" r="4" fill="#00F0FF" />
          <path d="M124 88 L82 104 H38" stroke="#A855F7" strokeWidth="2" fill="none" />
          <circle cx="38" cy="104" r="4" fill="#A855F7" />
        </svg>
      </div>
    )
  }

  if (modeId === 'fitness') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#050508] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="fit-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF2A5F" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          {/* High-impact sub-bass transient spikes */}
          {Array.from({ length: 18 }).map((_, idx) => {
            const isImpact = idx === 4 || idx === 9 || idx === 14
            const barH = isImpact ? 76 : 20 + ((idx * 17) % 30)
            const x = 44 + idx * 15.5
            const y = 70 - barH / 2
            return (
              <motion.rect
                key={idx}
                x={x}
                y={y}
                width="8"
                height={barH}
                rx="4"
                fill={isImpact ? '#FF2A5F' : 'url(#fit-grad)'}
                animate={{
                  scaleY: isImpact ? [0.85, 1.15, 0.85] : [0.75, 1.05, 0.75],
                }}
                transition={{
                  duration: 1.1,
                  delay: idx * 0.05,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${x + 4}px 70px` }}
              />
            )
          })}
        </svg>
      </div>
    )
  }

  if (modeId === 'gaming') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl bg-[#050508] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
      >
        <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="game-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
          </defs>
          <line x1="28" y1="108" x2="332" y2="108" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <line x1="28" y1="70" x2="332" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" strokeWidth="1.5" />
          <motion.path
            d="M28 102 C82 102, 102 28, 146 28 C184 28, 198 96, 240 96 C276 96, 290 36, 332 36"
            stroke="url(#game-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0.25 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
          <motion.circle
            cx="146"
            cy="28"
            r="8"
            fill="rgba(0,240,255,0.28)"
            stroke="#00F0FF"
            strokeWidth="2"
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.3, repeat: Infinity }}
          />
          <motion.circle
            cx="240"
            cy="96"
            r="7"
            fill="rgba(168,85,247,0.3)"
            stroke="#A855F7"
            strokeWidth="2"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.3, delay: 0.4, repeat: Infinity }}
          />
        </svg>
      </div>
    )
  }

  // talking-head
  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl bg-[#050508] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4`}
    >
      <svg viewBox="0 0 360 140" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="talk-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>
        </defs>
        <rect
          x="132"
          y="22"
          width="104"
          height="26"
          rx="7"
          fill="rgba(168,85,247,0.26)"
          stroke="#A855F7"
          strokeWidth="1.6"
        />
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
