/**
 * GSAP animation logic for Slide 02 - Why Prompt Alone Is Not Enough.
 * Components only expose data-s02-* targets; all animation stays here.
 */
import { gsap } from '../utils/gsap'

export function animateSlide02(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s02-title-line]'),
      { filter: 'blur(18px)', opacity: 0, y: 18 },
      {
        filter: 'blur(0px)',
        opacity: 1,
        y: 0,
        duration: 1.45,
        stagger: 0.18,
        ease: 'power3.out',
      },
      0,
    )

    tl.fromTo(
      q('[data-s02-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 2.0, ease: 'power2.inOut' },
      0.2,
    )

    tl.fromTo(
      q('[data-s02-left-label]'),
      { opacity: 0, y: 12, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
      0.75,
    )

    tl.fromTo(
      q('[data-s02-left-card]'),
      { opacity: 0, x: -34, y: 16, filter: 'blur(12px)' },
      {
        opacity: 1,
        x: 0,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.85,
        stagger: 0.28,
        ease: 'power3.out',
      },
      1.05,
    )

    tl.fromTo(
      q('[data-s02-copy-note]'),
      { opacity: 0, y: 8, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
      1.95,
    )

    tl.fromTo(
      q('[data-s02-center]'),
      { opacity: 0, scale: 0.92, filter: 'blur(14px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.05, ease: 'power3.out' },
      2.1,
    )

    tl.fromTo(
      q('[data-s02-floor]'),
      { opacity: 0, scaleX: 0.58 },
      { opacity: 1, scaleX: 1, duration: 1.1, ease: 'power2.out' },
      2.35,
    )

    tl.fromTo(
      q('[data-s02-neq-sweep]'),
      { x: '-130%' },
      { x: '130%', duration: 1.9, ease: 'power2.inOut' },
      2.55,
    )

    tl.fromTo(
      [...q('[data-s02-right-label]'), ...q('[data-s02-file-card]')],
      { opacity: 0, x: 34, y: 16, filter: 'blur(12px)' },
      {
        opacity: 1,
        x: 0,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.05,
        stagger: 0.15,
        ease: 'power3.out',
      },
      3.1,
    )

    tl.fromTo(
      q('[data-s02-reuse-note]'),
      { opacity: 0, y: 8, filter: 'blur(6px)' },
      { opacity: 0.82, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
      3.72,
    )

    tl.fromTo(
      q('[data-s02-check]'),
      { opacity: 0, x: 14 },
      { opacity: 1, x: 0, duration: 0.45, stagger: 0.12, ease: 'power2.out' },
      3.8,
    )

    tl.fromTo(
      q('[data-s02-cliffhanger]'),
      { opacity: 0, y: 12, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' },
      4.75,
    )

    tl.fromTo(
      q('[data-s02-reusable-sweep]'),
      { x: '-130%' },
      { x: '130%', duration: 1.35, ease: 'power2.inOut' },
      6.75,
    )

    gsap.to(q('[data-s02-neq]'), {
      scale: 1.045,
      duration: 2.7,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      transformOrigin: 'center center',
      delay: 3.1,
    })

    gsap.to(q('[data-s02-orb]'), {
      opacity: 0.56,
      scale: 1.08,
      duration: 3.4,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 3.1,
    })

    gsap.fromTo(
      q('[data-s02-neq-sweep]'),
      { x: '-130%' },
      {
        x: '130%',
        duration: 3.8,
        repeat: -1,
        repeatDelay: 1.4,
        ease: 'power2.inOut',
        delay: 4.5,
      },
    )
  }, container)
}
