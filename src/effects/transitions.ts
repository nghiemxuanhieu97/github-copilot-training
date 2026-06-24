/**
 * Slide transition logic lives here — NOT inside slide or container components.
 * Architecture rule: all GSAP animation helpers belong in effects/.
 */
import { gsap } from '../utils/gsap'
import type { TransitionDirection } from '../utils/types'

export const SLIDE_DURATION = 0.75
export const SLIDE_EASE     = 'power3.inOut'

/**
 * Animate outgoing slide out and incoming slide in.
 * Returns the timeline so the caller can kill it on cleanup.
 */
export function executeSlideTransition(
  outEl: HTMLElement,
  inEl: HTMLElement,
  direction: TransitionDirection,
  onComplete: () => void,
): gsap.core.Timeline {
  const xOut = direction === 'forward' ? '-100%' : '100%'
  const xIn  = direction === 'forward' ?  '100%' : '-100%'

  gsap.set(inEl,  { x: xIn,  visibility: 'visible', zIndex: 20 })
  gsap.set(outEl, {                                  zIndex: 10 })

  return gsap.timeline({ onComplete })
    .to(outEl, { x: xOut,  duration: SLIDE_DURATION, ease: SLIDE_EASE }, 0)
    .to(inEl,  { x: '0%',  duration: SLIDE_DURATION, ease: SLIDE_EASE }, 0)
}

/** Instantly snap a slide element to its resting hidden state. */
export function hideSlide(el: HTMLElement, direction: TransitionDirection): void {
  gsap.set(el, {
    visibility: 'hidden',
    zIndex: 0,
    x: direction === 'forward' ? '-100%' : '100%',
  })
}
