import type { CSSProperties } from 'react'

interface Props {
  text: string
  /** CSS font-size value, e.g. "clamp(2rem, 5.9vw, 5.75rem)" */
  size?: string
  /**
   * When false the mirror reflection is omitted — useful when the caller
   * wants to position the reflection independently.
   */
  reflection?: boolean
  className?: string
}

/**
 * Brand chrome gradient — 180° (horizontal bands) creates the metallic
 * specular effect across all letter strokes simultaneously.
 * Stops: dark amber → primary gold → warm specular peak → primary gold → dark amber
 */
export const GOLD_STOPS =
  '#4a2b00 0%, #b96f00 14%, #f0a52f 30%, #ffd05a 48%, #f7b72e 64%, #a86100 84%, #351d00 100%'

export const GOLD_GRADIENT = `linear-gradient(180deg, ${GOLD_STOPS})`

export function MirrorChromeTitle({
  text,
  size = '5vw',
  reflection = true,
  className = '',
}: Props) {
  const base: CSSProperties = {
    fontFamily:           'var(--font-display)',
    fontSize:             size,
    fontWeight:           800,
    letterSpacing:        '0.1em',
    textTransform:        'uppercase',
    lineHeight:           1.1,
    whiteSpace:           'nowrap',
    background:           GOLD_GRADIENT,
    WebkitBackgroundClip: 'text',
    backgroundClip:       'text',
    WebkitTextFillColor:  'transparent',
    color:                'transparent',
    display:              'block',
    userSelect:           'none',
  }

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Primary chrome-gold text */}
      <span style={base}>{text}</span>

      {/* Mirror reflection */}
      {reflection && (
        <span
          aria-hidden="true"
          style={{
            ...base,
            transform:          'scaleY(-1)',
            opacity:            0.50,
            filter:             'blur(0.6px)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 60%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 60%)',
            marginTop:          '2px',
          }}
        >
          {text}
        </span>
      )}

      <span className="sr-only">{text}</span>
    </div>
  )
}
