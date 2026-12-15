import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { useRef } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  variant?: 'primary' | 'glass' | 'ghost'
  className?: string
  ariaLabel?: string
  pull?: number
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary:
    'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-semibold shadow-[0_10px_34px_-10px_rgba(139,92,246,0.55)] hover:brightness-110',
  glass:
    'glass-surface text-white/90 font-medium hover:bg-white/[0.08] hover:border-white/20',
  ghost:
    'bg-transparent text-white/75 font-medium hover:text-white',
}

export function MagneticButton({
  children,
  onClick,
  href,
  type = 'button',
  disabled = false,
  variant = 'primary',
  className = '',
  ariaLabel,
  pull = 6,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.45 })
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.45 })

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    rawX.set(Math.max(-pull, Math.min(pull, offsetX * pull)))
    rawY.set(Math.max(-pull, Math.min(pull, offsetY * pull)))
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const sharedClasses = `inline-flex items-center justify-center gap-2 rounded-full transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/80 disabled:opacity-45 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x, y }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={sharedClasses}
        aria-label={ariaLabel}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={sharedClasses}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  )
}
