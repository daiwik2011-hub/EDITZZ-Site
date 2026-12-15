import { motion, useScroll } from 'framer-motion'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-white/[0.04]"
    >
      <motion.div
        className="h-full w-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
        style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
      />
    </div>
  )
}
