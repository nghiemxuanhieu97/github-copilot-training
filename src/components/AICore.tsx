/**
 * Gold sphere hero element for Slide 01.
 * Brand palette: #F7B72E (primary) / #D78D0E (accent).
 * Ring pulse uses CSS keyframe `aicore-ring-pulse` (theme.css).
 */

interface Props {
  size?: number
  className?: string
}

export function AICore({ size = 128, className = '' }: Props) {
  const s = size

  const ringBase = {
    position:     'absolute' as const,
    borderRadius: '50%',
    background:   'transparent',
  }

  return (
    <div
      className={className}
      style={{ position: 'relative', width: s, height: s, flexShrink: 0 }}
    >
      {/* Ambient glow halo */}
      <div
        aria-hidden="true"
        style={{
          position:     'absolute',
          width:        s * 3.0,
          height:       s * 3.0,
          top:          '50%',
          left:         '50%',
          marginTop:    -(s * 3.0) / 2,
          marginLeft:   -(s * 3.0) / 2,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(247,183,46,0.20) 0%, rgba(247,183,46,0.08) 38%, transparent 68%)',
          filter:       'blur(28px)',
          pointerEvents: 'none',
        }}
      />

      {/* Orbit ring 3 — outermost */}
      <div
        aria-hidden="true"
        data-s01-ring
        style={{
          ...ringBase,
          width:       s * 1.92,
          height:      s * 1.92,
          top:         '50%',
          left:        '50%',
          marginTop:   -(s * 1.92) / 2,
          marginLeft:  -(s * 1.92) / 2,
          border:      '1px solid rgba(247,183,46,0.22)',
          boxShadow:   '0 0 8px rgba(247,183,46,0.10), inset 0 0 6px rgba(247,183,46,0.06)',
          animation:   'aicore-ring-pulse 3.6s ease-in-out infinite 1.1s',
        }}
      />

      {/* Orbit ring 2 */}
      <div
        aria-hidden="true"
        data-s01-ring
        style={{
          ...ringBase,
          width:       s * 1.58,
          height:      s * 1.58,
          top:         '50%',
          left:        '50%',
          marginTop:   -(s * 1.58) / 2,
          marginLeft:  -(s * 1.58) / 2,
          border:      '1px solid rgba(247,183,46,0.32)',
          boxShadow:   '0 0 10px rgba(247,183,46,0.14), inset 0 0 8px rgba(247,183,46,0.07)',
          animation:   'aicore-ring-pulse 2.9s ease-in-out infinite 0.5s',
        }}
      />

      {/* Orbit ring 1 — innermost */}
      <div
        aria-hidden="true"
        data-s01-ring
        style={{
          ...ringBase,
          width:       s * 1.28,
          height:      s * 1.28,
          top:         '50%',
          left:        '50%',
          marginTop:   -(s * 1.28) / 2,
          marginLeft:  -(s * 1.28) / 2,
          border:      '1px solid rgba(247,183,46,0.45)',
          boxShadow:   '0 0 14px rgba(247,183,46,0.20), inset 0 0 10px rgba(247,183,46,0.10)',
          animation:   'aicore-ring-pulse 2.2s ease-in-out infinite 0s',
        }}
      />

      {/* Gold sphere */}
      <div
        data-s01-sphere
        style={{
          position:     'absolute',
          inset:        0,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 32% 22%, #FFFFFF 0%, #FFD063 12%, #F7B72E 30%, #D78D0E 52%, #5A3300 78%, #140900 100%)',
          boxShadow:
            '0 0 22px rgba(247,183,46,0.85), ' +
            '0 0 50px rgba(247,183,46,0.42), ' +
            '0 0 100px rgba(247,183,46,0.20), ' +
            '0 0 180px rgba(247,183,46,0.09)',
        }}
      />

      {/* Specular highlight */}
      <div
        aria-hidden="true"
        style={{
          position:     'absolute',
          top:          '10%',
          left:         '16%',
          width:        '28%',
          height:       '26%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0) 70%)',
          filter:       'blur(3px)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
