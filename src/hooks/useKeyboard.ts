import { useEffect } from 'react'

interface Handlers {
  onNext:   () => void
  onPrev:   () => void
  onFirst?: () => void
  onLast?:  () => void
}

const FORWARD  = new Set(['ArrowRight', 'ArrowDown', ' ', 'PageDown'])
const BACKWARD = new Set(['ArrowLeft',  'ArrowUp',               'PageUp'])

export function useKeyboard(handlers: Handlers) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Don't steal focus from editable elements
      const t = e.target as HTMLElement
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable) return

      if (FORWARD.has(e.key))       { e.preventDefault(); handlers.onNext() }
      else if (BACKWARD.has(e.key)) { e.preventDefault(); handlers.onPrev() }
      else if (e.key === 'Home')    { e.preventDefault(); handlers.onFirst?.() }
      else if (e.key === 'End')     { e.preventDefault(); handlers.onLast?.() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handlers])
}
