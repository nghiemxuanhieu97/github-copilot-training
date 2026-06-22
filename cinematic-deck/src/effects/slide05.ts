/**
 * GSAP animation logic for Slide 05 - Agent.
 * Components expose data-s05-* targets only. No gsap calls live in the slide.
 */
import { gsap } from '../utils/gsap'

export function animateSlide05(container: HTMLElement | null) {
  if (!container) return gsap.context(() => {})

  return gsap.context(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) return

    const q = gsap.utils.selector(container)
    const tl = gsap.timeline()

    tl.fromTo(
      q('[data-s05-title]'),
      { filter: 'blur(22px)', opacity: 0, y: -18 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.45, ease: 'power3.out' },
      0,
    )

    tl.fromTo(
      q('[data-s05-title-sweep]'),
      { x: '-120%' },
      { x: '120%', duration: 1.9, ease: 'power2.inOut' },
      0.32,
    )

    tl.fromTo(
      q('[data-s05-subtitle]'),
      { opacity: 0, y: 10, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.05, ease: 'power3.out' },
      0.45,
    )

    tl.fromTo(
      q('[data-s05-agent]'),
      { opacity: 0, scale: 0.72, filter: 'blur(22px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.8, ease: 'power3.out' },
      1.05,
    )

    tl.fromTo(
      q('[data-s05-compare]'),
      { opacity: 0, x: -24, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.15, ease: 'power3.out' },
      1.65,
    )

    tl.fromTo(
      q('[data-s05-energy-line]'),
      { opacity: 0, strokeDashoffset: 2.4 },
      {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 1.15,
        stagger: 0.16,
        ease: 'power2.out',
      },
      2.15,
    )

    tl.fromTo(
      q('[data-s05-tool]'),
      { opacity: 0, scale: 0.82, y: 16, filter: 'blur(12px)' },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.82,
        stagger: 0.2,
        ease: 'power3.out',
      },
      2.35,
    )

    tl.fromTo(
      q('[data-s05-vscode-panel]'),
      { opacity: 0, x: 28, filter: 'blur(14px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      3.35,
    )

    tl.fromTo(
      q('[data-s05-agent-setting]'),
      { opacity: 0, y: 12, filter: 'blur(8px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.55,
        stagger: 0.13,
        ease: 'power2.out',
      },
      3.85,
    )

    tl.fromTo(
      q('[data-s05-activity]'),
      { opacity: 0, y: 22, filter: 'blur(12px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.78,
        stagger: 0.16,
        ease: 'power3.out',
      },
      4.85,
    )

    tl.fromTo(
      q('[data-s05-bottom]'),
      { opacity: 0, y: 14, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.25, ease: 'power2.out' },
      5.85,
    )

    gsap.to(q('[data-s05-rings]'), {
      rotate: 360,
      duration: 34,
      repeat: -1,
      ease: 'none',
      transformOrigin: 'center center',
      delay: 1.7,
    })

    gsap.to(q('[data-s05-rings-reverse]'), {
      rotate: -360,
      duration: 42,
      repeat: -1,
      ease: 'none',
      transformOrigin: 'center center',
      delay: 1.7,
    })

    gsap.to(q('[data-s05-agent]'), {
      y: -8,
      duration: 4.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 2.5,
    })

    gsap.to(q('[data-s05-tool]'), {
      y: -7,
      duration: 3.6,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: {
        each: 0.26,
        repeat: -1,
        yoyo: true,
      },
      delay: 3.7,
    })

    gsap.to(q('[data-s05-energy-line]'), {
      opacity: 0.62,
      duration: 2.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: 0.12,
      delay: 4.0,
    })
  }, container)
}
