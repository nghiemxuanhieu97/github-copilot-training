/**
 * Fullscreen wrapper for real slides (Phase 2+).
 * Provides consistent inset, z-stacking, and optional reflective floor slot.
 */
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Content to mirror in the floor reflection (Phase 2) */
  floorMirror?: ReactNode
  noFloor?: boolean
}

export function SlideLayout({ children, noFloor = true }: Props) {
  return (
    <div
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--deck-bg)' }}
    >
      <div
        className="relative flex w-full flex-1 flex-col items-center justify-center px-8"
        style={{ zIndex: 'var(--z-slide)' as unknown as number }}
      >
        {children}
      </div>

      {/* Floor slot — activated in Phase 2 */}
      {!noFloor && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%]"
          style={{ borderTop: '1px solid rgba(255,215,0,0.10)' }}
        />
      )}
    </div>
  )
}
