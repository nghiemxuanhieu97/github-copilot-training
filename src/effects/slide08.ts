/**
 * GSAP animation logic for Slide 08 - Final Workflow.
 * Sequence: title, timeline build, panels, final quote.
 */
import { gsap } from '../utils/gsap'

export function animateSlide08(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s08-title]'),
      { filter: 'blur(22px)', opacity: 0, y: -18 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.35, ease: 'power3.out' },
      0,
    )

    tl.fromTo(
      q('[data-s08-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.85, ease: 'power2.inOut' },
      0.28,
    )

    tl.fromTo(
      q('[data-s08-subtitle]'),
      { opacity: 0, y: 10, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      0.45,
    )

    tl.fromTo(
      q('[data-s08-line]'),
      { opacity: 0, scaleX: 0 },
      { opacity: 1, scaleX: 1, duration: 1.25, ease: 'power2.inOut' },
      1.05,
    )

    tl.fromTo(
      q('[data-s08-node]'),
      { opacity: 0, y: 22, scale: 0.82, filter: 'blur(12px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.72,
        stagger: 0.18,
        ease: 'power3.out',
      },
      1.25,
    )

    tl.fromTo(
      q('[data-s08-final-node]'),
      { boxShadow: '0 0 0 rgba(247,183,46,0)' },
      {
        boxShadow:
          '0 0 110px rgba(247,183,46,0.58), inset 0 0 30px rgba(255,255,255,0.22)',
        duration: 0.9,
        ease: 'power2.out',
      },
      2.55,
    )

    tl.fromTo(
      q('[data-s08-showcase]'),
      { opacity: 0, y: 24, filter: 'blur(14px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.95, ease: 'power3.out' },
      2.85,
    )

    tl.fromTo(
      q('[data-s08-capabilities]'),
      { opacity: 0, x: -28, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.95, ease: 'power3.out' },
      3.2,
    )

    tl.fromTo(
      q('[data-s08-capability]'),
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.44, stagger: 0.1, ease: 'power2.out' },
      3.55,
    )

    tl.fromTo(
      q('[data-s08-example]'),
      { opacity: 0, x: 34, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      4.05,
    )

    tl.fromTo(
      q('[data-s08-example-step]'),
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.42, stagger: 0.09, ease: 'power2.out' },
      4.45,
    )

    tl.fromTo(
      q('[data-s08-flow-arrow]'),
      { opacity: 0, x: -16, scale: 0.86, filter: 'blur(8px)' },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.05,
        ease: 'power2.out',
      },
      4.74,
    )

    tl.fromTo(
      q('[data-s08-deliver]'),
      { opacity: 0, x: 30, filter: 'blur(12px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power3.out' },
      4.86,
    )

    tl.fromTo(
      q('[data-s08-result]'),
      { opacity: 0, x: 14 },
      { opacity: 1, x: 0, duration: 0.36, stagger: 0.08, ease: 'power2.out' },
      5.16,
    )

    tl.fromTo(
      q('[data-s08-bottom]'),
      { opacity: 0, y: 14, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.45, ease: 'power2.out' },
      5.85,
    )

    gsap.to(q('[data-s08-final-node]'), {
      scale: 1.045,
      duration: 3.0,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 3.2,
    })

    gsap.to(q('[data-s08-node]'), {
      y: -3,
      duration: 3.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: {
        each: 0.16,
        repeat: -1,
        yoyo: true,
      },
      delay: 3.6,
    })
  }, container)
}
