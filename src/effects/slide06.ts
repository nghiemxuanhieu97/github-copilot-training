/**
 * GSAP animation logic for Slide 06 - Analyst.
 * Sequence: title, core, file nodes, source, tool, dotted lines, particles, panel.
 */
import { gsap } from '../utils/gsap'

export function animateSlide06(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s06-title]'),
      { filter: 'blur(22px)', opacity: 0, y: -18 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.35, ease: 'power3.out' },
      0,
    )

    tl.fromTo(
      q('[data-s06-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.85, ease: 'power2.inOut' },
      0.28,
    )

    tl.fromTo(
      q('[data-s06-subtitle]'),
      { opacity: 0, y: 10, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      0.45,
    )

    tl.fromTo(
      q('[data-s06-center]'),
      { opacity: 0, scale: 0.62, filter: 'blur(20px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.25, ease: 'power3.out' },
      1.0,
    )

    tl.fromTo(
      q('[data-s06-center-sweep]'),
      { x: '-130%' },
      { x: '130%', duration: 1.0, ease: 'power2.inOut' },
      1.55,
    )

    tl.fromTo(
      q('[data-s06-node]'),
      { opacity: 0, scale: 0.72, filter: 'blur(12px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.68,
        stagger: 0.12,
        ease: 'power3.out',
      },
      1.95,
    )

    tl.fromTo(
      q('[data-s06-source]'),
      { opacity: 0, x: -38, rotate: -10, filter: 'blur(14px)' },
      { opacity: 1, x: 0, rotate: -6, filter: 'blur(0px)', duration: 0.95, ease: 'power3.out' },
      2.55,
    )

    tl.fromTo(
      q('[data-s06-tool]'),
      { opacity: 0, y: 22, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power3.out' },
      2.95,
    )

    tl.fromTo(
      q('[data-s06-tool-line]'),
      { opacity: 0, strokeDashoffset: 8 },
      {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      3.35,
    )

    tl.fromTo(
      q('[data-s06-particle]'),
      { opacity: 0, scale: 0.25, x: -14, y: -8 },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.55,
        stagger: 0.025,
        ease: 'power2.out',
      },
      3.75,
    )

    tl.fromTo(
      q('[data-s06-task-panel]'),
      { opacity: 0, x: 32, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      4.15,
    )

    tl.fromTo(
      q('[data-s06-agent-file]'),
      { opacity: 0, y: 12, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power2.out' },
      4.62,
    )

    tl.fromTo(
      q('[data-s06-check]'),
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.46, stagger: 0.12, ease: 'power2.out' },
      4.86,
    )

    tl.fromTo(
      q('[data-s06-bottom]'),
      { opacity: 0, y: 14, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' },
      5.68,
    )

    gsap.to(q('[data-s06-center]'), {
      scale: 1.025,
      duration: 2.6,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 2.4,
    })

    gsap.to(q('[data-s06-node]'), {
      y: -4,
      duration: 3.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: {
        each: 0.18,
        repeat: -1,
        yoyo: true,
      },
      delay: 3.0,
    })

    gsap.to(q('[data-s06-particle]'), {
      x: 34,
      y: 14,
      opacity: 0.30,
      duration: 1.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: 0.03,
      delay: 4.0,
    })

    gsap.fromTo(
      q('[data-s06-center-sweep]'),
      { x: '-130%' },
      {
        x: '130%',
        duration: 2.6,
        repeat: -1,
        repeatDelay: 2.5,
        ease: 'power2.inOut',
        delay: 5.0,
      },
    )
  }, container)
}
