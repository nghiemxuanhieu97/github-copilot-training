/**
 * GSAP animation logic for Slide 09 - Q&A.
 * Sequence: title, AI teammate orb, orbit nodes, prompt panel, quote.
 */
import { gsap } from '../utils/gsap'

export function animateSlide09(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s09-left]'),
      { opacity: 0, x: -34, filter: 'blur(18px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.15, ease: 'power3.out' },
      0,
    )

    tl.fromTo(
      q('[data-s09-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.75, ease: 'power2.inOut' },
      0.3,
    )

    tl.fromTo(
      q('[data-s09-orb]'),
      { opacity: 0, scale: 0.62, filter: 'blur(24px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.28, ease: 'power3.out' },
      0.62,
    )

    tl.fromTo(
      q('[data-s09-orb-sweep]'),
      { x: '-130%' },
      { x: '130%', duration: 1.05, ease: 'power2.inOut' },
      1.18,
    )

    tl.fromTo(
      q('[data-s09-orbit-line]'),
      { opacity: 0 },
      { opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power2.out' },
      1.55,
    )

    tl.fromTo(
      q('[data-s09-dot]'),
      { opacity: 0, scale: 0.2 },
      { opacity: 1, scale: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out' },
      1.78,
    )

    tl.fromTo(
      q('[data-s09-orbit-node]'),
      { opacity: 0, scale: 0.74, filter: 'blur(12px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
      },
      2.0,
    )

    tl.fromTo(
      q('[data-s09-right]'),
      { opacity: 0, x: 38, filter: 'blur(16px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      2.65,
    )

    tl.fromTo(
      q('[data-s09-question]'),
      { opacity: 0, x: 16 },
      { opacity: 1, x: 0, duration: 0.42, stagger: 0.1, ease: 'power2.out' },
      3.25,
    )

    tl.fromTo(
      q('[data-s09-quote]'),
      { opacity: 0, y: 20, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.35, ease: 'power2.out' },
      3.95,
    )

    gsap.to(q('[data-s09-orb]'), {
      scale: 1.025,
      duration: 3.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 2.4,
    })

    gsap.to(q('[data-s09-orbit-node]'), {
      y: -4,
      duration: 3.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: {
        each: 0.16,
        repeat: -1,
        yoyo: true,
      },
      delay: 3.0,
    })

    gsap.fromTo(
      q('[data-s09-orb-sweep]'),
      { x: '-130%' },
      {
        x: '130%',
        duration: 2.7,
        repeat: -1,
        repeatDelay: 2.8,
        ease: 'power2.inOut',
        delay: 4.8,
      },
    )
  }, container)
}
