/**
 * GSAP animation logic for Slide 07 - MCP.
 * Sequence: title, hub, orbit tools, connection lines, left metaphor, demo, bottom.
 */
import { gsap } from '../utils/gsap'

export function animateSlide07(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s07-title]'),
      { filter: 'blur(22px)', opacity: 0, y: -18 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.35, ease: 'power3.out' },
      0,
    )

    tl.fromTo(
      q('[data-s07-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.85, ease: 'power2.inOut' },
      0.28,
    )

    tl.fromTo(
      q('[data-s07-subtitle]'),
      { opacity: 0, y: 10, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      0.45,
    )

    tl.fromTo(
      q('[data-s07-hub]'),
      { opacity: 0, scale: 0.58, filter: 'blur(22px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.25, ease: 'power3.out' },
      1.0,
    )

    tl.fromTo(
      q('[data-s07-hub-sweep]'),
      { x: '-130%' },
      { x: '130%', duration: 1.0, ease: 'power2.inOut' },
      1.52,
    )

    tl.fromTo(
      q('[data-s07-tool]'),
      { opacity: 0, scale: 0.78, filter: 'blur(12px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.68,
        stagger: 0.11,
        ease: 'power3.out',
      },
      1.92,
    )

    tl.fromTo(
      q('[data-s07-line]'),
      { opacity: 0, strokeDashoffset: 18 },
      {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 0.82,
        stagger: 0.08,
        ease: 'power2.out',
      },
      2.26,
    )

    tl.fromTo(
      q('[data-s07-left]'),
      { opacity: 0, x: -28, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.95, ease: 'power3.out' },
      2.72,
    )

    tl.fromTo(
      q('[data-s07-center-message]'),
      { opacity: 0, y: 18, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power3.out' },
      3.0,
    )

    tl.fromTo(
      q('[data-s07-demo]'),
      { opacity: 0, x: 34, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      3.35,
    )

    tl.fromTo(
      q('[data-s07-server]'),
      { opacity: 0, y: 12, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power2.out' },
      3.84,
    )

    tl.fromTo(
      q('[data-s07-check]'),
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.46, stagger: 0.13, ease: 'power2.out' },
      4.08,
    )

    tl.fromTo(
      q('[data-s07-source]'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out' },
      4.68,
    )

    tl.fromTo(
      q('[data-s07-bottom]'),
      { opacity: 0, y: 14, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' },
      5.0,
    )

    gsap.to(q('[data-s07-hub]'), {
      scale: 1.025,
      duration: 2.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 2.3,
    })

    gsap.to(q('[data-s07-tool]'), {
      y: -5,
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

    gsap.to(q('[data-s07-line]'), {
      opacity: 0.24,
      duration: 2.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: 0.08,
      delay: 3.2,
    })

    gsap.fromTo(
      q('[data-s07-hub-sweep]'),
      { x: '-130%' },
      {
        x: '130%',
        duration: 2.7,
        repeat: -1,
        repeatDelay: 2.7,
        ease: 'power2.inOut',
        delay: 5.0,
      },
    )
  }, container)
}
