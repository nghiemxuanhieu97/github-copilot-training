/**
 * Slide 02 - Why Prompt Alone Is Not Enough
 * Split-screen contrast: repeated prompts vs reusable prompt file.
 * GSAP animation logic lives in effects/slide02.ts.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import { animateSlide02 } from '../effects/slide02'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'

const PRIMARY_GOLD = 'var(--gold-500)'
const ACCENT_GOLD = 'var(--gold-700)'
const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'
const GOLD_GLOW = `rgba(${GOLD_RGB},0.18)`

const titleStyle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(1.75rem, 4.2vw, 4.7rem)',
  fontWeight: 800,
  letterSpacing: '0.12em',
  lineHeight: 0.9,
  textAlign: 'center',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  margin: 0,
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  filter: `drop-shadow(0 0 18px rgba(${GOLD_RGB},0.14))`,
}

const glassCard: CSSProperties = {
  background: 'linear-gradient(180deg, rgba(18,14,6,0.74), rgba(4,4,4,0.82))',
  border: `1px solid rgba(${ACCENT_RGB},0.46)`,
  boxShadow: `0 0 28px ${GOLD_GLOW}, inset 0 0 18px rgba(${GOLD_RGB},0.05)`,
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
}

const promptCards = [
  {
    lines: ['Review for security', 'Check input validation', 'Flag injection risks'],
    width: '96%',
    minHeight: 'clamp(78px, 9.2vh, 108px)',
    rotate: '-2deg',
    glow: 0.13,
  },
  {
    lines: ['Review performance', 'Find memory leaks', 'Check algorithm complexity'],
    width: '100%',
    minHeight: 'clamp(88px, 10vh, 118px)',
    rotate: '0deg',
    glow: 0.18,
  },
  {
    lines: ['Review code quality', 'Check naming standards', 'Find duplications'],
    width: '94%',
    minHeight: 'clamp(76px, 8.8vh, 104px)',
    rotate: '2deg',
    glow: 0.11,
  },
]

function RepeatedPromptCard({ index }: { index: number }) {
  const card = promptCards[index - 1]

  return (
    <div
      style={{
        width: card.width,
        justifySelf: index === 2 ? 'end' : 'start',
        transform: `rotate(${card.rotate})`,
      }}
    >
      <div
        data-s02-left-card
        style={{
          ...glassCard,
          width: '100%',
          minHeight: card.minHeight,
          borderRadius: 8,
          padding: 'clamp(12px, 1.2vw, 18px)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: `0 0 28px rgba(${GOLD_RGB},${card.glow}), inset 0 0 18px rgba(${GOLD_RGB},0.05)`,
        }}
      >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '0 auto 0 0',
          width: 3,
          background: `linear-gradient(180deg, transparent, ${ACCENT_GOLD}, transparent)`,
          opacity: 0.65,
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10,
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.56rem, 0.72vw, 0.72rem)',
            color: 'rgba(255,255,255,0.42)',
            letterSpacing: '0.18em',
          }}
        >
          PROMPT {String(index).padStart(2, '0')}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.56rem, 0.68vw, 0.72rem)',
            color: `rgba(${GOLD_RGB},0.74)`,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          repeat
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '7px 8px',
        }}
      >
        {card.lines.map(line => (
          <span
            key={line}
            style={{
              border: `1px solid rgba(${ACCENT_RGB},0.30)`,
              background: `rgba(${GOLD_RGB},0.055)`,
              borderRadius: 4,
              padding: '4px 7px',
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.62rem, 0.74vw, 0.78rem)',
              lineHeight: 1.2,
              color: 'rgba(255,255,255,0.68)',
              whiteSpace: 'nowrap',
            }}
          >
            {line}
          </span>
        ))}
      </div>
      </div>
    </div>
  )
}

function ReusablePromptFile() {
  return (
    <div
      data-s02-file-card
      style={{
        ...glassCard,
        width: 'min(38vw, 510px)',
        minWidth: 360,
        borderRadius: 10,
        padding: 'clamp(22px, 2.2vw, 34px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: -80,
          background: `radial-gradient(circle at 50% 0%, rgba(${GOLD_RGB},0.18), transparent 56%)`,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 42,
              height: 52,
              borderRadius: 5,
              border: `1px solid rgba(${GOLD_RGB},0.62)`,
              background: `linear-gradient(180deg, rgba(${GOLD_RGB},0.14), rgba(0,0,0,0.22))`,
              boxShadow: `0 0 24px rgba(${GOLD_RGB},0.14)`,
              position: 'relative',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 12,
                height: 12,
                borderTop: `1px solid rgba(${GOLD_RGB},0.70)`,
                borderRight: `1px solid rgba(${GOLD_RGB},0.70)`,
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1rem, 1.25vw, 1.35rem)',
                color: PRIMARY_GOLD,
                letterSpacing: '0.08em',
                textTransform: 'lowercase',
              }}
            >
              @review-code.prompt.md
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(0.62rem, 0.72vw, 0.78rem)',
                color: 'rgba(255,255,255,0.44)',
                letterSpacing: '0.14em',
                marginTop: 5,
                textTransform: 'uppercase',
              }}
            >
              reusable prompt file
            </div>
          </div>
        </div>

        <div
          data-s02-task
          style={{
            borderTop: `1px solid rgba(${ACCENT_RGB},0.28)`,
            borderBottom: `1px solid rgba(${ACCENT_RGB},0.28)`,
            padding: '18px 0',
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.72rem, 0.82vw, 0.92rem)',
              color: 'rgba(255,255,255,0.45)',
              marginBottom: 5,
            }}
          >
            Task
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.05rem, 1.45vw, 1.55rem)',
              color: 'rgba(255,255,255,0.86)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Review UserService.java
          </div>
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          {['Security checked', 'Performance analyzed', 'Quality assessed'].map(item => (
            <div
              key={item}
              data-s02-check
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.78rem, 0.92vw, 1rem)',
                color: 'rgba(255,255,255,0.72)',
              }}
            >
              <span style={{ color: PRIMARY_GOLD, fontWeight: 800 }}>✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ChromeTitleLine({ children }: { children: string }) {
  return (
    <div
      data-s02-title-line
      style={{
        position: 'relative',
        display: 'block',
        width: '100%',
        paddingBottom: '0.22em',
        textAlign: 'center',
        contain: 'layout paint',
      }}
    >
      <span style={{ ...titleStyle, display: 'block' }}>{children}</span>
      <span
        aria-hidden="true"
        style={{
          ...titleStyle,
          position: 'absolute',
          top: 'calc(100% - 0.44em)',
          left: 0,
          right: 0,
          display: 'block',
          opacity: 0.28,
          transform: 'scaleY(-1)',
          filter: 'blur(0.8px)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.58), transparent 58%)',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.58), transparent 58%)',
        }}
      >
        {children}
      </span>
    </div>
  )
}

export function Slide02PromptLimit({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide02(containerRef.current)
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
        background:
          `radial-gradient(ellipse at 50% 48%, rgba(${ACCENT_RGB},0.12) 0%, rgba(3,3,3,0) 58%), #030303`,
        color: '#fff',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            `linear-gradient(90deg, rgba(${GOLD_RGB},0.045), transparent 22%, transparent 78%, rgba(${GOLD_RGB},0.045))`,
          pointerEvents: 'none',
        }}
      />

      <header
        data-s02-title
        style={{
          position: 'absolute',
          top: 'clamp(2.4rem, 4vh, 3.8rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(58vw, 860px)',
          zIndex: 5,
        }}
      >
        <div
          style={{
            position: 'relative',
            overflow: 'visible',
            display: 'grid',
            gridAutoRows: 'max-content',
            justifyItems: 'center',
            gap: 'clamp(0.22rem, 0.55vh, 0.5rem)',
          }}
        >
          <ChromeTitleLine>PROMPT</ChromeTitleLine>
          <ChromeTitleLine>ALONE</ChromeTitleLine>
          <ChromeTitleLine>IS NOT ENOUGH</ChromeTitleLine>
          <div
            data-s02-title-sweep
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                `linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.12) 48%, rgba(${GOLD_RGB},0.30) 50%, rgba(255,255,255,0.12) 52%, transparent 80%)`,
              transform: 'translateX(-120%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </header>

      <main
        data-s02-stage
        style={{
          position: 'absolute',
          top: '54%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(88vw, 1420px)',
          display: 'grid',
          gridTemplateColumns: 'minmax(330px, 1fr) minmax(220px, 0.56fr) minmax(360px, 1fr)',
          alignItems: 'center',
          gap: 'clamp(26px, 3vw, 56px)',
          zIndex: 3,
        }}
      >
        <section>
          <div
            data-s02-left-label
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.82rem, 1vw, 1.08rem)',
              color: 'rgba(255,255,255,0.72)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Repeated Review Requests
          </div>
          <div style={{ display: 'grid', gap: 13 }}>
            {[1, 2, 3].map(index => (
              <RepeatedPromptCard key={index} index={index} />
            ))}
          </div>
          <div
            data-s02-copy-note
            style={{
              marginTop: 18,
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.74rem, 0.86vw, 0.92rem)',
              color: 'rgba(255,255,255,0.3)',
              lineHeight: 1.35,
              textAlign: 'center',
            }}
          >
            Copied<br />3 times today
          </div>
        </section>

        <section
          data-s02-center
          aria-label="Prompt is not reusable workflow"
          style={{
            display: 'grid',
            justifyItems: 'center',
            gap: 'clamp(12px, 1.6vh, 20px)',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.8rem, 1.1vw, 1.15rem)',
              color: 'rgba(255,255,255,0.58)',
              letterSpacing: '0.22em',
            }}
          >
            PROMPT
          </div>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              width: 'clamp(120px, 9.1vw, 166px)',
              height: 'clamp(120px, 9.1vw, 166px)',
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              border: `1px solid rgba(${ACCENT_RGB},0.46)`,
              background: `radial-gradient(circle, rgba(${GOLD_RGB},0.18), rgba(0,0,0,0.44) 68%)`,
              boxShadow: `0 0 68px rgba(${GOLD_RGB},0.24), inset 0 0 24px rgba(${GOLD_RGB},0.08)`,
            }}
          >
            <div
              data-s02-orb
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-28%',
                borderRadius: '50%',
                background: `radial-gradient(circle, rgba(${GOLD_RGB},0.30), rgba(${GOLD_RGB},0.08) 38%, transparent 68%)`,
                filter: 'blur(18px)',
              }}
            />
            <span
              data-s02-neq
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 6vw, 6.8rem)',
                lineHeight: 1,
                color: PRIMARY_GOLD,
                position: 'relative',
                textShadow: `0 0 42px rgba(${GOLD_RGB},0.50), 0 0 92px rgba(${GOLD_RGB},0.22)`,
              }}
            >
              ≠
            </span>
            <div
              data-s02-neq-sweep
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  `linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.16) 48%, rgba(${GOLD_RGB},0.34) 50%, transparent 76%)`,
                transform: 'translateX(-130%)',
                pointerEvents: 'none',
              }}
            />
          </div>
          <div
            data-s02-floor
            aria-hidden="true"
            style={{
              width: 'clamp(130px, 10vw, 190px)',
              height: 'clamp(18px, 1.8vw, 30px)',
              marginTop: '-0.4rem',
              borderRadius: '50%',
              background: `radial-gradient(ellipse, rgba(${GOLD_RGB},0.22), rgba(${GOLD_RGB},0.06) 42%, transparent 72%)`,
              filter: 'blur(3px)',
              transform: 'perspective(220px) rotateX(58deg)',
            }}
          />
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.8rem, 1.1vw, 1.15rem)',
              color: 'rgba(255,255,255,0.58)',
              letterSpacing: '0.18em',
              lineHeight: 1.45,
            }}
          >
            REUSABLE<br />WORKFLOW
          </div>
        </section>

        <section>
          <div
            data-s02-right-label
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.82rem, 1vw, 1.08rem)',
              color: 'rgba(255,255,255,0.72)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Reusable Prompt File
          </div>
          <ReusablePromptFile />
          <div
            data-s02-reuse-note
            style={{
              marginTop: 18,
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.82rem, 1vw, 1.08rem)',
              color: PRIMARY_GOLD,
              letterSpacing: '0.16em',
              lineHeight: 1.35,
              textAlign: 'center',
              textTransform: 'uppercase',
              opacity: 0.82,
              textShadow: `0 0 22px rgba(${GOLD_RGB},0.22)`,
            }}
          >
            Reusable<br />for months
          </div>
        </section>
      </main>

      <p
        data-s02-cliffhanger
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 'clamp(5rem, 8vh, 6.2rem)',
          margin: 0,
          zIndex: 4,
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.35vw, 1.45rem)',
          color: 'rgba(255,255,255,0.72)',
          letterSpacing: '0.04em',
        }}
      >
        What if your prompt could become a{' '}
        <span
          data-s02-reusable-word
          style={{
            position: 'relative',
            display: 'inline-block',
            overflow: 'hidden',
            color: PRIMARY_GOLD,
          }}
        >
          reusable
          <span
            data-s02-reusable-sweep
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.22) 48%, rgba(${GOLD_RGB},0.50) 50%, transparent 78%)`,
              transform: 'translateX(-130%)',
              pointerEvents: 'none',
            }}
          />
        </span>{' '}
        asset?
      </p>
    </div>
  )
}
