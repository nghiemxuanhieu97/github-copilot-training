/**
 * Slide 07 - MCP
 * Composition only. GSAP animation logic lives in effects/slide07.ts.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'
import { animateSlide07 } from '../effects/slide07'

const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'

type ToolName = 'learn' | 'github' | 'files' | 'database' | 'browser' | 'jira'

const tools: Array<{ label: string; icon: ToolName; x: number; y: number }> = [
  { label: 'Microsoft Learn', icon: 'learn', x: 50, y: 16 },
  { label: 'GitHub', icon: 'github', x: 77, y: 34 },
  { label: 'Files', icon: 'files', x: 76, y: 67 },
  { label: 'Database', icon: 'database', x: 50, y: 84 },
  { label: 'Browser', icon: 'browser', x: 24, y: 67 },
  { label: 'Jira', icon: 'jira', x: 23, y: 34 },
]

const checklist = [
  'Search Microsoft Learn',
  'Find GitHub Copilot docs',
  'Extract latest information',
  'Return trusted answer',
]

const chromeTitle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(3.5rem, 8.2vw, 8.6rem)',
  fontWeight: 800,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  lineHeight: 0.88,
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

function ToolIcon({ name }: { name: ToolName }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 22, height: 22 }}>
      {name === 'learn' && (
        <>
          <path {...common} d="M5 6.8c2.7-1 4.7-.7 7 1.1 2.3-1.8 4.3-2.1 7-1.1v10.4c-2.7-1-4.7-.7-7 1.1-2.3-1.8-4.3-2.1-7-1.1z" />
          <path {...common} d="M12 7.9v10.4" />
        </>
      )}
      {name === 'github' && (
        <>
          <path {...common} d="M9 19.2c-4.1 1-4.1-2-5.8-2.4" />
          <path {...common} d="M15 21v-3.2c0-.9-.3-1.5-.9-1.9 3-.3 6.1-1.4 6.1-6.3 0-1.4-.5-2.6-1.3-3.5.1-.4.5-1.8-.1-3.5 0 0-1.1-.4-3.6 1.3a12.2 12.2 0 0 0-6.4 0C6.3 2.2 5.2 2.6 5.2 2.6c-.6 1.7-.2 3.1-.1 3.5-.8.9-1.3 2.1-1.3 3.5 0 4.9 3.1 6 6.1 6.3-.4.3-.7.8-.8 1.4V21" />
        </>
      )}
      {name === 'files' && (
        <>
          <path {...common} d="M7 3.5h7l3 3v14H7z" />
          <path {...common} d="M14 3.5v3h3" />
          <path {...common} d="M9.5 12h5" />
          <path {...common} d="M9.5 15.5h4" />
        </>
      )}
      {name === 'database' && (
        <>
          <ellipse {...common} cx="12" cy="6" rx="7" ry="3" />
          <path {...common} d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path {...common} d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </>
      )}
      {name === 'browser' && (
        <>
          <rect {...common} x="4" y="5" width="16" height="14" rx="2" />
          <path {...common} d="M4 9h16" />
          <path {...common} d="M8 7h.1" />
          <path {...common} d="M11 7h.1" />
          <path {...common} d="M8 13h8" />
          <path {...common} d="M8 16h5" />
        </>
      )}
      {name === 'jira' && (
        <>
          <path {...common} d="M7.2 4.8h6.1c0 2.2 1.8 4 4 4v6.1c-5.6 0-10.1-4.5-10.1-10.1z" />
          <path {...common} d="M4.8 7.2h6.1c0 2.2 1.8 4 4 4v6.1C9.3 17.3 4.8 12.8 4.8 7.2z" />
        </>
      )}
    </svg>
  )
}

function ToolCard({ label, icon, x, y }: { label: string; icon: ToolName; x: number; y: number }) {
  return (
    <div
      data-s07-tool
      style={{
        ...glass,
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        width: 'clamp(118px, 8.6vw, 162px)',
        minHeight: 68,
        borderRadius: 10,
        display: 'grid',
        gridTemplateColumns: '24px 1fr',
        alignItems: 'center',
        gap: 10,
        padding: '11px 13px',
        color: 'var(--gold-500)',
        zIndex: 5,
      }}
    >
      <ToolIcon name={icon} />
      <span
        style={{
          color: 'rgba(255,255,255,0.82)',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(0.58rem, 0.72vw, 0.82rem)',
          letterSpacing: '0.08em',
          lineHeight: 1.2,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  )
}

function McpHub() {
  return (
    <div
      data-s07-hub
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(170px, 13vw, 230px)',
        aspectRatio: '1',
        borderRadius: '50%',
        border: `1px solid rgba(${GOLD_RGB},0.70)`,
        background: `radial-gradient(circle at 35% 24%, rgba(255,255,255,0.36), rgba(${GOLD_RGB},0.40) 20%, rgba(${ACCENT_RGB},0.24) 54%, rgba(3,3,3,0.95) 100%)`,
        boxShadow: `0 0 86px rgba(${GOLD_RGB},0.32), inset 0 0 42px rgba(${GOLD_RGB},0.16)`,
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        zIndex: 8,
      }}
    >
      <div
        data-s07-hub-sweep
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-22%',
          background: `linear-gradient(110deg, transparent 32%, rgba(255,255,255,0.16) 48%, rgba(${GOLD_RGB},0.36) 50%, transparent 68%)`,
          transform: 'translateX(-130%)',
        }}
      />
      <div style={{ position: 'relative', textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.6rem, 2.4vw, 2.85rem)',
            color: 'rgba(255,255,255,0.96)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            textShadow: `0 0 32px rgba(${GOLD_RGB},0.60)`,
          }}
        >
          MCP
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.56rem, 0.66vw, 0.78rem)',
            color: 'rgba(255,255,255,0.66)',
            letterSpacing: '0.11em',
            lineHeight: 1.35,
            textTransform: 'uppercase',
          }}
        >
          Model Context<br />Protocol
        </div>
      </div>
    </div>
  )
}

function HubStage() {
  return (
    <section
      data-s07-stage
      aria-label="MCP hub connected to external tools"
      style={{
        position: 'absolute',
        left: '50%',
        top: '53%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(510px, 43vw, 720px)',
        height: 'clamp(420px, 55vh, 590px)',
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
        {/* {tools.map(tool => (
          <line
            key={tool.label}
            data-s07-line
            x1="50"
            y1="50"
            x2={tool.x}
            y2={tool.y}
            stroke={`rgba(${GOLD_RGB},0.48)`}
            strokeWidth="0.36"
            strokeLinecap="round"
          />
        ))} */}
      </svg>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(330px, 28vw, 470px)',
          aspectRatio: '1',
          borderRadius: '50%',
          border: `1px solid rgba(${GOLD_RGB},0.10)`,
          boxShadow: `0 0 80px rgba(${GOLD_RGB},0.10)`,
          zIndex: 1,
        }}
      />
      {tools.map(tool => (
        <ToolCard key={tool.label} {...tool} />
      ))}
      <McpHub />
      <div
        data-s07-center-message
        style={{
          ...glass,
          position: 'absolute',
          left: '50%',
          bottom: '-34px',
          transform: 'translateX(-50%)',
          width: 'clamp(180px, 14vw, 250px)',
          borderRadius: 10,
          padding: '12px 16px',
          textAlign: 'center',
          zIndex: 9,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--gold-400)',
            fontSize: 'clamp(1rem, 1.25vw, 1.42rem)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            lineHeight: 1.15,
          }}
        >
          USB-C
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: 'var(--font-body)',
            color: 'rgba(255,255,255,0.68)',
            fontSize: 'clamp(0.64rem, 0.75vw, 0.84rem)',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          for AI
        </div>
      </div>
    </section>
  )
}

function MiniFlow({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: 'grid',
        gap: 6,
        justifyItems: 'center',
        textAlign: 'center',
        fontFamily: 'var(--font-display)',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </div>
  )
}

function LeftMetaphor() {
  return (
    <aside
      data-s07-left
      style={{
        ...glass,
        position: 'absolute',
        left: 'clamp(2.3rem, 4.1vw, 5.2rem)',
        top: '53%',
        transform: 'translateY(-50%)',
        width: 'clamp(205px, 16vw, 278px)',
        borderRadius: 10,
        padding: 'clamp(18px, 1.6vw, 25px)',
        zIndex: 7,
      }}
    >
      <MiniFlow>
        <strong style={{ color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(0.8rem, 0.95vw, 1.02rem)' }}>
          Agent
        </strong>
        <span style={{ color: 'var(--gold-500)', fontSize: '1rem' }}>↓</span>
        <span style={{ color: 'rgba(255,255,255,0.72)', fontSize: 'clamp(0.68rem, 0.8vw, 0.88rem)' }}>
          Think
        </span>
        <span style={{ color: 'rgba(255,255,255,0.40)', fontFamily: 'var(--font-body)', fontSize: 'clamp(0.62rem, 0.74vw, 0.82rem)', letterSpacing: '0.06em', textTransform: 'none' }}>
          but cannot reach
        </span>
      </MiniFlow>

      <div
        style={{
          height: 1,
          margin: '18px 0',
          background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB},0.48), transparent)`,
        }}
      />

      <MiniFlow>
        <strong style={{ color: 'var(--gold-400)', fontSize: 'clamp(0.84rem, 1vw, 1.08rem)' }}>
          MCP
        </strong>
        <span style={{ color: 'var(--gold-500)', fontSize: '1rem' }}>↓</span>
        <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: 'clamp(0.72rem, 0.86vw, 0.94rem)' }}>
          Think
        </span>
        <span style={{ color: 'var(--gold-400)', fontSize: 'clamp(0.72rem, 0.86vw, 0.94rem)' }}>
          +
        </span>
        <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: 'clamp(0.72rem, 0.86vw, 0.94rem)' }}>
          Reach
        </span>
      </MiniFlow>
    </aside>
  )
}

function DemoPanel() {
  return (
    <aside
      data-s07-demo
      style={{
        ...glass,
        position: 'absolute',
        right: 'clamp(2.4rem, 4.3vw, 5.4rem)',
        top: '53%',
        transform: 'translateY(-50%)',
        width: 'clamp(315px, 24vw, 430px)',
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
            fontFamily: 'var(--font-display)',
            color: 'var(--gold-400)',
            fontSize: 'clamp(0.78rem, 0.92vw, 1rem)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Live MCP Demo
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.55rem, 0.66vw, 0.72rem)',
            color: 'rgba(255,255,255,0.42)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          User asks
        </div>
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1vw, 1.1rem)',
            color: 'rgba(255,255,255,0.88)',
            lineHeight: 1.4,
          }}
        >
          What are <span style={{ color: 'var(--gold-400)' }}>Prompt Files</span> in GitHub Copilot?
        </div>
      </div>

      <div style={{ padding: 'clamp(15px, 1.35vw, 22px)', display: 'grid', gap: 12 }}>
        <div
          data-s07-server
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
            MCP Server
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--gold-400)',
              fontSize: 'clamp(0.68rem, 0.78vw, 0.88rem)',
            }}
          >
            microsoft-learn
          </div>
        </div>

        {checklist.map(step => (
          <div
            key={step}
            data-s07-check
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: 'rgba(255,255,255,0.77)',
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

        <div
          data-s07-source
          style={{
            justifySelf: 'start',
            marginTop: 4,
            padding: '6px 10px',
            borderRadius: 999,
            background: `rgba(${GOLD_RGB},0.08)`,
            border: `1px solid rgba(${GOLD_RGB},0.24)`,
            color: 'rgba(255,255,255,0.58)',
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.56rem, 0.66vw, 0.74rem)',
            letterSpacing: '0.08em',
          }}
        >
          learn.microsoft.com
        </div>
      </div>
    </aside>
  )
}

export function Slide07MCPFromScratch({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide07(containerRef.current)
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
        background: `radial-gradient(ellipse at 50% 52%, rgba(${ACCENT_RGB},0.12) 0%, rgba(3,3,3,0) 62%), #030303`,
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
        data-s07-title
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
          <h1 style={{ ...chromeTitle, margin: 0 }}>MCP</h1>
          <div
            data-s07-title-sweep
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
          data-s07-subtitle
          style={{
            margin: 'clamp(0.35rem, 0.7vh, 0.65rem) 0 0',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.92rem, 1.18vw, 1.28rem)',
            color: 'rgba(255,255,255,0.68)',
            letterSpacing: '0.12em',
            lineHeight: 1.55,
          }}
        >
          Connect AI <span style={{ color: 'var(--gold-400)' }}>to the real world.</span>
        </p>
      </header>

      <LeftMetaphor />
      <HubStage />
      <DemoPanel />

      <p
        data-s07-bottom
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 'calc(clamp(1.45rem, 2.8vh, 2.5rem) + 50px)',
          zIndex: 9,
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(0.98rem, 1.35vw, 1.52rem)',
          color: 'rgba(255,255,255,0.70)',
          letterSpacing: '0.16em',
          lineHeight: 1.4,
          textTransform: 'uppercase',
        }}
      >
        With MCP,{' '}
        <span style={{ color: 'var(--gold-400)', textShadow: `0 0 24px rgba(${GOLD_RGB},0.30)` }}>
          agents become connected.
        </span>
      </p>
    </div>
  )
}
