/**
 * Slide 05 - Agent
 * Thin composition layer only. All GSAP logic lives in effects/slide05.ts.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { animateSlide05 } from '../effects/slide05'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'

const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'

const chromeTitle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(3rem, 8.2vw, 9.2rem)',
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
  filter: `drop-shadow(0 0 26px rgba(${GOLD_RGB},0.16))`,
}

const glass: CSSProperties = {
  background: `linear-gradient(180deg, rgba(18,14,6,0.70), rgba(4,4,4,0.84))`,
  border: `1px solid rgba(${ACCENT_RGB},0.42)`,
  boxShadow: `0 0 30px rgba(${GOLD_RGB},0.14), inset 0 0 18px rgba(${GOLD_RGB},0.045)`,
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
}

const tools = [
  { name: 'Browser', icon: 'browser', x: 50, y: 29 },
  { name: 'Terminal', icon: 'terminal', x: 65, y: 47 },
  { name: 'GitHub', icon: 'github', x: 61, y: 70 },
  { name: 'Files', icon: 'files', x: 39, y: 70 },
  { name: 'Database', icon: 'database', x: 35, y: 47 },
]

const activities = [
  'Read repository',
  'Analyze architecture',
  'Check coding standards',
  'Review changed files',
  'Generate suggestions',
]

const agentSettings = [
  { label: 'Mode', value: 'Agent' },
  { label: 'Instructions', value: 'copilot-instructions.md' },
  { label: 'Tools', value: 'Files · Search · Terminal · Git' },
]

function SvgWrap({ children }: { children: ReactNode }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function ToolIcon({ type }: { type: string }) {
  const icons: Record<string, ReactNode> = {
    browser: (
      <SvgWrap>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15 15 0 0 1 0 20" />
        <path d="M12 2a15 15 0 0 0 0 20" />
      </SvgWrap>
    ),
    terminal: (
      <SvgWrap>
        <path d="m4 7 5 5-5 5" />
        <path d="M12 17h8" />
      </SvgWrap>
    ),
    github: (
      <SvgWrap>
        <path d="M9 19c-4 1.5-4-2-5-2.5" />
        <path d="M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6A4.6 4.6 0 0 0 18.7 7a4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 3.5 5.6 3.8 5.6 3.8A4.2 4.2 0 0 0 5.5 7 4.6 4.6 0 0 0 4.2 10.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.6 2V22" />
      </SvgWrap>
    ),
    files: (
      <SvgWrap>
        <path d="M15 2H6a2 2 0 0 0-2 2v13" />
        <path d="M8 6h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
        <path d="M10 12h6" />
        <path d="M10 16h5" />
      </SvgWrap>
    ),
    database: (
      <SvgWrap>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
      </SvgWrap>
    ),
  }

  return icons[type]
}

function FlowComparison() {
  return (
    <section
      data-s05-compare
      style={{
        position: 'absolute',
        left: 'clamp(2.5rem, 5vw, 6rem)',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 'clamp(170px, 15vw, 250px)',
        display: 'grid',
        gap: 'clamp(18px, 2.3vh, 28px)',
        zIndex: 4,
      }}
    >
      <div style={{ display: 'grid', gap: 10, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.78rem, 0.92vw, 1rem)', color: 'rgba(255,255,255,0.46)', letterSpacing: '0.18em' }}>
          CHATBOT
        </div>
        <div style={{ color: `rgba(${GOLD_RGB},0.62)`, fontFamily: 'var(--font-display)' }}>↓</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.95rem, 1.15vw, 1.25rem)', color: 'rgba(255,255,255,0.74)', letterSpacing: '0.18em' }}>
          ANSWER
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          height: 1,
          background: `linear-gradient(90deg, transparent, rgba(${GOLD_RGB},0.34), transparent)`,
        }}
      />

      <div style={{ display: 'grid', gap: 9, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.86rem, 1vw, 1.12rem)', color: 'var(--gold-500)', letterSpacing: '0.2em', textShadow: `0 0 24px rgba(${GOLD_RGB},0.28)` }}>
          AGENT
        </div>
        {['THINK', 'PLAN', 'ACT'].map(item => (
          <div key={item} style={{ display: 'grid', gap: 7 }}>
            <div style={{ color: `rgba(${GOLD_RGB},0.62)`, fontFamily: 'var(--font-display)' }}>↓</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.95rem, 1.15vw, 1.25rem)', color: 'rgba(255,255,255,0.86)', letterSpacing: '0.18em' }}>
              {item}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function AgentCore() {
  return (
    <div
      data-s05-agent
      style={{
        position: 'absolute',
        left: '50%',
        top: '51%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(220px, 24vw, 385px)',
        aspectRatio: '1',
        borderRadius: '50%',
        zIndex: 3,
      }}
    >
      <div
        data-s05-rings
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-15%',
          borderRadius: '50%',
          border: `1px solid rgba(${GOLD_RGB},0.24)`,
          boxShadow: `0 0 70px rgba(${GOLD_RGB},0.12), inset 0 0 60px rgba(${GOLD_RGB},0.06)`,
        }}
      />
      <div
        data-s05-rings-reverse
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '3%',
          borderRadius: '50%',
          border: `1px solid rgba(${ACCENT_RGB},0.34)`,
          transform: 'rotateX(68deg)',
          boxShadow: `0 0 42px rgba(${GOLD_RGB},0.18)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-28%',
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(${GOLD_RGB},0.32), rgba(${GOLD_RGB},0.08) 36%, transparent 66%)`,
          filter: 'blur(24px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: '13%',
          borderRadius: '50%',
          background: `radial-gradient(circle at 46% 40%, rgba(255,255,255,0.22), rgba(${GOLD_RGB},0.38) 24%, rgba(${ACCENT_RGB},0.16) 48%, rgba(0,0,0,0.84) 76%)`,
          border: `1px solid rgba(${GOLD_RGB},0.56)`,
          boxShadow: `0 0 72px rgba(${GOLD_RGB},0.36), inset 0 0 42px rgba(${GOLD_RGB},0.20)`,
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '17%',
            borderRadius: '50%',
            background:
              `linear-gradient(140deg, transparent 0 31%, rgba(${GOLD_RGB},0.28) 32% 34%, transparent 35% 100%),
               linear-gradient(35deg, transparent 0 42%, rgba(255,255,255,0.15) 43% 45%, transparent 46% 100%)`,
            opacity: 0.86,
          }}
        />
        <div
          style={{
            position: 'relative',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.25rem, 2vw, 2.45rem)',
            color: 'rgba(255,255,255,0.92)',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            textShadow: `0 0 28px rgba(${GOLD_RGB},0.55)`,
          }}
        >
          AI
        </div>
      </div>
    </div>
  )
}

export function Slide05AgentBuild({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide05(containerRef.current)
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
        background: `radial-gradient(ellipse at 50% 50%, rgba(${ACCENT_RGB},0.13) 0%, rgba(3,3,3,0) 60%), #030303`,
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
        data-s05-title
        style={{
          position: 'absolute',
          top: 'clamp(1.5rem, 2.8vh, 2.7rem)',
          left: 0,
          right: 0,
          zIndex: 8,
          textAlign: 'center',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', overflow: 'hidden' }}>
          <h1 style={{ ...chromeTitle, margin: 0 }}>Agent</h1>
          <div
            data-s05-title-sweep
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
          data-s05-subtitle
          style={{
            margin: 'clamp(0.55rem, 1vh, 0.9rem) 0 0',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.95rem, 1.25vw, 1.35rem)',
            color: 'rgba(255,255,255,0.68)',
            letterSpacing: '0.12em',
            lineHeight: 1.6,
          }}
        >
          AI that can <span style={{ color: 'var(--gold-400)' }}>Think.</span>&nbsp;&nbsp;
          <span style={{ color: 'var(--gold-400)' }}>Plan.</span>&nbsp;&nbsp;
          <span style={{ color: 'var(--gold-400)' }}>Act.</span>
        </p>
      </header>

      <FlowComparison />

      <main
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
        }}
      >
        <AgentCore />

        {tools.map(tool => (
          <div
            key={tool.name}
            data-s05-tool
            style={{
              ...glass,
              position: 'absolute',
              left: `${tool.x}%`,
              top: `${tool.y}%`,
              transform: 'translate(-50%, -50%)',
              width: 'clamp(150px, 12vw, 205px)',
              minHeight: 'clamp(56px, 5vw, 72px)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '12px 14px',
              zIndex: 5,
            }}
          >
            <span style={{ color: 'var(--gold-500)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <ToolIcon type={tool.icon} />
            </span>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(0.66rem, 0.78vw, 0.86rem)',
                color: 'rgba(255,255,255,0.78)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {tool.name}
            </span>
          </div>
        ))}

        <svg
          data-s05-lines
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}
        >
          {tools.map(tool => (
            <line
              key={tool.name}
              data-s05-energy-line
              x1="50"
              y1="51"
              x2={tool.x}
              y2={tool.y}
              stroke={`rgba(${GOLD_RGB},0.34)`}
              strokeWidth="0.08"
              strokeDasharray="0.7 0.9"
            />
          ))}
        </svg>

        <section
          data-s05-vscode-panel
          style={{
            ...glass,
            position: 'absolute',
            right: 'clamp(2.4rem, 4.4vw, 5.4rem)',
            top: '49%',
            transform: 'translateY(-50%)',
            width: 'clamp(235px, 22vw, 345px)',
            borderRadius: 10,
            overflow: 'hidden',
            zIndex: 6,
          }}
        >
          <div
            style={{
              height: 34,
              borderBottom: `1px solid rgba(${ACCENT_RGB},0.30)`,
              background: `rgba(${GOLD_RGB},0.045)`,
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '0 14px',
            }}
          >
            {[0, 1, 2].map(dot => (
              <span
                key={dot}
                aria-hidden="true"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: dot === 0 ? 'var(--gold-500)' : `rgba(${GOLD_RGB},0.24)`,
                  boxShadow: dot === 0 ? `0 0 12px rgba(${GOLD_RGB},0.35)` : undefined,
                }}
              />
            ))}
            <span
              style={{
                marginLeft: 8,
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(0.58rem, 0.68vw, 0.72rem)',
                color: 'rgba(255,255,255,0.44)',
                letterSpacing: '0.12em',
              }}
            >
              VSCode · Copilot
            </span>
          </div>

          <div style={{ padding: 'clamp(16px, 1.6vw, 22px)', display: 'grid', gap: 14 }}>
            <div data-s05-agent-setting>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(0.72rem, 0.84vw, 0.92rem)',
                  color: `rgba(${GOLD_RGB},0.70)`,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: 7,
                }}
              >
                Custom Agent
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.05rem, 1.45vw, 1.6rem)',
                  color: 'rgba(255,255,255,0.90)',
                  letterSpacing: '0.08em',
                  lineHeight: 1.18,
                  textTransform: 'uppercase',
                }}
              >
                Code Review Agent
              </div>
            </div>

            <div style={{ display: 'grid', gap: 9 }}>
              {agentSettings.map(setting => (
                <div
                  key={setting.label}
                  data-s05-agent-setting
                  style={{
                    border: `1px solid rgba(${ACCENT_RGB},0.26)`,
                    borderRadius: 7,
                    background: `rgba(${GOLD_RGB},0.045)`,
                    padding: '10px 11px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'clamp(0.55rem, 0.64vw, 0.68rem)',
                      color: 'rgba(255,255,255,0.38)',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    {setting.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'clamp(0.72rem, 0.82vw, 0.9rem)',
                      color: setting.label === 'Mode' ? 'var(--gold-400)' : 'rgba(255,255,255,0.76)',
                      lineHeight: 1.35,
                    }}
                  >
                    {setting.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              data-s05-agent-setting
              style={{
                borderTop: `1px solid rgba(${ACCENT_RGB},0.30)`,
                paddingTop: 13,
                display: 'grid',
                gap: 8,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.56rem, 0.66vw, 0.7rem)',
                  color: 'rgba(255,255,255,0.38)',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                }}
              >
                User request
              </div>
              <div
                style={{
                  borderRadius: 7,
                  background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.12), rgba(${GOLD_RGB},0.045))`,
                  border: `1px solid rgba(${GOLD_RGB},0.30)`,
                  padding: '10px 12px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.78rem, 0.92vw, 1rem)',
                  color: 'rgba(255,255,255,0.84)',
                  lineHeight: 1.35,
                }}
              >
                Review my code.
              </div>
            </div>
          </div>
        </section>

        <section
          data-s05-activities
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 'clamp(7.6rem, 12vh, 9.2rem)',
            transform: 'translateX(-50%)',
            width: 'min(74vw, 980px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            gap: 'clamp(10px, 1.2vw, 16px)',
            zIndex: 7,
          }}
        >
          {activities.map(item => (
            <div
              key={item}
              data-s05-activity
              style={{
                ...glass,
                borderRadius: 8,
                minHeight: 64,
                padding: '12px 13px',
                display: 'flex',
                alignItems: 'center',
                gap: 9,
              }}
            >
              <span style={{ color: 'var(--gold-500)', fontWeight: 800, flexShrink: 0 }}>✓</span>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.66rem, 0.76vw, 0.86rem)',
                  color: 'rgba(255,255,255,0.72)',
                  lineHeight: 1.28,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </section>
      </main>

      <p
        data-s05-bottom
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 'clamp(4.1rem, 6.4vh, 5.4rem)',
          zIndex: 8,
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.35vw, 1.5rem)',
          color: 'rgba(255,255,255,0.70)',
          letterSpacing: '0.05em',
          lineHeight: 1.45,
        }}
      >
        AI no longer just answers.{' '}
        <span style={{ color: 'var(--gold-400)', fontWeight: 700, textShadow: `0 0 24px rgba(${GOLD_RGB},0.30)` }}>
          AI starts working.
        </span>
      </p>
    </div>
  )
}
