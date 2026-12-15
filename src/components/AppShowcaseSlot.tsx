import type { ReactNode } from 'react'

interface AppShowcaseSlotProps {
  screenshotSrc?: string
  screenshotAlt: string
  fallback: ReactNode
  className?: string
}

/**
 * Modular media slot that renders a real EDITZZ desktop UI screenshot when
 * provided, or falls back cleanly to a live vector/motion studio visualizer.
 */
export function AppShowcaseSlot({
  screenshotSrc,
  screenshotAlt,
  fallback,
  className = '',
}: AppShowcaseSlotProps) {
  if (screenshotSrc) {
    return (
      <div
        className={`relative overflow-hidden rounded-3xl border border-white/10 bg-[#070910] ${className}`}
      >
        <img
          src={screenshotSrc}
          alt={screenshotAlt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    )
  }

  return <div className={className}>{fallback}</div>
}
