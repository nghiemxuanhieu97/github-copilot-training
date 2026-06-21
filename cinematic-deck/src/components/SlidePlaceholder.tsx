/**
 * Phase 1 placeholder layout used by every slide.
 * Replace with real visual components in Phase 2.
 * Lives in components/ because it is a reusable UI component.
 */

interface Props {
  number: string          // "01"
  title: string           // Orbitron, large, gold
  message?: string        // Main message — max 2 lines
  phase2Note?: string     // Describes the Phase 2 hero visual
}

export function SlidePlaceholder({ number, title, message, phase2Note }: Props) {
  return (
    <div
      className="relative flex h-screen w-full flex-col items-center justify-center gap-8"
      style={{ background: 'var(--deck-bg)' }}
    >
      {/* Slide number — top-left, muted */}
      <span
        className="absolute left-8 top-8"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          letterSpacing: '0.25em',
          color: 'var(--text-600)',
        }}
      >
        {number}
      </span>

      {/* Hero area placeholder */}
      <div
        className="flex items-center justify-center rounded-lg"
        style={{
          width: 'clamp(280px, 42vw, 520px)',
          height: 'clamp(140px, 22vh, 220px)',
          border: '1px dashed rgba(255,215,0,0.18)',
          background: 'rgba(255,215,0,0.02)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--text-600)',
            textAlign: 'center',
            padding: '0 1.5rem',
          }}
        >
          {phase2Note ?? 'HERO VISUAL — PHASE 2'}
        </span>
      </div>

      {/* Title */}
      <h2
        className="m-0 text-center"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.6rem, 4vw, 3rem)',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--gold-500)',
          lineHeight: 1.1,
        }}
      >
        {title}
      </h2>

      {/* Message */}
      {message && (
        <p
          className="m-0 max-w-xl text-center"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)',
            fontWeight: 300,
            color: 'var(--text-200)',
            lineHeight: 1.65,
            letterSpacing: '0.02em',
          }}
        >
          {message}
        </p>
      )}
    </div>
  )
}
