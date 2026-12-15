import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  baseVx: number
  baseVy: number
  radius: number
  alpha: number
  hue: 'violet' | 'cyan'
}

const MAX_PARTICLES = 34

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const particles: Particle[] = Array.from({ length: MAX_PARTICLES }, (_, index) => {
      const baseVx = (Math.random() - 0.5) * 0.22
      const baseVy = (Math.random() - 0.5) * 0.22 - 0.04
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius: 1.1 + Math.random() * 1.9,
        alpha: 0.16 + Math.random() * 0.34,
        hue: index % 2 === 0 ? 'violet' : 'cyan',
      }
    })

    let pointerX = width * 0.5
    let pointerY = height * 0.5
    let pointerVx = 0
    let pointerVy = 0
    let lastPointerX = pointerX
    let lastPointerY = pointerY
    let hasPointer = false

    const handlePointerMove = (event: PointerEvent) => {
      if (!hasPointer) {
        lastPointerX = event.clientX
        lastPointerY = event.clientY
        hasPointer = true
      }
      pointerX = event.clientX
      pointerY = event.clientY
      pointerVx = Math.max(-18, Math.min(18, pointerX - lastPointerX))
      pointerVy = Math.max(-18, Math.min(18, pointerY - lastPointerY))
      lastPointerX = pointerX
      lastPointerY = pointerY
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    let rafId = 0

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle =
          p.hue === 'violet'
            ? `rgba(139, 92, 246, ${p.alpha})`
            : `rgba(6, 182, 212, ${p.alpha})`
        ctx.fill()
      }
    }

    if (reducedMotion) {
      drawStatic()
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('pointermove', handlePointerMove)
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      // Decay pointer velocity smoothly each frame
      pointerVx *= 0.9
      pointerVy *= 0.9

      for (const p of particles) {
        if (hasPointer) {
          const dx = p.x - pointerX
          const dy = p.y - pointerY
          const distSq = dx * dx + dy * dy
          const influenceRadius = 220

          if (distSq < influenceRadius * influenceRadius) {
            const falloff = 1 - Math.sqrt(distSq) / influenceRadius
            p.vx += pointerVx * falloff * 0.014
            p.vy += pointerVy * falloff * 0.014
          }
        }

        // Gently return to natural drift velocity
        p.vx += (p.baseVx - p.vx) * 0.025
        p.vy += (p.baseVy - p.vy) * 0.025

        p.x += p.vx
        p.y += p.vy

        if (p.x < -12) p.x = width + 12
        if (p.x > width + 12) p.x = -12
        if (p.y < -12) p.y = height + 12
        if (p.y > height + 12) p.y = -12

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle =
          p.hue === 'violet'
            ? `rgba(139, 92, 246, ${p.alpha})`
            : `rgba(6, 182, 212, ${p.alpha})`
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
}
