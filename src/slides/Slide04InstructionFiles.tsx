/**
 * Slide 04 - Instruction Files
 * Thin composition layer only. All GSAP logic lives in effects/slide04.ts.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import { animateSlide04 } from '../effects/slide04'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'

const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'

type InstructionCardData = {
  scope: string
  file: string
  appliesTo: string
  rules: string[]
  note: string
}

type InstructionCardVariant = 'repo' | 'path' | 'agent'

const repoInstruction: InstructionCardData = {
  scope: 'Repository-wide',
  file: '.github/copilot-instructions.md',
  appliesTo: 'Entire Repository',
  rules: [
    'Project Structure',
    'General Coding Conventions',
    'REST API Conventions',
    'What Copilot Should NOT Do',
  ],
  note: 'Global rules shared by everyone',
}

const pathInstructions: InstructionCardData[] = [
  {
    scope: 'Path-specific',
    file: '.github/instructions/unit-test.instructions.md',
    appliesTo: '**/src/test/java/**/*.java',
    rules: ['Testing Stack', 'File & Naming Conventions', 'Test Structure: Given-When-Then', 'Assertions'],
    note: 'Test behavior',
  },
  {
    scope: 'Path-specific',
    file: '.github/instructions/docker-file.instructions.md',
    appliesTo: '**/Dockerfile, **/Dockerfile.*',
    rules: ['Immutability', 'Portability', 'Isolation', 'Efficiency & Small Images'],
    note: 'Container behavior',
  },
]

const agentInstruction: InstructionCardData = {
  scope: 'Agent instructions',
  file: 'AGENTS.md · CLAUDE.md · GEMINI.md',
  appliesTo: 'Coding Agents',
  rules: ['Role & Tone', 'Workflow Rules', 'Tool Permissions'],
  note: 'Agent behavior',
}

const chromeTitle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(2.2rem, 5.4vw, 6rem)',
  fontWeight: 800,
  letterSpacing: '0.13em',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  display: 'block',
  filter: `drop-shadow(0 0 22px rgba(${GOLD_RGB},0.15))`,
}

const glassCard: CSSProperties = {
  background: `linear-gradient(180deg, rgba(18,14,6,0.74), rgba(4,4,4,0.84))`,
  border: `1px solid rgba(${ACCENT_RGB},0.44)`,
  boxShadow: `0 0 34px rgba(${GOLD_RGB},0.16), inset 0 0 20px rgba(${GOLD_RGB},0.045)`,
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
}

function InstructionCard({
  card,
  variant,
}: {
  card: InstructionCardData
  variant: InstructionCardVariant
}) {
  const dataAttr = variant === 'repo'
    ? 'data-s04-repo-card'
    : variant === 'agent'
      ? 'data-s04-agent-card'
      : 'data-s04-path-card'
  const isCompact = variant !== 'repo'

  return (
    <article
      {...{ [dataAttr]: true }}
      style={{
        ...glassCard,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 10,
        padding: variant === 'repo'
          ? 'clamp(20px, 2vw, 30px)'
          : 'clamp(13px, 1.15vw, 18px)',
        minHeight: variant === 'repo' ? 'clamp(300px, 34vh, 390px)' : undefined,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-40% -20% auto -20%',
          height: '58%',
          background: `radial-gradient(ellipse at 50% 0%, rgba(${GOLD_RGB},0.18), transparent 68%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: variant === 'repo' ? 18 : 10,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.66rem, 0.78vw, 0.86rem)',
              color: `rgba(${GOLD_RGB},0.72)`,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            {card.scope}
          </span>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: 'var(--gold-500)',
              boxShadow: `0 0 18px rgba(${GOLD_RGB},0.48)`,
              flexShrink: 0,
            }}
          />
        </div>

        <div
          style={{
            border: `1px solid rgba(${GOLD_RGB},0.30)`,
            background: `rgba(${GOLD_RGB},0.055)`,
            borderRadius: 8,
            padding: variant === 'repo' ? 'clamp(12px, 1.2vw, 16px)' : 'clamp(9px, 0.9vw, 12px)',
            marginBottom: variant === 'repo' ? 18 : 10,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: variant === 'repo'
                ? 'clamp(0.74rem, 0.9vw, 1rem)'
                : 'clamp(0.58rem, 0.68vw, 0.76rem)',
              color: 'var(--gold-400)',
              lineHeight: 1.38,
              wordBreak: 'break-word',
            }}
          >
            {card.file}
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.66rem, 0.78vw, 0.86rem)',
              color: 'rgba(255,255,255,0.46)',
              letterSpacing: '0.04em',
            }}
          >
            Apply to: <span style={{ color: 'rgba(255,255,255,0.78)' }}>{card.appliesTo}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gap: variant === 'repo' ? 12 : 7 }}>
          {card.rules.map(rule => (
            <div
              key={rule}
              data-s04-rule
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: 'rgba(255,255,255,0.76)',
                fontFamily: 'var(--font-body)',
                fontSize: variant === 'repo'
                  ? 'clamp(0.78rem, 0.92vw, 1rem)'
                  : 'clamp(0.64rem, 0.72vw, 0.8rem)',
                lineHeight: 1.3,
              }}
            >
              <span
                style={{
                  width: isCompact ? 16 : 18,
                  height: isCompact ? 16 : 18,
                  borderRadius: '50%',
                  border: `1px solid rgba(${GOLD_RGB},0.42)`,
                  background: `rgba(${GOLD_RGB},0.08)`,
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--gold-500)',
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                ✓
              </span>
              {rule}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: variant === 'repo' ? 22 : 10,
            paddingTop: variant === 'repo' ? 16 : 10,
            borderTop: `1px solid rgba(${ACCENT_RGB},0.26)`,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.62rem, 0.76vw, 0.82rem)',
            color: `rgba(${GOLD_RGB},0.72)`,
            letterSpacing: '0.14em',
            lineHeight: 1.45,
            textTransform: 'uppercase',
          }}
        >
          {card.note}
        </div>
      </div>
    </article>
  )
}

function CenterMessage() {
  return (
    <section
      data-s04-center
      style={{
        position: 'relative',
        display: 'grid',
        justifyItems: 'center',
        gap: 'clamp(12px, 1.8vh, 20px)',
        textAlign: 'center',
        zIndex: 5,
      }}
    >
      <div
        data-s04-task
        style={{
          ...glassCard,
          borderRadius: 8,
          padding: 'clamp(10px, 1vw, 14px) clamp(14px, 1.4vw, 20px)',
          width: 'clamp(210px, 20vw, 310px)',
          borderColor: `rgba(${GOLD_RGB},0.36)`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.56rem, 0.66vw, 0.72rem)',
            color: 'rgba(255,255,255,0.40)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          Review-code prompt
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.82rem, 1vw, 1.12rem)',
            color: 'var(--gold-400)',
            letterSpacing: '0.08em',
            lineHeight: 1.32,
            textTransform: 'uppercase',
          }}
        >
          Implement RESTful API
        </div>
      </div>

      <div
        data-s04-prompt-chip
        style={{
          ...glassCard,
          borderRadius: 8,
          padding: 'clamp(12px, 1.1vw, 16px) clamp(14px, 1.5vw, 22px)',
          width: 'clamp(190px, 18vw, 285px)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.72rem, 0.88vw, 0.98rem)',
            color: 'rgba(255,255,255,0.62)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          Prompt Files
        </div>
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.78rem, 0.94vw, 1rem)',
            color: 'rgba(255,255,255,0.78)',
            lineHeight: 1.36,
          }}
        >
          save the work you ask AI to do.
        </div>
      </div>

      <div
        data-s04-arrow
        style={{
          height: 'clamp(40px, 6vh, 62px)',
          width: 1,
          background: `linear-gradient(180deg, rgba(${GOLD_RGB},0), rgba(${GOLD_RGB},0.70), rgba(${GOLD_RGB},0))`,
          boxShadow: `0 0 18px rgba(${GOLD_RGB},0.30)`,
        }}
      />

      <div
        data-s04-instruction-chip
        style={{
          ...glassCard,
          borderRadius: 8,
          padding: 'clamp(14px, 1.25vw, 18px) clamp(16px, 1.6vw, 24px)',
          width: 'clamp(210px, 20vw, 305px)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.82rem, 1vw, 1.12rem)',
            color: 'var(--gold-400)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 7,
          }}
        >
          Instruction Files
        </div>
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.82rem, 1vw, 1.08rem)',
            color: 'rgba(255,255,255,0.82)',
            lineHeight: 1.36,
          }}
        >
          save the rules AI must follow.
        </div>
      </div>
    </section>
  )
}

export function Slide04InstructionFiles({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide04(containerRef.current)
    return () => ctx.revert()
  }, [isActive])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: `radial-gradient(ellipse at 50% 48%, rgba(${ACCENT_RGB},0.12) 0%, rgba(3,3,3,0) 60%), #030303`,
        color: '#fff',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.04), transparent 22%, transparent 78%, rgba(${GOLD_RGB},0.04))`,
          pointerEvents: 'none',
        }}
      />

      <header
        data-s04-title
        style={{
          position: 'absolute',
          top: 'clamp(1.2rem, 2.4vh, 2.25rem)',
          left: 0,
          right: 0,
          zIndex: 10,
          display: 'grid',
          justifyItems: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', overflow: 'hidden' }}>
          <h1 style={{ ...chromeTitle, margin: 0 }}>Instruction Files</h1>
          <div
            data-s04-title-sweep
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.14) 48%, rgba(${GOLD_RGB},0.38) 50%, rgba(255,255,255,0.14) 52%, transparent 80%)`,
              transform: 'translateX(-120%)',
              pointerEvents: 'none',
            }}
          />
        </div>
        <p
          data-s04-subtitle
          style={{
            margin: 'clamp(0.4rem, 0.75vh, 0.75rem) 0 0',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.92rem, 1.18vw, 1.28rem)',
            color: 'rgba(255,255,255,0.68)',
            letterSpacing: '0.12em',
            lineHeight: 1.45,
          }}
        >
          Teach AI <span style={{ color: 'var(--gold-400)' }}>how your team works.</span>
        </p>
      </header>

      <main
        style={{
          position: 'absolute',
          top: '54%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(92vw, 1440px)',
          display: 'grid',
          gridTemplateColumns: 'minmax(310px, 0.95fr) minmax(235px, 0.62fr) minmax(330px, 1fr)',
          alignItems: 'center',
          gap: 'clamp(24px, 3vw, 54px)',
          zIndex: 4,
        }}
      >
        <section
          style={{
            display: 'grid',
            gap: 'clamp(10px, 1.3vh, 16px)',
          }}
        >
          <InstructionCard card={repoInstruction} variant="repo" />
          <InstructionCard card={agentInstruction} variant="agent" />
        </section>

        <div style={{ position: 'relative' }}>
          <CenterMessage />
        </div>

        <section
          style={{
            display: 'grid',
            gap: 'clamp(10px, 1.3vh, 16px)',
          }}
        >
          {pathInstructions.map(card => (
            <InstructionCard key={card.file} card={card} variant="path" />
          ))}
        </section>
      </main>

      <p
        data-s04-bottom
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 'clamp(4.2rem, 6.7vh, 5.6rem)',
          zIndex: 8,
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1.02rem, 1.38vw, 1.5rem)',
          color: 'rgba(255,255,255,0.70)',
          letterSpacing: '0.05em',
          lineHeight: 1.45,
        }}
      >
        Teach AI once.{' '}
        <span style={{ color: 'var(--gold-400)', fontWeight: 700, textShadow: `0 0 24px rgba(${GOLD_RGB},0.30)` }}>
          Customize everywhere.
        </span>
      </p>
    </div>
  )
}
