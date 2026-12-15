import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { LICENSE_PRICE_INR } from '../config/editzz'
import { BrandLogo } from './BrandLogo'
import { MagneticButton } from './MagneticButton'

interface NavbarProps {
  isUnlocked: boolean
  onActionClick: () => void
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Workflow', to: '/workflow' },
  { label: 'Studio', to: '/studio' },
  { label: 'Pricing', to: '/pricing' },
]

export function Navbar({ isUnlocked, onActionClick }: NavbarProps) {
  return (
    <header className="fixed top-5 left-0 right-0 z-40 px-6 pointer-events-none">
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className="mx-auto max-w-6xl glass-surface rounded-full px-6 py-3 flex items-center justify-between gap-6 pointer-events-auto shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
      >
        <NavLink
          to="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-full py-1"
          aria-label="EDITZZ home"
        >
          <BrandLogo size="nav" />
        </NavLink>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-5 py-2 rounded-full text-lg font-medium transition-all ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        <MagneticButton
          onClick={onActionClick}
          variant="primary"
          className="px-6 py-2.5 text-lg whitespace-nowrap"
        >
          {isUnlocked ? 'Download Studio' : `Download • ₹${LICENSE_PRICE_INR}`}
        </MagneticButton>
      </motion.nav>
    </header>
  )
}
