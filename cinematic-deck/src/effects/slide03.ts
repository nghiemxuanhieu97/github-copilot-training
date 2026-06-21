/**
 * GSAP animation logic for Slide 03 — Prompt Files.
 * Components expose data-s03-* targets only. No gsap.* calls in the slide.
 *
 * Timeline:
 *  0.00 — title blur-reveal + sweep
 *  0.80 — hero file slides down
 *  1.10 — right panel fades in
 *  1.85 — YAML header reveals
 *  2.60 — prompt content, line by line
 *  3.55 — /create-readme command pops in
 *  4.15 — command light sweep
 *  4.35 — checklist stagger
 *  5.20 — bottom message
 *  5.60 — command sweep loops forever
 */
import { gsap } from '../utils/gsap'

export function animateSlide03(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q  = gsap.utils.selector(container)
    const tl = gsap.timeline()

    // 1 — title blur-reveal
    tl.fromTo(
      q('[data-s03-title]'),
      { filter: 'blur(22px)', opacity: 0, y: -18 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' },
      0,
    )
    tl.fromTo(
      q('[data-s03-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.8, ease: 'power2.inOut' },
      0.4,
    )
    tl.fromTo(
      q('[data-s03-subtitle]'),
      { opacity: 0, y: 10, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out' },
      0.35,
    )

    // 2 — hero file slides down slowly
    tl.fromTo(
      q('[data-s03-hero]'),
      { y: -40, opacity: 0, filter: 'blur(18px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'power3.out' },
      0.8,
    )

    // right panel fades in from side
    tl.fromTo(
      q('[data-s03-panel]'),
      { opacity: 0, x: 28, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.3, ease: 'power3.out' },
      1.1,
    )

    // 3 — YAML header
    tl.fromTo(
      q('[data-s03-yaml]'),
      { opacity: 0, y: 12, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
      1.85,
    )

    // 4 — prompt content, line by line
    tl.fromTo(
      q('[data-s03-content-line]'),
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.44, stagger: 0.09, ease: 'power2.out' },
      2.6,
    )

    // 5 — /create-readme command
    tl.fromTo(
      q('[data-s03-cmd]'),
      { opacity: 0, y: 10, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'back.out(1.4)' },
      3.55,
    )
    tl.fromTo(
      q('[data-s03-cmd-sweep]'),
      { x: '-130%' },
      { x: '130%', duration: 1.3, ease: 'power2.inOut' },
      4.15,
    )

    // 6 — checklist items stagger
    tl.fromTo(
      q('[data-s03-check]'),
      { opacity: 0, x: 16 },
      { opacity: 1, x: 0, duration: 0.55, stagger: 0.18, ease: 'power2.out' },
      4.35,
    )

    // 7 — bottom message
    tl.fromTo(
      q('[data-s03-bottom]'),
      { opacity: 0, y: 14, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power2.out' },
      5.2,
    )

    // command sweep loops indefinitely after initial sequence
    gsap.fromTo(
      q('[data-s03-cmd-sweep]'),
      { x: '-130%' },
      {
        x: '130%',
        duration: 3.0,
        repeat: -1,
        repeatDelay: 2.2,
        ease: 'power2.inOut',
        delay: 5.6,
      },
    )
  }, container)
}
