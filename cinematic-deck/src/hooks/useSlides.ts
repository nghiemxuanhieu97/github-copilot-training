import { useCallback, useEffect, useRef, useState } from 'react'
import type { TransitionDirection } from '../utils/types'

interface SlidesAPI {
  currentIndex: number
  direction: TransitionDirection
  canGoNext: boolean
  canGoPrev: boolean
  goNext: () => void
  goPrev: () => void
  goTo:   (index: number) => void
  total:  number
}

export function useSlides(total: number): SlidesAPI {
  const [currentIndex, setCurrentIndex] = useState(() => {
    const hash   = window.location.hash.match(/^#slide-(\d+)$/)
    const parsed = hash ? parseInt(hash[1], 10) - 1 : 0   // hash is 1-based, index is 0-based
    return Math.min(Math.max(parsed, 0), total - 1)
  })

  const directionRef   = useRef<TransitionDirection>('forward')
  const [, forceRender] = useState(0)

  // Keep URL hash in sync
  useEffect(() => {
    window.location.hash = `#slide-${currentIndex + 1}`  // 1-based in URL
  }, [currentIndex])

  // Browser back/forward support
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.match(/^#slide-(\d+)$/)
      if (!hash) return
      const next = Math.min(Math.max(parseInt(hash[1], 10) - 1, 0), total - 1)  // 1-based → 0-based
      directionRef.current = next > currentIndex ? 'forward' : 'backward'
      setCurrentIndex(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [currentIndex, total])

  const goTo = useCallback((index: number) => {
    setCurrentIndex(prev => {
      const clamped = Math.min(Math.max(index, 0), total - 1)
      if (prev === clamped) return prev
      directionRef.current = clamped > prev ? 'forward' : 'backward'
      forceRender(n => n + 1)
      return clamped
    })
  }, [total])

  const goNext = useCallback(() => {
    setCurrentIndex(prev => {
      if (prev >= total - 1) return prev
      directionRef.current = 'forward'
      forceRender(n => n + 1)
      return prev + 1
    })
  }, [total])

  const goPrev = useCallback(() => {
    setCurrentIndex(prev => {
      if (prev <= 0) return prev
      directionRef.current = 'backward'
      forceRender(n => n + 1)
      return prev - 1
    })
  }, [])

  return {
    currentIndex,
    direction: directionRef.current,
    canGoNext: currentIndex < total - 1,
    canGoPrev: currentIndex > 0,
    goNext,
    goPrev,
    goTo,
    total,
  }
}
