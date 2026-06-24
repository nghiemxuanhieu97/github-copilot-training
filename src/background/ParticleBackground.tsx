/**
 * Background layer — canvas particle field.
 * Lives in background/ per architecture rules.
 * Animation loop is self-contained; respects prefers-reduced-motion.
 */
import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number; opacity: number
  color: string
}

const COLORS = ['#FFC34A', '#D78D0E', '#F7B72E', '#FFFFFF', '#525252']

function mkParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -(Math.random() * 0.38 + 0.08),
    size: Math.random() * 1.8 + 0.4,
    opacity: Math.random() * 0.5 + 0.08,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }
}

function hexToRgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${a})`
}

interface Props { count?: number }

export function ParticleBackground({ count = 100 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced   = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const particles: Particle[] = Array.from(
      { length: count }, () => mkParticle(canvas.width, canvas.height)
    )

    if (reduced) {
      // Static render only
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = hexToRgba(p.color, p.opacity * 0.5)
        ctx.fill()
      }
      return
    }

    let raf: number
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.y < -10)               p.y = canvas.height + 10
        if (p.x < -10)               p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = hexToRgba(p.color, p.opacity)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const ro = new ResizeObserver(resize)
    ro.observe(document.body)

    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [count, reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed', inset: 0,
        zIndex: 'var(--z-bg)' as unknown as number,
        pointerEvents: 'none',
        mixBlendMode: 'screen',
      }}
    />
  )
}
