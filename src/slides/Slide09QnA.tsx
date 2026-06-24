/**
 * Slide 09 - Q&A
 * Composition only. GSAP animation logic lives in effects/slide09.ts.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'
import { animateSlide09 } from '../effects/slide09'

const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'

type OrbitIcon = 'prompt' | 'file' | 'instruction' | 'agent' | 'mcp'

const orbitNodes: Array<{ label: string; icon: OrbitIcon; x: number; y: number }> = [
  { label: 'Prompt', icon: 'prompt', x: 50, y: 7 },
  { label: 'Instructions', icon: 'instruction', x: 90, y: 31 },
  { label: 'MCP', icon: 'mcp', x: 79, y: 78 },
  { label: 'Agent', icon: 'agent', x: 21, y: 78 },
  { label: 'Prompt Files', icon: 'file', x: 10, y: 31 },
]

const questionItems = ['Prompt?', 'Instructions?', 'Agent?', 'MCP?']

const chromeTitle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(4rem, 8.8vw, 9rem)',
  fontWeight: 800,
  letterSpacing: '0.13em',
  textTransform: 'uppercase',
  lineHeight: 0.9,
  whiteSpace: 'nowrap',
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  filter: `drop-shadow(0 0 30px rgba(${GOLD_RGB},0.18))`,
}

const glass: CSSProperties = {
  background: `linear-gradient(180deg, rgba(18,14,7,0.72), rgba(4,4,4,0.88))`,
  border: `1px solid rgba(${ACCENT_RGB},0.44)`,
  boxShadow: `0 0 30px rgba(${GOLD_RGB},0.13), inset 0 0 18px rgba(${GOLD_RGB},0.045)`,
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
}

function displayText(size: string, color = 'rgba(255,255,255,0.86)'): CSSProperties {
  return {
    fontFamily: 'var(--font-display)',
    fontSize: size,
    color,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    lineHeight: 1.25,
  }
}

function Icon({ name }: { name: OrbitIcon }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 28, height: 28 }}>
      {name === 'prompt' && (
        <>
          <path {...common} d="M5 6.5h14v8.2H9.2L5 18.2z" />
          <path {...common} d="M8.5 10h7" />
          <path {...common} d="M8.5 12.6h4.8" />
        </>
      )}
      {name === 'file' && (
        <>
          <path {...common} d="M7 3.5h7l3 3v14H7z" />
          <path {...common} d="M14 3.5v3h3" />
          <path {...common} d="M9.5 12h5" />
          <path {...common} d="M9.5 15.5h4" />
        </>
      )}
      {name === 'instruction' && (
        <>
          <circle {...common} cx="12" cy="12" r="3.1" />
          <path {...common} d="M12 3.8v2" />
          <path {...common} d="M12 18.2v2" />
          <path {...common} d="M20.2 12h-2" />
          <path {...common} d="M5.8 12h-2" />
          <path {...common} d="m17.8 6.2-1.4 1.4" />
          <path {...common} d="m7.6 16.4-1.4 1.4" />
        </>
      )}
      {name === 'agent' && (
        <>
          <rect {...common} x="6" y="8" width="12" height="9" rx="3" />
          <path {...common} d="M9 8V5.8" />
          <path {...common} d="M15 8V5.8" />
          <circle cx="9.5" cy="12.4" r="1" fill="currentColor" />
          <circle cx="14.5" cy="12.4" r="1" fill="currentColor" />
          <path {...common} d="M10 16h4" />
        </>
      )}
      {name === 'mcp' && (
        <>
          <circle {...common} cx="12" cy="12" r="3" />
          <circle cx="5.5" cy="7" r="1.7" fill="currentColor" opacity="0.62" />
          <circle cx="18.5" cy="7" r="1.7" fill="currentColor" opacity="0.62" />
          <circle cx="12" cy="19" r="1.7" fill="currentColor" opacity="0.62" />
          <path {...common} d="M8.2 8.9 7 8" />
          <path {...common} d="m15.8 8.9 1.2-.9" />
          <path {...common} d="M12 15v2" />
        </>
      )}
    </svg>
  )
}

function RobotIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" style={{ display: 'block', width: 200, height: 200, margin: '0 auto' }}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="M32 10v8" />
        <circle cx="32" cy="8" r="3" />
        <rect x="18" y="21" width="28" height="27" rx="9" />
        <path d="M18 33h-5a4 4 0 0 0-4 4v3a4 4 0 0 0 4 4h5" />
        <path d="M46 33h5a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-5" />
        <path d="M26 41c3 3 9 3 12 0" />
      </g>
      <circle cx="25" cy="32" r="3" fill="currentColor" />
      <circle cx="39" cy="32" r="3" fill="currentColor" />
    </svg>
  )
}

function OrbitNode({ label, icon, x, y }: { label: string; icon: OrbitIcon; x: number; y: number }) {
  return (
    <div
      data-s09-orbit-node
      style={{
        ...glass,
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        width: 'clamp(90px, 7vw, 124px)',
        aspectRatio: '1',
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        alignContent: 'center',
        gap: 8,
        color: 'var(--gold-500)',
        textAlign: 'center',
        zIndex: 6,
      }}
    >
      <Icon name={icon} />
      <span
        style={{
          ...displayText('clamp(0.5rem, 0.62vw, 0.72rem)', 'rgba(255,255,255,0.82)'),
          maxWidth: 92,
        }}
      >
        {label}
      </span>
    </div>
  )
}

function TeammateOrb() {
  return (
    <section
      data-s09-orb-stage
      aria-label="AI teammate workflow orbit"
      style={{
        position: 'absolute',
        left: '50%',
        top: '35%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(560px, 46vw, 760px)',
        height: 'clamp(470px, 60vh, 650px)',
        zIndex: 4,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}
      >
        <ellipse
          data-s09-orbit-line
          cx="50"
          cy="50"
          rx="40"
          ry="38"
          fill="none"
          stroke={`rgba(${GOLD_RGB},0.64)`}
          strokeWidth="0.34"
          strokeDasharray="1.2 1"
        />
        <ellipse
          data-s09-orbit-line
          cx="50"
          cy="53"
          rx="39"
          ry="9"
          fill="none"
          stroke={`rgba(${GOLD_RGB},0.32)`}
          strokeWidth="0.24"
          transform="rotate(-15 50 53)"
        />
        <ellipse
          data-s09-orbit-line
          cx="50"
          cy="52"
          rx="39"
          ry="9"
          fill="none"
          stroke={`rgba(${GOLD_RGB},0.24)`}
          strokeWidth="0.22"
          transform="rotate(18 50 52)"
        />
        {[18, 42, 61, 77, 87].map((x, index) => (
          <circle
            key={x}
            data-s09-dot
            cx={x}
            cy={[31, 18, 50, 76, 40][index]}
            r="0.85"
            fill="var(--gold-500)"
            style={{ filter: `drop-shadow(0 0 5px rgba(${GOLD_RGB},0.72))` }}
          />
        ))}
      </svg>

      <div
        data-s09-orb
        style={{
          position: 'absolute',
          left: '50%',
          top: '52%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(280px, 23vw, 390px)',
          aspectRatio: '1',
          borderRadius: '50%',
          border: `1px solid rgba(${GOLD_RGB},0.78)`,
          background: `radial-gradient(circle at 48% 35%, rgba(255,255,255,0.16), rgba(${GOLD_RGB},0.32) 8%, rgba(${ACCENT_RGB},0.16) 38%, rgba(3,3,3,0.92) 100%)`,
          boxShadow: `0 0 115px rgba(${GOLD_RGB},0.38), inset 0 0 58px rgba(${GOLD_RGB},0.16)`,
          color: 'var(--gold-400)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          zIndex: 5,
        }}
      >
        <div
          data-s09-orb-sweep
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-20%',
            background: `linear-gradient(110deg, transparent 32%, rgba(255,255,255,0.16) 48%, rgba(${GOLD_RGB},0.34) 50%, transparent 68%)`,
            transform: 'translateX(-130%)',
          }}
        />
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <RobotIcon />
          <div
            style={{
              ...displayText('clamp(1.3rem, 2vw, 2.3rem)', 'rgba(255,255,255,0.94)'),
              marginTop: 12,
              textShadow: `0 0 28px rgba(${GOLD_RGB},0.46)`,
            }}
          >
            AI Teammate
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.68rem, 0.85vw, 0.98rem)',
              color: 'rgba(255,255,255,0.66)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Your AI colleague
          </div>
        </div>
      </div>

      {orbitNodes.map(node => (
        <OrbitNode key={node.label} {...node} />
      ))}
    </section>
  )
}

function LeftIntro() {
  return (
    <aside
      data-s09-left
      style={{
        position: 'absolute',
        left: 'clamp(3rem, 5vw, 6rem)',
        top: '43%',
        transform: 'translateY(-50%)',
        width: 'clamp(245px, 20vw, 340px)',
        zIndex: 6,
      }}
    >
      <div style={{ position: 'relative', display: 'inline-block', overflow: 'hidden' }}>
        <h1 style={{ ...chromeTitle, margin: 0 }}>Q&amp;A</h1>
        <div
          data-s09-title-sweep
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
      <div
        aria-hidden="true"
        style={{
          margin: 'clamp(20px, 3vh, 34px) 0 clamp(24px, 4vh, 44px)',
          height: 1,
          width: '100%',
          background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.78), rgba(${GOLD_RGB},0.16), transparent)`,
        }}
      />
      <p
        style={{
          margin: 0,
          color: 'rgba(255,255,255,0.78)',
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1.35rem, 2vw, 2.25rem)',
          lineHeight: 1.35,
          letterSpacing: '0.05em',
        }}
      >
        Let's build<br />
        your own<br />
        <span style={{ color: 'var(--gold-400)' }}>AI Teammate.</span>
      </p>
    </aside>
  )
}

function RightPrompt() {
  return (
    <aside
      data-s09-right
      style={{
        position: 'absolute',
        right: 'clamp(3rem, 5vw, 6rem)',
        top: '47%',
        transform: 'translateY(-50%)',
        width: 'clamp(330px, 27vw, 470px)',
        zIndex: 6,
      }}
    >
      <section style={{ textAlign: 'center', marginBottom: 'clamp(22px, 3vh, 34px)' }}>
        <div
          style={{
            ...displayText('clamp(0.86rem, 1.05vw, 1.18rem)', 'rgba(255,255,255,0.70)'),
            marginBottom: 12,
          }}
        >
          From
        </div>
        <div style={{ ...displayText('clamp(1.7rem, 3vw, 3.55rem)', 'rgba(255,255,255,0.78)') }}>
          Asking AI
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: 16,
            margin: '18px 0',
            color: 'rgba(255,255,255,0.66)',
            fontFamily: 'var(--font-display)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ height: 1, background: `linear-gradient(90deg, transparent, rgba(${GOLD_RGB},0.58))` }} />
          To
          <span style={{ height: 1, background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.58), transparent)` }} />
        </div>
        <div style={{ ...displayText('clamp(1.85rem, 3.3vw, 3.9rem)', 'var(--gold-400)') }}>
          Building AI
        </div>
      </section>

      <section
        style={{
          ...glass,
          borderRadius: 10,
          padding: 'clamp(22px, 2vw, 32px)',
        }}
      >
        <div
          style={{
            color: 'rgba(255,255,255,0.84)',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1.05rem, 1.65vw, 1.9rem)',
            lineHeight: 1.4,
            letterSpacing: '0.05em',
          }}
        >
          What would<br />
          <span style={{ color: 'var(--gold-400)', textTransform: 'uppercase' }}>your AI Teammate</span><br />
          look like?
        </div>
        <div
          aria-hidden="true"
          style={{
            height: 1,
            margin: 'clamp(18px, 2.6vh, 28px) 0',
            background: `linear-gradient(90deg, transparent, rgba(${GOLD_RGB},0.58), transparent)`,
          }}
        />
        <div style={{ display: 'grid', gap: 13 }}>
          {questionItems.map(item => (
            <div
              key={item}
              data-s09-question
              style={{
                color: 'rgba(255,255,255,0.74)',
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9rem, 1.22vw, 1.38rem)',
                letterSpacing: '0.04em',
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </aside>
  )
}

function BottomQuote() {
  return (
    <blockquote
      data-s09-quote
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 'clamp(2.3rem, 4vh, 4rem)',
        transform: 'translateX(-50%)',
        width: 'min(66vw, 960px)',
        margin: 0,
        zIndex: 7,
        textAlign: 'center',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          height: 1,
          marginBottom: 20,
          background: `linear-gradient(90deg, transparent, rgba(${GOLD_RGB},0.52), transparent)`,
        }}
      />
      <p
        style={{
          margin: 0,
          color: 'rgba(255,255,255,0.76)',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(0.95rem, 1.35vw, 1.56rem)',
          lineHeight: 1.55,
          letterSpacing: '0.11em',
          textTransform: 'uppercase',
        }}
      >
        AI will not replace developers.<br />
        Developers who <span style={{ color: 'var(--gold-400)' }}>build AI</span><br />
        will replace<br />
        developers who don't.
      </p>
    </blockquote>
  )
}

export function Slide09QnA({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide09(containerRef.current)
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
        background: `radial-gradient(ellipse at 47% 48%, rgba(${ACCENT_RGB},0.16) 0%, rgba(3,3,3,0) 58%), #030303`,
        color: '#fff',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.035), transparent 20%, transparent 78%, rgba(${GOLD_RGB},0.03))`,
          pointerEvents: 'none',
        }}
      />
      <LeftIntro />
      <TeammateOrb />
      <RightPrompt />
      <BottomQuote />
    </div>
  )
}
