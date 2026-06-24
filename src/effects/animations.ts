/**
 * Shared cinematic animation presets.
 * Slide components import from here — never write gsap.* inline in slides.
 * All durations follow animation.md: 1.2–2 seconds, cinematic, no bounce.
 */
import { gsap } from '../utils/gsap'

type Vars = gsap.TweenVars

/** Fade + rise from blur. Primary reveal for titles and text. */
export function blurReveal(el: Element | null, vars: Vars = {}): gsap.core.Tween {
  return gsap.fromTo(
    el,
    { filter: 'blur(14px)', opacity: 0, y: 22 },
    { filter: 'blur(0px)',  opacity: 1, y: 0, duration: 1.6, ease: 'power3.out', ...vars },
  )
}

/** Full-element gold light sweep — use on title containers. */
export function goldSweep(el: Element | null, vars: Vars = {}): gsap.core.Tween {
  return gsap.fromTo(
    el,
    { x: '-115%' },
    { x:  '115%', duration: 2.2, ease: 'power2.inOut', ...vars },
  )
}

/** Cinematic slow zoom on a scene container. */
export function slowZoom(el: Element | null, vars: Vars = {}): gsap.core.Tween {
  return gsap.to(el, {
    scale: 1.08,
    duration: 14,
    ease: 'none',
    transformOrigin: 'center center',
    ...vars,
  })
}

/**
 * Manual split-reveal: pass an array of Elements (characters / words).
 * GSAP SplitText is a Club plugin; this covers the open-source case.
 */
export function splitReveal(els: Element[], vars: Vars = {}): gsap.core.Tween {
  return gsap.from(els, {
    opacity: 0,
    y: 36,
    filter: 'blur(6px)',
    duration: 0.9,
    stagger: 0.045,
    ease: 'power3.out',
    ...vars,
  })
}

/** Staggered fade-in for a list of cards / nodes. */
export function staggerReveal(els: Element[], vars: Vars = {}): gsap.core.Tween {
  return gsap.from(els, {
    opacity: 0,
    y: 30,
    scale: 0.92,
    duration: 0.8,
    stagger: 0.18,
    ease: 'power2.out',
    ...vars,
  })
}
