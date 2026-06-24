/**
 * Slide progress — top line + dot navigation + slide counter.
 * GSAP dot/line animation lives here; it is a UI component, not a slide.
 */
import { useEffect, useRef } from 'react'
import { gsap } from '../utils/gsap'

interface Props {
  current: number
  total: number
  onDotClick?: (i: number) => void
}

export function ProgressIndicator({ current, total, onDotClick }: Props) {
  const lineRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Animate progress line
  useEffect(() => {
    gsap.to(lineRef.current, {
      scaleX: (current + 1) / total,
      duration: 0.65,
      ease: 'power3.out',
    })
  }, [current, total])

  // Animate dots
  useEffect(() => {
    dotRefs.current.forEach((dot, i) => {
      if (!dot) return
      gsap.to(dot, {
        scale: i === current ? 1.9 : 1,
        backgroundColor:
          i === current  ? '#F7B72E' :
          i < current    ? 'rgba(247,183,46,0.30)' :
          'rgba(255,255,255,0.15)',
        duration: 0.3,
        ease: 'back.out(2)',
      })
    })
  }, [current])

  return (
    <>
      {/* Top progress line */}
      <div
        ref={lineRef}
        aria-hidden="true"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          height: 1,
          background: 'var(--gold-500)',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
          zIndex: 'var(--z-nav)' as unknown as number,
        }}
      />

      {/* Counter — top-left */}
      <div
        aria-label={`Slide ${current + 1} of ${total}`}
        style={{
          position:      'fixed', top: '1.5rem', left: '2rem',
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.7rem',
          fontWeight:    700,
          letterSpacing: '0.25em',
          color:         'var(--gold-500)',
          zIndex:        'var(--z-nav)' as unknown as number,
        }}
      >
        {String(current + 1).padStart(2, '0')}{' '}
        <span style={{ color: 'rgba(247,183,46,0.45)' }}>/</span>{' '}
        {String(total).padStart(2, '0')}
      </div>

      {/* Dot navigation — bottom-center */}
      <nav
        aria-label="Slide navigation"
        style={{
          position: 'fixed', bottom: '2rem',
          left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: '0.75rem', alignItems: 'center',
          zIndex: 'var(--z-nav)' as unknown as number,
        }}
      >
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            ref={el => { dotRefs.current[i] = el }}
            onClick={() => onDotClick?.(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? 'step' : undefined}
            style={{
              width: 6, height: 6,
              borderRadius: '50%',
              border: 'none', padding: 0,
              cursor: 'pointer',
              backgroundColor: 'rgba(255,255,255,0.15)',
              transition: 'background-color var(--dur-mid)',
            }}
          />
        ))}
      </nav>

      {/* Keyboard hint — bottom-right */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', bottom: '2rem', right: '2rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          fontWeight: 700,
          letterSpacing: '0.25em',
          color: 'var(--gold-500)',
          zIndex: 'var(--z-nav)' as unknown as number,
        }}
      >
        ← → NAVIGATE
      </div>

      {/* Live region for screen readers */}
      <div className="sr-only" role="status" aria-live="polite">
        Slide {current + 1} of {total}
      </div>
    </>
  )
}
