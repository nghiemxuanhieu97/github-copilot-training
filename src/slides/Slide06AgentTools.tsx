/**
 * Slide 06 - Analyst
 * Thin composition layer only. All GSAP logic lives in effects/slide06.ts.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import { animateSlide06 } from '../effects/slide06'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'

const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'

const fileNodes = [
  { label: 'IMAGE', x: 50, y: 10 },
  { label: 'PDF', x: 22, y: 40 },
  { label: 'DOCX', x: 78, y: 40 },
  { label: 'PPTX', x: 30, y: 75 },
  { label: 'XLSX', x: 70, y: 75 },
]

const checklist = [
  'Load Analyst.md',
  'Convert with MarkItDown',
  'Read markdown',
  'Understand content',
  'Generate recommendations',
]

const chromeTitle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(3.25rem, 7.4vw, 8.3rem)',
  fontWeight: 800,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  lineHeight: 0.9,
  whiteSpace: 'nowrap',
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  filter: `drop-shadow(0 0 28px rgba(${GOLD_RGB},0.18))`,
}

const glass: CSSProperties = {
  background: `linear-gradient(180deg, rgba(18,14,6,0.70), rgba(4,4,4,0.86))`,
  border: `1px solid rgba(${ACCENT_RGB},0.44)`,
  boxShadow: `0 0 30px rgba(${GOLD_RGB},0.14), inset 0 0 18px rgba(${GOLD_RGB},0.045)`,
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
}

function FileNode({ label, x, y }: { label: string; x: number; y: number }) {
  return (
    <div
      data-s06-node
      style={{
        ...glass,
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        fontWeight: 1000,
        transform: 'translate(-50%, -50%)',
        width: 'clamp(78px, 6.2vw, 150px)',
        aspectRatio: '1',
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background:
          'radial-gradient(circle at 32% 22%, #FFFFFF 0%, #FFD063 12%, #F7B72E 30%, #D78D0E 52%, #5A3300 78%, #140900 100%)',
        // boxShadow:
        //   '0 0 18px rgba(247,183,46,0.72), ' +
        //   '0 0 38px rgba(247,183,46,0.30), ' +
        //   'inset 0 0 16px rgba(247,183,46,0.16)',
        border: 'none',
        color: 'rgba(10,8,2,0.90)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(0.66rem, 0.82vw, 0.94rem)',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        zIndex: 5,
      }}
    >
      {label}
    </div>
  )
}

function CapabilityBloom() {
  return (
    <section
      data-s06-bloom
      aria-label="Capability Bloom"
      style={{
        position: 'absolute',
        left: '50%',
        top: '48%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(420px, 38vw, 610px)',
        height: 'clamp(360px, 48vh, 500px)',
        zIndex: 4,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <line
          data-s06-tool-line
          x1="50"
          y1="88"
          x2="50"
          y2="56"
          stroke={`rgba(${GOLD_RGB}, 0.8)`}
          strokeWidth="3.3"
          strokeLinecap="round"
        />
      </svg>

      {fileNodes.map(node => (
        <FileNode key={node.label} {...node} />
      ))}

      <div
        data-s06-center
        style={{
          position: 'absolute',
          left: '50%',
          top: '48%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(170px, 13vw, 220px)',
          aspectRatio: '1',
          borderRadius: '50%',
          // border: `1px solid rgba(${GOLD_RGB},0.62)`,
          background: `radial-gradient(circle at 50% 50%, rgba(${GOLD_RGB},0.38), rgba(${GOLD_RGB},0.38), rgba(${ACCENT_RGB},0.3) 48%, rgba(${ACCENT_RGB},1) 100%)`,
          boxShadow: `0 0 78px rgba(${GOLD_RGB},0.34), inset 0 0 44px rgba(${GOLD_RGB},0.18)`,
          display: 'grid',
          placeItems: 'center',
          zIndex: 7,
          overflow: 'hidden',
        }}
      >
        <div
          data-s06-center-sweep
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-20%',
            background: `linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.18) 48%, rgba(${GOLD_RGB},0.38) 50%, transparent 68%)`,
            transform: 'translateX(-130%)',
          }}
        />
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.96rem, 1.38vw, 1.58rem)',
              color: 'rgba(255,255,255,0.94)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              textShadow: `0 0 30px rgba(${GOLD_RGB},0.58)`,
            }}
          >
            Analyst
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.5rem, 0.64vw, 0.74rem)',
              color: 'rgba(255,255,255,0.70)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Calm intelligence
          </div>
        </div>
      </div>

      <div
        data-s06-tool
        style={{
          ...glass,
          position: 'absolute',
          left: '50%',
          bottom: '-120px',
          transform: 'translateX(-50%)',
          width: 'clamp(230px, 18vw, 315px)',
          borderRadius: 10,
          padding: 'clamp(12px, 1vw, 16px)',
          zIndex: 6,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.54rem, 0.66vw, 0.72rem)',
            color: 'var(--gold-500)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 3,
          }}
        >
          External tool
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.74rem, 0.92vw, 1rem)',
            color: 'rgba(255,255,255,0.86)',
            letterSpacing: '0.04em',
            textTransform: 'lowercase',
          }}
        >
          microsoft/markitdown
        </div>
      </div>
    </section>
  )
}

function ToolSource() {
  return (
    <section
      data-s06-source
      style={{
        ...glass,
        position: 'absolute',
        left: 'clamp(2.4rem, 4.3vw, 5.4rem)',
        top: '45%',
        transform: 'translateY(-50%) rotate(-6deg)',
        width: 'clamp(210px, 18vw, 295px)',
        borderRadius: 10,
        padding: 'clamp(18px, 1.7vw, 26px)',
        zIndex: 7,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(0.56rem, 0.68vw, 0.74rem)',
          color: 'rgba(255,255,255,0.44)',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        Agent can reason
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1rem, 1.28vw, 1.42rem)',
          color: 'var(--gold-400)',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        Tools
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(0.78rem, 0.96vw, 1.08rem)',
          color: 'rgba(255,255,255,0.82)',
          letterSpacing: '0.13em',
          lineHeight: 1.55,
          textTransform: 'uppercase',
        }}
      >
        Expand<br />
        what agent<br />
        can understand
      </div>
    </section>
  )
}

function FlowOverlay() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
      </svg>
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          data-s06-particle
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: `${21 + index * 1.15}%`,
            top: `${40 + (index % 3) * 1.8 + index/2}%`,
            width: 15,
            height: 5,
            borderRadius: '25%',
            background: 'var(--gold-500)',
            boxShadow: `0 0 10px rgba(${GOLD_RGB},0.62)`,
            zIndex: 6,
          }}
        />
      ))}
    </>
  )
}

function TaskPanel() {
  return (
    <aside
      data-s06-task-panel
      style={{
        ...glass,
        position: 'absolute',
        right: 'clamp(2.4rem, 4.3vw, 5.4rem)',
        top: '55%',
        transform: 'translateY(-50%)',
        width: 'clamp(300px, 23vw, 395px)',
        borderRadius: 10,
        overflow: 'hidden',
        zIndex: 8,
      }}
    >
      <div
        style={{
          padding: 'clamp(15px, 1.35vw, 22px)',
          borderBottom: `1px solid rgba(${ACCENT_RGB},0.30)`,
          background: `rgba(${GOLD_RGB},0.045)`,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.56rem, 0.66vw, 0.72rem)',
            color: 'rgba(255,255,255,0.42)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          User
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.96rem, 1.12vw, 1.28rem)',
            color: 'rgba(255,255,255,0.88)',
            letterSpacing: '0.06em',
            lineHeight: 1.35,
          }}
        >
          Analyze my proposal package.
        </div>
      </div>

      <div style={{ padding: 'clamp(15px, 1.35vw, 22px)', display: 'grid', gap: 11 }}>
        <div
          data-s06-agent-file
          style={{
            border: `1px solid rgba(${GOLD_RGB},0.30)`,
            background: `rgba(${GOLD_RGB},0.055)`,
            borderRadius: 8,
            padding: '10px 12px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.54rem, 0.62vw, 0.68rem)',
              color: 'rgba(255,255,255,0.40)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: 5,
            }}
          >
            Repository agent
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.64rem, 0.74vw, 0.84rem)',
              color: 'var(--gold-400)',
              lineHeight: 1.35,
              wordBreak: 'break-word',
            }}
          >
            .github/agents/Analyst.md
          </div>
        </div>

        {checklist.map(step => (
          <div
            key={step}
            data-s06-check
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: 'rgba(255,255,255,0.76)',
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.76rem, 0.88vw, 0.98rem)',
              lineHeight: 1.3,
            }}
          >
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                border: `1px solid rgba(${GOLD_RGB},0.42)`,
                background: `rgba(${GOLD_RGB},0.08)`,
                display: 'grid',
                placeItems: 'center',
                color: 'var(--gold-500)',
                fontSize: '0.64rem',
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              ✓
            </span>
            {step}
          </div>
        ))}
      </div>
    </aside>
  )
}

export function Slide06AgentTools({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide06(containerRef.current)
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
        background: `radial-gradient(ellipse at 50% 52%, rgba(${ACCENT_RGB},0.13) 0%, rgba(3,3,3,0) 62%), #030303`,
        color: '#fff',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.04), transparent 22%, transparent 78%, rgba(${GOLD_RGB},0.035))`,
          pointerEvents: 'none',
        }}
      />

      <header
        data-s06-title
        style={{
          position: 'absolute',
          top: 'clamp(0.9rem, 1.9vh, 1.9rem)',
          left: 0,
          right: 0,
          zIndex: 10,
          textAlign: 'center',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', overflow: 'hidden' }}>
          <h1 style={{ ...chromeTitle, margin: 0 }}>Analyst</h1>
          <div
            data-s06-title-sweep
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
          data-s06-subtitle
          style={{
            margin: 'clamp(0.35rem, 0.7vh, 0.65rem) 0 0',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.92rem, 1.18vw, 1.28rem)',
            color: 'rgba(255,255,255,0.68)',
            letterSpacing: '0.12em',
            lineHeight: 1.55,
          }}
        >
          Understand anything. <span style={{ color: 'var(--gold-400)' }}>Generate insights.</span>
        </p>
      </header>

      <FlowOverlay />
      <ToolSource />
      <CapabilityBloom />
      <TaskPanel />

      <p
        data-s06-bottom
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 'calc(clamp(1.4rem, 2.7vh, 2.35rem) + 50px)',
          zIndex: 9,
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.35vw, 1.5rem)',
          color: 'rgba(255,255,255,0.70)',
          letterSpacing: '0.05em',
          lineHeight: 1.45,
          textTransform: 'uppercase',
        }}
      >
        With built-in tools,{' '}
        <span style={{ color: 'var(--gold-400)', fontWeight: 700, textShadow: `0 0 24px rgba(${GOLD_RGB},0.30)` }}>
          agents become capable.
        </span>
      </p>
    </div>
  )
}
