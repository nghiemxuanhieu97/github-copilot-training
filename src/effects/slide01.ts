/**
 * All GSAP animation logic for Slide 01 — Prompt Engineering Recap.
 * Called once from Slide01PromptRecap via useEffect; never inline in the component.
 *
 * Timeline sequence:
 *   0.0  — Title + sweep reveal
 *   0.6  — Subtitle fades in
 *   1.0  — AI Core scales in from zero
 *   2.2  — 8 technique cards appear clockwise, staggered
 *   3.8  — Main message blur-reveals
 *   4.8  — Ending curiosity hook fades in
 *
 * Continuous:
 *   Slow cinematic zoom on the whole slide (scale 1 → 1.05 over 16 s)
 */
import { gsap } from '../utils/gsap'

export function animateSlide01(container: HTMLElement | null) {
  return gsap.context(() => {
    if (!container) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)

    /* ── Slow cinematic zoom — entire slide ── */
    gsap.to(container, {
      scale: 1.05,
      duration: 16,
      ease: 'none',
      transformOrigin: 'center center',
    })

    /* ── Primary timeline ── */
    const tl = gsap.timeline()

    // 1. Title blur-reveal
    tl.fromTo(
      q('[data-s01-title]'),
      { filter: 'blur(18px)', opacity: 0, y: 18 },
      { filter: 'blur(0px)',  opacity: 1, y: 0, duration: 1.6, ease: 'power3.out' },
      0,
    )

    // 2. Light sweep across the title (sweep div slides left → right inside overflow:hidden wrapper)
    tl.fromTo(
      q('[data-s01-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 2.0, ease: 'power2.inOut' },
      0.25,
    )

    // 3. Subtitle
    tl.fromTo(
      q('[data-s01-subtitle]'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' },
      0.6,
    )

    // 4. AI Core entrance — scale from tiny + fade
    tl.fromTo(
      q('[data-s01-core]'),
      { scale: 0.08, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' },
      1.0,
    )

    // 5. Technique cards — one by one, clockwise from top
    //    Cards are ordered top → top-right → right → … in DOM, matching stagger order.
    tl.fromTo(
      q('[data-s01-card]'),
      { opacity: 0, scale: 0.25, filter: 'blur(8px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.55,
        stagger: 0.13,
        ease: 'back.out(1.2)',
      },
      2.2,
    )

    // 6. Main message text
    tl.fromTo(
      q('[data-s01-message]'),
      { filter: 'blur(10px)', opacity: 0, y: 12 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
      3.8,
    )

    // 7. Ending curiosity hook
    tl.fromTo(
      q('[data-s01-ending]'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' },
      4.8,
    )
  })
}
