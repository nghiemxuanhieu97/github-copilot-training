/**
 * GSAP animation logic for Slide 04 - Instruction Files.
 * Components expose data-s04-* targets only. No gsap calls live in the slide.
 */
import { gsap } from '../utils/gsap'

export function animateSlide04(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s04-title]'),
      { filter: 'blur(22px)', opacity: 0, y: -18 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.45, ease: 'power3.out' },
      0,
    )

    tl.fromTo(
      q('[data-s04-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.9, ease: 'power2.inOut' },
      0.3,
    )

    tl.fromTo(
      q('[data-s04-subtitle]'),
      { opacity: 0, y: 10, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.05, ease: 'power3.out' },
      0.48,
    )

    tl.fromTo(
      q('[data-s04-task]'),
      { opacity: 0, y: -18, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' },
      1.05,
    )

    tl.fromTo(
      q('[data-s04-repo-card]'),
      { opacity: 0, x: -32, filter: 'blur(16px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.15, ease: 'power3.out' },
      1.45,
    )

    tl.fromTo(
      q('[data-s04-path-card]'),
      { opacity: 0, x: 32, y: 16, filter: 'blur(16px)' },
      {
        opacity: 1,
        x: 0,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.0,
        stagger: 0.24,
        ease: 'power3.out',
      },
      2.05,
    )

    tl.fromTo(
      q('[data-s04-rule]'),
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.36, stagger: 0.035, ease: 'power2.out' },
      2.5,
    )

    tl.fromTo(
      q('[data-s04-agent-card]'),
      { opacity: 0, x: 28, y: 12, filter: 'blur(14px)' },
      { opacity: 1, x: 0, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' },
      2.48,
    )

    tl.fromTo(
      q('[data-s04-center]'),
      { opacity: 0, scale: 0.94, filter: 'blur(14px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.15, ease: 'power3.out' },
      3.15,
    )

    tl.fromTo(
      q('[data-s04-arrow]'),
      { scaleY: 0, opacity: 0 },
      { scaleY: 1, opacity: 1, duration: 0.8, ease: 'power2.out', transformOrigin: 'top center' },
      3.72,
    )

    tl.fromTo(
      q('[data-s04-bottom]'),
      { opacity: 0, y: 14, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.35, ease: 'power2.out' },
      4.65,
    )
  }, container)
}
