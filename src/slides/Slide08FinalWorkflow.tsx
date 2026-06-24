/**
 * Slide 08 - Final Workflow
 * Composition only. GSAP animation logic lives in effects/slide08.ts.
 */
import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { GOLD_GRADIENT } from '../components/MirrorChromeTitle'
import { animateSlide08 } from '../effects/slide08'

const GOLD_RGB = '247,183,46'
const ACCENT_RGB = '215,141,14'

type StepIcon = 'prompt' | 'file' | 'instruction' | 'agent' | 'mcp' | 'teammate'

const timelineSteps: Array<{ label: string; icon: StepIcon; final?: boolean }> = [
  { label: 'Prompt', icon: 'prompt' },
  { label: 'Prompt Files', icon: 'file' },
  { label: 'Instructions', icon: 'instruction' },
  { label: 'Agent', icon: 'agent' },
  { label: 'MCP', icon: 'mcp' },
  { label: 'AI Teammate', icon: 'teammate', final: true },
]

type MiniIconName =
  | 'shield'
  | 'doc'
  | 'tools'
  | 'world'
  | 'bolt'
  | 'gear'
  | 'agent'
  | 'download'
  | 'network'
  | 'check'
  | 'bulb'
  | 'warning'
  | 'star'
  | 'arrow'

const capabilities: Array<{ icon: MiniIconName; title: string; detail: string }> = [
  { icon: 'shield', title: 'Understand your standards', detail: 'Follows your instructions and best practices' },
  { icon: 'doc', title: 'Reuse prompts', detail: 'Consistent, reusable, and efficient' },
  { icon: 'tools', title: 'Use external tools', detail: 'Connects to the right tools via MCP' },
  { icon: 'world', title: 'Access real-time knowledge', detail: 'Gets up-to-date information instantly' },
  { icon: 'bolt', title: 'Work autonomously', detail: 'Plans, executes, and delivers results' },
]

const exampleSteps: Array<{ icon: MiniIconName; title: string; detail: string }> = [
  { icon: 'doc', title: 'Use Prompt Files', detail: 'Select the right prompt template' },
  { icon: 'gear', title: 'Apply Instructions', detail: 'Apply rules, tone, and structure' },
  { icon: 'agent', title: 'Call Analyst Agent', detail: 'Reason and break down the task' },
  { icon: 'download', title: 'Use MarkItDown', detail: 'Convert documents to clean markdown' },
  { icon: 'network', title: 'Search Microsoft Learn', detail: 'Get real-time knowledge via MCP' },
  { icon: 'doc', title: 'Analyze & Summarize', detail: 'Extract insights and key points' },
  { icon: 'check', title: 'Generate Recommendations', detail: 'Deliver clear, actionable output' },
]

const deliverResults: Array<{ icon: MiniIconName; title: string }> = [
  { icon: 'doc', title: 'Executive Summary' },
  { icon: 'bulb', title: 'Key Insights' },
  { icon: 'warning', title: 'Risks & Opportunities' },
  { icon: 'star', title: 'Recommendations' },
  { icon: 'arrow', title: 'Next Steps' },
]

const chromeTitle: CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(2.9rem, 6.9vw, 7.5rem)',
  fontWeight: 800,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  lineHeight: 0.92,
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

const panelBase: CSSProperties = {
  ...glass,
  borderRadius: 10,
  padding: 'clamp(16px, 1.35vw, 22px)',
}

function monoLabel(color = 'rgba(255,255,255,0.42)'): CSSProperties {
  return {
    fontFamily: 'var(--font-mono)',
    fontSize: 'clamp(0.54rem, 0.64vw, 0.72rem)',
    color,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
  }
}

function displayText(size: string, color = 'rgba(255,255,255,0.86)'): CSSProperties {
  return {
    fontFamily: 'var(--font-display)',
    fontSize: size,
    color,
    letterSpacing: '0.13em',
    textTransform: 'uppercase',
    lineHeight: 1.25,
  }
}

function Icon({ name }: { name: StepIcon }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 26, height: 26 }}>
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
          <path {...common} d="m17.8 17.8-1.4-1.4" />
          <path {...common} d="m7.6 7.6-1.4-1.4" />
        </>
      )}
      {name === 'agent' && (
        <>
          <circle {...common} cx="12" cy="12" r="6.5" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" opacity="0.55" />
          <path {...common} d="M12 2.8v2.1" />
          <path {...common} d="M12 19.1v2.1" />
          <path {...common} d="M2.8 12h2.1" />
          <path {...common} d="M19.1 12h2.1" />
        </>
      )}
      {name === 'mcp' && (
        <>
          <circle {...common} cx="12" cy="12" r="3.8" />
          <circle cx="5.4" cy="7" r="1.8" fill="currentColor" opacity="0.55" />
          <circle cx="18.6" cy="7" r="1.8" fill="currentColor" opacity="0.55" />
          <circle cx="12" cy="19" r="1.8" fill="currentColor" opacity="0.55" />
          <path {...common} d="M8.5 9 6.8 8" />
          <path {...common} d="m15.5 9 1.7-1" />
          <path {...common} d="M12 15.8V17" />
        </>
      )}
      {name === 'teammate' && (
        <>
          <circle {...common} cx="12" cy="8.2" r="3.5" />
          <path {...common} d="M5.4 20c.8-4 3.2-6 6.6-6s5.8 2 6.6 6" />
          <path {...common} d="M18.4 6.3c1.6.5 2.6 1.8 2.6 3.4" />
          <path {...common} d="M5.6 6.3C4 6.8 3 8.1 3 9.7" />
        </>
      )}
    </svg>
  )
}

function MiniIcon({ name }: { name: MiniIconName }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 20, height: 20 }}>
      {name === 'shield' && (
        <>
          <path {...common} d="M12 3.5 18.5 6v5.2c0 4-2.4 7.2-6.5 9.3-4.1-2.1-6.5-5.3-6.5-9.3V6z" />
          <path {...common} d="m9 12 2 2 4-5" />
        </>
      )}
      {name === 'doc' && (
        <>
          <path {...common} d="M7 3.5h7l3 3v14H7z" />
          <path {...common} d="M14 3.5v3h3" />
          <path {...common} d="M9.5 12h5" />
          <path {...common} d="M9.5 15.5h4" />
        </>
      )}
      {name === 'tools' && (
        <>
          <path {...common} d="m14.7 6.2 3.1 3.1" />
          <path {...common} d="M5 19 16.6 7.4" />
          <path {...common} d="m7.4 4.6 2 2" />
          <path {...common} d="m4.8 7.2 2-2 2.8 2.8-2 2z" />
          <path {...common} d="m16 14 3.2 3.2" />
          <path {...common} d="m15.2 20 4.8-4.8" />
        </>
      )}
      {name === 'world' && (
        <>
          <circle {...common} cx="12" cy="12" r="8" />
          <path {...common} d="M4 12h16" />
          <path {...common} d="M12 4c2.2 2.3 3.2 5 3.2 8S14.2 17.7 12 20" />
          <path {...common} d="M12 4c-2.2 2.3-3.2 5-3.2 8S9.8 17.7 12 20" />
        </>
      )}
      {name === 'bolt' && <path {...common} d="m13 3-7 10h5l-1 8 8-11h-5z" />}
      {name === 'gear' && (
        <>
          <circle {...common} cx="12" cy="12" r="3.2" />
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
      {name === 'download' && (
        <>
          <path {...common} d="M12 4v10" />
          <path {...common} d="m8 10 4 4 4-4" />
          <path {...common} d="M5 16v4h14v-4" />
        </>
      )}
      {name === 'network' && (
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
      {name === 'check' && <path {...common} d="M5 12.5 10 17l9-10" />}
      {name === 'bulb' && (
        <>
          <path {...common} d="M9 18h6" />
          <path {...common} d="M10 21h4" />
          <path {...common} d="M8 11a4 4 0 1 1 8 0c0 2-1.2 2.8-2 4H10c-.8-1.2-2-2-2-4z" />
        </>
      )}
      {name === 'warning' && (
        <>
          <path {...common} d="M12 4 21 20H3z" />
          <path {...common} d="M12 9v4" />
          <path {...common} d="M12 17h.1" />
        </>
      )}
      {name === 'star' && <path {...common} d="m12 4 2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.6L7.2 19l.9-5.4-3.9-3.8 5.4-.8z" />}
      {name === 'arrow' && (
        <>
          <path {...common} d="M5 12h13" />
          <path {...common} d="m14 8 4 4-4 4" />
        </>
      )}
    </svg>
  )
}

function Node({ label, icon, final }: { label: string; icon: StepIcon; final?: boolean }) {
  const size = final ? 'clamp(104px, 8.5vw, 142px)' : 'clamp(78px, 6.2vw, 106px)'

  return (
    <div data-s08-node style={{ display: 'grid', justifyItems: 'center', gap: 12, zIndex: 3 }}>
      <div
        data-s08-final-node={final ? true : undefined}
        style={{
          ...glass,
          width: size,
          aspectRatio: '1',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          color: final ? 'rgba(12,8,2,0.92)' : 'var(--gold-500)',
          background: final
            ? `radial-gradient(circle at 34% 24%, #fff 0%, var(--gold-400) 15%, var(--gold-500) 38%, var(--gold-700) 67%, #211100 100%)`
            : `radial-gradient(circle at 50% 45%, rgba(${GOLD_RGB},0.22), rgba(${ACCENT_RGB},0.10) 46%, rgba(3,3,3,0.86) 100%)`,
          boxShadow: final
            ? `0 0 90px rgba(${GOLD_RGB},0.42), inset 0 0 26px rgba(255,255,255,0.20)`
            : `0 0 34px rgba(${GOLD_RGB},0.16), inset 0 0 20px rgba(${GOLD_RGB},0.07)`,
        }}
      >
        <Icon name={icon} />
      </div>
      <div
        style={{
          ...displayText(final ? 'clamp(0.66rem, 0.78vw, 0.9rem)' : 'clamp(0.56rem, 0.68vw, 0.76rem)', final ? 'var(--gold-400)' : 'rgba(255,255,255,0.72)'),
          textAlign: 'center',
          maxWidth: final ? 142 : 116,
        }}
      >
        {label}
      </div>
    </div>
  )
}

function Connector() {
  return (
    <div
      data-s08-line
      aria-hidden="true"
      style={{
        position: 'relative',
        alignSelf: 'center',
        height: 18,
        minWidth: 34,
        transformOrigin: 'left center',
        zIndex: 2,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 9,
          top: '50%',
          height: 2,
          transform: 'translateY(-50%)',
          borderRadius: 999,
          background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.28), rgba(${GOLD_RGB},0.94))`,
          boxShadow: `0 0 12px rgba(${GOLD_RGB},0.42)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: '50%',
          width: 0,
          height: 0,
          transform: 'translateY(-50%)',
          borderTop: '6px solid transparent',
          borderBottom: '6px solid transparent',
          borderLeft: `10px solid rgba(${GOLD_RGB},0.94)`,
          filter: `drop-shadow(0 0 7px rgba(${GOLD_RGB},0.48))`,
        }}
      />
    </div>
  )
}

function Timeline() {
  return (
    <section
      aria-label="Final workflow timeline"
      style={{
        position: 'absolute',
        left: '50%',
        top: 'calc(38% - 50px)',
        transform: 'translate(-50%, -50%)',
        width: 'min(88vw, 1280px)',
        zIndex: 4,
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns:
            'max-content minmax(34px, 1fr) max-content minmax(34px, 1fr) max-content minmax(34px, 1fr) max-content minmax(34px, 1fr) max-content minmax(34px, 1fr) max-content',
          alignItems: 'center',
          gap: 'clamp(8px, 0.8vw, 16px)',
          justifyContent: 'center',
        }}
      >
        {timelineSteps.map((step, index) => (
          <Fragment key={step.label}>
            <Node {...step} />
            {index < timelineSteps.length - 1 && <Connector />}
          </Fragment>
        ))}
      </div>
    </section>
  )
}

function IconBadge({ icon, small = false }: { icon: MiniIconName; small?: boolean }) {
  return (
    <span
      style={{
        width: small ? 31 : 48,
        height: small ? 31 : 48,
        borderRadius: '50%',
        border: `1px solid rgba(${GOLD_RGB},0.36)`,
        background: `radial-gradient(circle, rgba(${GOLD_RGB},0.18), rgba(${GOLD_RGB},0.04) 62%, rgba(0,0,0,0.22) 100%)`,
        boxShadow: `0 0 18px rgba(${GOLD_RGB},0.18), inset 0 0 12px rgba(${GOLD_RGB},0.06)`,
        color: 'var(--gold-500)',
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0,
      }}
    >
      <MiniIcon name={icon} />
    </span>
  )
}

function InfoList({
  items,
  attr,
}: {
  items: Array<{ icon: MiniIconName; title: string; detail: string }>
  attr: 'capability' | 'example'
}) {
  return (
    <div style={{ display: 'grid', gap: attr === 'example' ? 7 : 16 }}>
      {items.map((item, index) => (
        <div
          key={item.title}
          data-s08-capability={attr === 'capability' ? true : undefined}
          data-s08-example-step={attr === 'example' ? true : undefined}
          style={{
            display: 'grid',
            gridTemplateColumns: attr === 'example' ? '30px 32px 1fr' : '52px 1fr',
            alignItems: 'center',
            gap: attr === 'example' ? 9 : 13,
          }}
        >
          {attr === 'example' && (
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                border: `1px solid rgba(${GOLD_RGB},0.56)`,
                background: `rgba(${GOLD_RGB},0.10)`,
                boxShadow: `0 0 14px rgba(${GOLD_RGB},0.30)`,
                color: 'var(--gold-400)',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
              }}
            >
              {index + 1}
            </span>
          )}
          <IconBadge icon={item.icon} small={attr === 'example'} />
          <span>
            <span
              style={{
                display: 'block',
                color: 'rgba(255,255,255,0.88)',
                fontFamily: 'var(--font-body)',
                fontSize: attr === 'example' ? 'clamp(0.66rem, 0.75vw, 0.86rem)' : 'clamp(0.76rem, 0.88vw, 0.98rem)',
                fontWeight: 650,
                lineHeight: 1.18,
              }}
            >
              {item.title}
            </span>
            <span
              style={{
                display: 'block',
                marginTop: 3,
                color: 'rgba(255,255,255,0.48)',
                fontFamily: 'var(--font-body)',
                fontSize: attr === 'example' ? 'clamp(0.54rem, 0.62vw, 0.7rem)' : 'clamp(0.58rem, 0.68vw, 0.76rem)',
                lineHeight: 1.22,
              }}
            >
              {item.detail}
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}

function ResultPanel() {
  return (
    <section
      data-s08-deliver
      style={{
        ...panelBase,
        display: 'grid',
        gap: 10,
        minWidth: 0,
      }}
    >
      <div style={{ display: 'grid', justifyItems: 'center', gap: 8, marginBottom: 4 }}>
        <IconBadge icon="check" />
        <div style={{ ...displayText('clamp(0.66rem, 0.78vw, 0.88rem)', 'var(--gold-400)'), textAlign: 'center' }}>
          Deliver Result
        </div>
        <div
          style={{
            color: 'rgba(255,255,255,0.58)',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.6rem, 0.7vw, 0.78rem)',
            textAlign: 'center',
            lineHeight: 1.3,
          }}
        >
          High-quality, consistent, and trusted
        </div>
      </div>
      {deliverResults.map(item => (
        <div
          key={item.title}
          data-s08-result
          style={{
            display: 'grid',
            gridTemplateColumns: '24px 1fr',
            alignItems: 'center',
            gap: 10,
            minHeight: 32,
            borderRadius: 6,
            border: `1px solid rgba(${ACCENT_RGB},0.24)`,
            background: `rgba(${GOLD_RGB},0.045)`,
            padding: '6px 10px',
            color: 'rgba(255,255,255,0.76)',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.6rem, 0.69vw, 0.78rem)',
          }}
        >
          <span style={{ color: 'var(--gold-500)', display: 'grid', placeItems: 'center' }}>
            <MiniIcon name={item.icon} />
          </span>
          {item.title}
        </div>
      ))}
    </section>
  )
}

function WorkflowShowcase() {
  return (
    <section
      data-s08-showcase
      style={{
        ...glass,
        position: 'absolute',
        left: '50%',
        top: '64%',
        transform: 'translate(-50%, -50%)',
        width: 'min(94vw, 1440px)',
        height: 'clamp(295px, 36vh, 390px)',
        borderRadius: 12,
        padding: 'clamp(22px, 2vw, 32px) clamp(26px, 2.4vw, 42px)',
        zIndex: 5,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 'calc(50% + 30px)',
          top: 12,
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ width: 74, height: 1, background: `linear-gradient(90deg, transparent, rgba(${GOLD_RGB},0.38))` }} />
        <span style={{ ...displayText('clamp(0.58rem, 0.72vw, 0.82rem)', 'var(--gold-400)') }}>
          What your AI teammate can do
        </span>
        <span style={{ width: 74, height: 1, background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.38), transparent)` }} />
      </div>

      <div
        style={{
          height: '100%',
          display: 'grid',
          gridTemplateColumns: 'minmax(290px, 1.08fr) minmax(330px, 1fr) 44px minmax(285px, 0.98fr)',
          alignItems: 'stretch',
          gap: 'clamp(18px, 2.2vw, 42px)',
          paddingTop: 22,
        }}
      >
        <section data-s08-capabilities style={{ ...panelBase, minWidth: 0 }}>
          <InfoList items={capabilities} attr="capability" />
        </section>

        <section data-s08-example style={{ ...panelBase, minWidth: 0 }}>
          <div style={{ ...monoLabel('var(--gold-400)'), marginBottom: 12 }}>
            Example: Analyze my proposal package
          </div>
          <InfoList items={exampleSteps} attr="example" />
        </section>

        <div
          data-s08-flow-arrow
          aria-hidden="true"
          style={{
            alignSelf: 'center',
            justifySelf: 'center',
            color: 'var(--gold-500)',
            fontFamily: 'var(--font-display)',
            fontSize: '1.7rem',
            textShadow: `0 0 18px rgba(${GOLD_RGB},0.36)`,
          }}
        >
          →
        </div>

        <ResultPanel />
      </div>
    </section>
  )
}

export function Slide08FinalWorkflow({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide08(containerRef.current)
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
        background: `radial-gradient(ellipse at 50% 42%, rgba(${ACCENT_RGB},0.14) 0%, rgba(3,3,3,0) 62%), #030303`,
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
        data-s08-title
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
          <h1 style={{ ...chromeTitle, margin: 0 }}>Final Workflow</h1>
          <div
            data-s08-title-sweep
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
          data-s08-subtitle
          style={{
            margin: 'clamp(0.35rem, 0.7vh, 0.65rem) 0 0',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.92rem, 1.18vw, 1.28rem)',
            color: 'rgba(255,255,255,0.68)',
            letterSpacing: '0.12em',
            lineHeight: 1.55,
          }}
        >
          Build your own <span style={{ color: 'var(--gold-400)' }}>AI Teammate.</span>
        </p>
      </header>

      <Timeline />
      <WorkflowShowcase />

      {/* <p
        data-s08-bottom
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 'clamp(1.5rem, 3vh, 2.6rem)',
          transform: 'translateX(-50%)',
          width: 'min(82vw, 1120px)',
          zIndex: 9,
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(0.92rem, 1.28vw, 1.42rem)',
          color: 'rgba(255,255,255,0.76)',
          letterSpacing: '0.09em',
          lineHeight: 1.55,
          textTransform: 'uppercase',
        }}
      >
        AI will not replace developers. Developers who{' '}
        <span style={{ color: 'var(--gold-400)', textShadow: `0 0 24px rgba(${GOLD_RGB},0.30)` }}>
          build AI
        </span>{' '}
        will replace developers who don't.
      </p> */}
    </div>
  )
}
