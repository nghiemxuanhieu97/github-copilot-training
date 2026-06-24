/**
 * Deck orchestrator — renders all slides, drives transitions, wires navigation.
 * GSAP transition logic is delegated to effects/transitions.ts (architecture rule).
 */
import React, { useEffect, useRef } from 'react'
import { gsap } from '../utils/gsap'
import { executeSlideTransition, hideSlide } from '../effects/transitions'
import { useSlides } from '../hooks/useSlides'
import { useKeyboard } from '../hooks/useKeyboard'
import type { SlideConfig } from '../utils/types'
import { ProgressIndicator } from './ProgressIndicator'

interface Props { slides: SlideConfig[] }

export function SlideContainer({ slides }: Props) {
  const { currentIndex, direction, goNext, goPrev, goTo, total } = useSlides(slides.length)

  useKeyboard({
    onNext:  goNext,
    onPrev:  goPrev,
    onFirst: () => goTo(0),
    onLast:  () => goTo(total - 1),
  })

  const slideRefs    = useRef<(HTMLDivElement | null)[]>([])
  const prevIndexRef = useRef(currentIndex)
  const tlRef        = useRef<gsap.core.Timeline | null>(null)

  // Set initial visibility — show whichever slide the URL hash resolved to
  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (!el) return
      gsap.set(el, {
        x:          i === currentIndex ? '0%'     : '100%',
        visibility: i === currentIndex ? 'visible': 'hidden',
        zIndex:     i === currentIndex ? 10       : 0,
      })
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Drive slide transition on index change
  useEffect(() => {
    const prev = prevIndexRef.current
    if (prev === currentIndex) return

    const prevEl = slideRefs.current[prev]
    const currEl = slideRefs.current[currentIndex]
    if (!prevEl || !currEl) return

    tlRef.current?.kill()

    tlRef.current = executeSlideTransition(prevEl, currEl, direction, () => {
      hideSlide(prevEl, direction)
      gsap.set(currEl, { zIndex: 10 })
    })

    prevIndexRef.current = currentIndex
  }, [currentIndex, direction])

  return (
    <div
      className="relative h-screen w-full overflow-hidden"
      style={{ background: 'var(--deck-bg)' }}
    >
      {slides.map((slide, i) => {
        const SlideComponent = slide.component as React.ComponentType<{ isActive?: boolean }>
        return (
          <div
            key={slide.id}
            ref={el => { slideRefs.current[i] = el }}
            className="absolute inset-0"
            role="region"
            aria-label={`${slide.number} — ${slide.title}`}
            aria-hidden={i !== currentIndex}
          >
            <SlideComponent isActive={i === currentIndex} />
          </div>
        )
      })}

      <ProgressIndicator current={currentIndex} total={total} onDotClick={goTo} />
    </div>
  )
}
