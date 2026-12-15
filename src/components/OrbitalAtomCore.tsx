import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { StudioTab } from '../data/presets'

interface ElectronNode {
  label: string
  tab: StudioTab
  color: string
  glow: string
  ringTiltX: number
  ringTiltY: number
  ringSizePct: number
  durationSec: number
  initialDeg: number
}

const ORBIT_NODES: ElectronNode[] = [
  {
    label: 'Ingest',
    tab: 'Media',
    color: '#00F0FF',
    glow: 'rgba(0, 240, 255, 0.55)',
    ringTiltX: 68,
    ringTiltY: -24,
    ringSizePct: 92,
    durationSec: 14,
    initialDeg: 25,
  },
  {
    label: 'Beat-Sync',
    tab: 'Canvas',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.55)',
    ringTiltX: 64,
    ringTiltY: 32,
    ringSizePct: 86,
    durationSec: 17,
    initialDeg: 145,
  },
  {
    label: 'AI Direct',
    tab: 'Tweaks',
    color: '#FF2A5F',
    glow: 'rgba(255, 42, 95, 0.55)',
    ringTiltX: 73,
    ringTiltY: 4,
    ringSizePct: 96,
    durationSec: 20,
    initialDeg: 245,
  },
  {
    label: 'Render',
    tab: 'Render',
    color: '#00F0FF',
    glow: 'rgba(0, 240, 255, 0.55)',
    ringTiltX: 68,
    ringTiltY: -24,
    ringSizePct: 92,
    durationSec: 14,
    initialDeg: 205,
  },
]

interface OrbitalAtomCoreProps {
  onStageSelect?: (tab: StudioTab) => void
  className?: string
}

/**
 * Hardware-accelerated 3D orbital atom / neural-beat core centerpiece with
 * scroll-linked tilt & rotation, tilted glowing rings (#00F0FF, #FF2A5F, #A855F7),
 * and 4 orbiting electron nodes for Ingest, Beat-Sync, AI Direct, and Render.
 */
export function OrbitalAtomCore({
  onStageSelect,
  className = '',
}: OrbitalAtomCoreProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const atomRotateY = useTransform(scrollYProgress, [0, 1], [-18, 22])
  const atomRotateX = useTransform(scrollYProgress, [0, 1], [12, -14])
  const atomScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.96])

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center [perspective:1100px] select-none ${className}`}
    >
      {/* Ambient radial energy glow behind the atom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.16),rgba(168,85,247,0.14)_42%,rgba(255,42,95,0.08)_68%,transparent_78%)] blur-2xl"
      />

      <motion.div
        style={{
          rotateX: atomRotateX,
          rotateY: atomRotateY,
          scale: atomScale,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[420px] lg:h-[420px] flex items-center justify-center will-change-transform"
      >
        {/* Central Neural-Beat Core Sphere */}
        <div
          className="relative z-20 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-white/20 bg-[#050508]/90 shadow-[0_0_60px_rgba(0,240,255,0.35),0_0_90px_rgba(168,85,247,0.28)]"
          style={{ transform: 'translateZ(0px)' }}
        >
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.38)_0%,rgba(168,85,247,0.22)_52%,rgba(255,42,95,0.14)_80%,transparent_100%)]"
          />

          {/* Neural beat equalizer inside core */}
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <div className="flex items-end gap-1 h-6" aria-hidden="true">
              {[10, 20, 14, 24, 12].map((barH, idx) => (
                <motion.span
                  key={idx}
                  className="w-1 rounded-full bg-gradient-to-t from-[#A855F7] via-[#00F0FF] to-white"
                  style={{ height: barH }}
                  animate={{ scaleY: [0.45, 1.1, 0.55] }}
                  transition={{
                    duration: 1.1,
                    delay: idx * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
            <span className="font-orbitron text-[10px] font-bold tracking-[0.18em] text-white/90 uppercase">
              Beat Core
            </span>
          </div>
        </div>

        {/* 3 Tilted Glowing Orbital Rings */}
        {[
          {
            tiltX: 68,
            tiltY: -24,
            sizePct: 92,
            border: 'rgba(0, 240, 255, 0.55)',
            shadow: '0 0 26px rgba(0, 240, 255, 0.28), inset 0 0 22px rgba(0, 240, 255, 0.12)',
          },
          {
            tiltX: 64,
            tiltY: 32,
            sizePct: 86,
            border: 'rgba(255, 42, 95, 0.52)',
            shadow: '0 0 26px rgba(255, 42, 95, 0.24), inset 0 0 22px rgba(255, 42, 95, 0.1)',
          },
          {
            tiltX: 73,
            tiltY: 4,
            sizePct: 96,
            border: 'rgba(168, 85, 247, 0.55)',
            shadow: '0 0 28px rgba(168, 85, 247, 0.26), inset 0 0 22px rgba(168, 85, 247, 0.12)',
          },
        ].map((ring, idx) => (
          <div
            key={idx}
            aria-hidden="true"
            style={{
              width: `${ring.sizePct}%`,
              height: `${ring.sizePct}%`,
              transform: `rotateX(${ring.tiltX}deg) rotateY(${ring.tiltY}deg)`,
              transformStyle: 'preserve-3d',
              borderColor: ring.border,
              boxShadow: ring.shadow,
            }}
            className="pointer-events-none absolute rounded-full border-[1.5px]"
          />
        ))}

        {/* 4 Orbiting Electron Nodes (Ingest, Beat-Sync, AI Direct, Render) */}
        {ORBIT_NODES.map((node) => (
          <div
            key={node.label}
            style={{
              width: `${node.ringSizePct}%`,
              height: `${node.ringSizePct}%`,
              transform: `rotateX(${node.ringTiltX}deg) rotateY(${node.ringTiltY}deg)`,
              transformStyle: 'preserve-3d',
            }}
            className="pointer-events-none absolute flex items-center justify-center"
          >
            <motion.div
              initial={{ rotateZ: node.initialDeg }}
              animate={{ rotateZ: node.initialDeg + 360 }}
              transition={{
                duration: node.durationSec,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-full w-full will-change-transform"
            >
              {/* Electron Anchor at Top of Ring */}
              <div
                style={{ transformStyle: 'preserve-3d' }}
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                {/* Counter-rotate Z, then Y, then X so the badge faces forward upright */}
                <motion.div
                  initial={{ rotateZ: -node.initialDeg }}
                  animate={{ rotateZ: -(node.initialDeg + 360) }}
                  transition={{
                    duration: node.durationSec,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="will-change-transform"
                >
                  <div
                    style={{
                      transform: `rotateY(${-node.ringTiltY}deg) rotateX(${-node.ringTiltX}deg)`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onStageSelect?.(node.tab)}
                      className="pointer-events-auto group flex items-center gap-2 rounded-full border border-white/20 bg-[#050508]/90 backdrop-blur-md px-3.5 py-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.75)] hover:border-white/45 transition-all cursor-pointer"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: node.color,
                          boxShadow: `0 0 12px ${node.glow}`,
                        }}
                      />
                      <span className="text-xs sm:text-sm font-semibold tracking-wide text-white whitespace-nowrap">
                        {node.label}
                      </span>
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
