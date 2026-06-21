/**
 * Slide 03 — Prompt Files
 * Hero: .github/prompts/create-readme.prompt.md (real GitHub Copilot example)
 * Layout: hero file card (left) · interaction panel (right)
 * GSAP lives in effects/slide03.ts — nothing animates inline here.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import { animateSlide03 }          from '../effects/slide03'
import { GOLD_GRADIENT }           from '../components/MirrorChromeTitle'

/* ── Brand tokens — matches design-system.md and Slide 01 palette ────────── */
const GOLD_RGB   = '247,183,46'   // #F7B72E — primary gold, for rgba()
const ACCENT_RGB = '215,141,14'   // #D78D0E — accent gold, for rgba()
const PRIMARY    = '#F7B72E'      // solid primary gold
const GLOW       = `rgba(${GOLD_RGB},0.18)`

/* ── Shared styles ──────────────────────────────────────────────────────── */
const chromeTitle: CSSProperties = {
  fontFamily:           'var(--font-display)',
  fontSize:             'clamp(2.4rem, 5.8vw, 6.2rem)',
  fontWeight:           800,
  letterSpacing:        '0.13em',
  textTransform:        'uppercase',
  whiteSpace:           'nowrap',
  background:           GOLD_GRADIENT,
  WebkitBackgroundClip: 'text',
  backgroundClip:       'text',
  WebkitTextFillColor:  'transparent',
  color:                'transparent',
  display:              'block',
}

const glassCard: CSSProperties = {
  background:           `linear-gradient(180deg, rgba(18,14,0,0.72), rgba(4,4,4,0.84))`,
  border:               `1px solid rgba(${ACCENT_RGB},0.44)`,
  boxShadow:            `0 0 36px ${GLOW}, inset 0 0 22px rgba(${GOLD_RGB},0.04)`,
  backdropFilter:       'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
}

const mono: CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize:   'clamp(0.70rem, 0.86vw, 0.92rem)',
  lineHeight: 1.75,
}

/* ── Prompt file content ────────────────────────────────────────────────── */
const YAML_LINES = [
  { text: '---',                                     dim: true  },
  { text: 'mode: agent',                             dim: false },
  { text: 'description: Generate comprehensive',     dim: false },
  { text: '             README files',               dim: false },
  { text: '---',                                     dim: true  },
]

type ContentLine = { text: string; bullet: boolean; heading: boolean }
const CONTENT_LINES: ContentLine[] = [
  { text: 'Create a README for my project.',  bullet: false, heading: false },
  { text: '',                                 bullet: false, heading: false },
  { text: 'Include:',                         bullet: false, heading: true  },
  { text: 'Project overview',                 bullet: true,  heading: false },
  { text: 'Installation',                     bullet: true,  heading: false },
  { text: 'Usage',                            bullet: true,  heading: false },
  { text: 'Features',                         bullet: true,  heading: false },
  { text: 'Configuration',                    bullet: true,  heading: false },
  { text: 'Contributing',                     bullet: true,  heading: false },
  { text: 'License',                          bullet: true,  heading: false },
]

const CHECKS = [
  'README generated',
  'Standardized structure',
  'Reusable by entire team',
]

/* ── Component ─────────────────────────────────────────────────────────── */
export function Slide03PromptFiles({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide03(containerRef.current)
    return () => ctx.revert()
  }, [isActive])

  return (
    <div
      ref={containerRef}
      style={{
        position:   'relative',
        width:      '100%',
        height:     '100vh',
        overflow:   'hidden',
        background: `radial-gradient(ellipse at 50% 46%, rgba(${ACCENT_RGB},0.10) 0%, rgba(3,3,3,0) 58%), #030303`,
        color:      '#fff',
      }}
    >
      {/* Side ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          inset:         0,
          background:    `linear-gradient(90deg, rgba(${GOLD_RGB},0.035), transparent 18%, transparent 82%, rgba(${GOLD_RGB},0.035))`,
          pointerEvents: 'none',
        }}
      />

      {/* ── TITLE ────────────────────────────────────────────────────────── */}
      <header
        style={{
          position:      'absolute',
          top:           '0.1vh',
          left:          0,
          right:         0,
          zIndex:        10,
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           '0.35rem',
        }}
      >
        {/* Outer: no clip — GSAP blur/fade target; marginBottom reserves space for reflection */}
        <div data-s03-title style={{ position: 'relative', display: 'inline-block', marginBottom: 'clamp(0.35rem, 1.35vw, 1.15rem)' }}>
          {/* Inner: clips the sweep */}
          <div style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
            <span style={chromeTitle}>Prompt Files</span>
            <div
              data-s03-sweep
              aria-hidden="true"
              style={{
                position:   'absolute',
                inset:      0,
                background: `linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.14) 48%, rgba(${GOLD_RGB},0.34) 50%, rgba(255,255,255,0.14) 52%, transparent 80%)`,
                transform:  'translateX(-120%)',
                pointerEvents: 'none',
              }}
            />
          </div>
          {/* Reflection — absolute so it doesn't add layout height; sits in the marginBottom gap */}
          <div
            aria-hidden="true"
            style={{
              position:      'absolute',
              top:           'calc(100% - 5em)',
              left:          0,
              right:         0,
              textAlign:     'center',
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                ...chromeTitle,
                lineHeight:       0.94,
                transform:        'scaleY(-1)',
                opacity:          0.50,
                filter:           'blur(0.6px)',
                WebkitMaskImage:  'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 60%)',
                maskImage:        'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 60%)',
              }}
            >
              Prompt Files
            </span>
          </div>
        </div>

        <p
          data-s03-subtitle
          style={{
            fontFamily:    'var(--font-body)',
            fontSize:      'clamp(0.82rem, 1.05vw, 1.08rem)',
            color:         'rgba(255,255,255,0.58)',
            letterSpacing: '0.18em',
            margin:        0,
          }}
        >
          Write once.&nbsp;&nbsp;&nbsp;Reuse forever.
        </p>
      </header>

      {/* ── MAIN STAGE ───────────────────────────────────────────────────── */}
      <main
        style={{
          position:              'absolute',
          top:                   '55%',
          left:                  '50%',
          transform:             'translate(-50%, -50%)',
          width:                 'min(90vw, 1300px)',
          display:               'grid',
          gridTemplateColumns:   '1fr 0.48fr',
          gap:                   'clamp(22px, 3vw, 48px)',
          alignItems:            'start',
          zIndex:                3,
        }}
      >

        {/* ── HERO: Prompt File Card ─────────────────────────────────────── */}
        <div
          data-s03-hero
          style={{ ...glassCard, borderRadius: 12, overflow: 'hidden' }}
        >
          {/* File tab / header */}
          <div
            style={{
              borderBottom: `1px solid rgba(${ACCENT_RGB},0.32)`,
              padding:      'clamp(12px,1.2vw,18px) clamp(18px,1.6vw,26px)',
              background:   `rgba(${GOLD_RGB},0.035)`,
              display:      'flex',
              alignItems:   'flex-start',
              gap:          14,
            }}
          >
            {/* File icon */}
            <div
              style={{
                flexShrink:   0,
                width:        30,
                height:       36,
                borderRadius: 4,
                border:       `1px solid rgba(${GOLD_RGB},0.52)`,
                background:   `linear-gradient(180deg, rgba(${GOLD_RGB},0.10), rgba(0,0,0,0.22))`,
                boxShadow:    `0 0 16px rgba(${GOLD_RGB},0.10)`,
                position:     'relative',
                marginTop:    2,
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position:    'absolute',
                  top:         6,
                  right:       6,
                  width:       8,
                  height:      8,
                  borderTop:   `1px solid rgba(${GOLD_RGB},0.62)`,
                  borderRight: `1px solid rgba(${GOLD_RGB},0.62)`,
                }}
              />
            </div>

            {/* Path + filename */}
            <div>
              <div
                style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      'clamp(0.60rem, 0.70vw, 0.74rem)',
                  color:         `rgba(${GOLD_RGB},0.42)`,
                  letterSpacing: '0.14em',
                  marginBottom:  5,
                }}
              >
                .github/prompts/
              </div>
              <div
                style={{
                  fontFamily:           'var(--font-display)',
                  fontSize:             'clamp(0.88rem, 1.08vw, 1.16rem)',
                  letterSpacing:        '0.05em',
                  background:           GOLD_GRADIENT,
                  WebkitBackgroundClip: 'text',
                  backgroundClip:       'text',
                  WebkitTextFillColor:  'transparent',
                  color:                'transparent',
                  textTransform:        'lowercase',
                }}
              >
                create-readme.prompt.md
              </div>
            </div>
          </div>

          {/* File content */}
          <div style={{ padding: 'clamp(16px,1.5vw,22px) clamp(18px,1.6vw,26px)' }}>

            {/* YAML frontmatter */}
            <div
              data-s03-yaml
              style={{
                ...mono,
                marginBottom: 'clamp(14px,1.3vw,18px)',
                padding:      'clamp(10px,1vw,14px) clamp(12px,1.2vw,16px)',
                background:   `rgba(${GOLD_RGB},0.04)`,
                border:       `1px solid rgba(${ACCENT_RGB},0.20)`,
                borderRadius: 6,
              }}
            >
              {YAML_LINES.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color: line.dim
                      ? `rgba(${GOLD_RGB},0.42)`
                      : `rgba(${GOLD_RGB},0.78)`,
                    minHeight: '1.75em',
                  }}
                >
                  {line.text}
                </div>
              ))}
            </div>

            {/* Prompt body */}
            <div style={{ ...mono }}>
              {CONTENT_LINES.map((line, i) => (
                <div
                  key={i}
                  data-s03-content-line
                  style={{
                    display:     'flex',
                    alignItems:  'baseline',
                    gap:         line.bullet ? '0.55em' : 0,
                    paddingLeft: line.bullet ? '1.2em' : 0,
                    minHeight:   line.text === '' ? '0.85em' : undefined,
                    color:       line.bullet
                      ? 'rgba(255,255,255,0.68)'
                      : line.heading
                        ? 'rgba(255,255,255,0.52)'
                        : 'rgba(255,255,255,0.88)',
                  }}
                >
                  {line.bullet && (
                    <span style={{ color: PRIMARY, flexShrink: 0, fontSize: '0.88em' }}>•</span>
                  )}
                  {line.text}
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ── RIGHT: Interaction Panel ──────────────────────────────────── */}
        <div
          data-s03-panel
          style={{
            display:       'flex',
            flexDirection: 'column',
            gap:           'clamp(14px,1.6vw,22px)',
          }}
        >
          {/* Command input */}
          <div style={{ ...glassCard, borderRadius: 10, padding: 'clamp(14px,1.4vw,20px)' }}>
            <div
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      'clamp(0.58rem, 0.68vw, 0.72rem)',
                color:         `rgba(${GOLD_RGB},0.38)`,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom:  10,
              }}
            >
              Copilot Chat
            </div>

            <div
              data-s03-cmd
              style={{
                position:     'relative',
                overflow:     'hidden',
                display:      'flex',
                alignItems:   'center',
                gap:          9,
                padding:      '9px 14px',
                background:   `rgba(${GOLD_RGB},0.06)`,
                border:       `1px solid rgba(${GOLD_RGB},0.26)`,
                borderRadius: 7,
              }}
            >
              <span
                style={{
                  color:      `rgba(${GOLD_RGB},0.50)`,
                  fontFamily: 'var(--font-mono)',
                  fontSize:   'clamp(0.78rem,0.9vw,0.96rem)',
                }}
              >
                ›
              </span>
              <span
                style={{
                  fontFamily:  'var(--font-display)',
                  fontSize:    'clamp(0.88rem, 1.02vw, 1.08rem)',
                  color:       PRIMARY,
                  letterSpacing: '0.05em',
                  textShadow:  `0 0 22px rgba(${GOLD_RGB},0.38)`,
                }}
              >
                /create-readme
              </span>
              {/* Light sweep */}
              <div
                data-s03-cmd-sweep
                aria-hidden="true"
                style={{
                  position:      'absolute',
                  inset:         0,
                  background:    `linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.18) 48%, rgba(${GOLD_RGB},0.42) 50%, transparent 78%)`,
                  transform:     'translateX(-130%)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>

          {/* Results checklist */}
          <div
            style={{
              ...glassCard,
              borderRadius: 10,
              padding:      'clamp(14px,1.4vw,20px)',
              display:      'flex',
              flexDirection:'column',
              gap:          'clamp(10px,1.1vw,16px)',
            }}
          >
            {CHECKS.map(item => (
              <div
                key={item}
                data-s03-check
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <span
                  style={{
                    flexShrink:     0,
                    width:          20,
                    height:         20,
                    borderRadius:   '50%',
                    border:         `1px solid rgba(${GOLD_RGB},0.40)`,
                    background:     `rgba(${GOLD_RGB},0.10)`,
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    fontSize:       '0.66rem',
                    color:          PRIMARY,
                    fontWeight:     700,
                    boxShadow:      `0 0 10px rgba(${GOLD_RGB},0.18)`,
                  }}
                >
                  ✓
                </span>
                <span
                  style={{
                    fontFamily:    'var(--font-body)',
                    fontSize:      'clamp(0.80rem, 0.94vw, 1.00rem)',
                    color:         'rgba(255,255,255,0.78)',
                    letterSpacing: '0.02em',
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* ── BOTTOM MESSAGE ───────────────────────────────────────────────── */}
      <p
        data-s03-bottom
        style={{
          position:      'absolute',
          bottom:        'clamp(4.5rem, 7vh, 5.5rem)',
          left:          0,
          right:         0,
          margin:        0,
          textAlign:     'center',
          zIndex:        4,
          fontFamily:    'var(--font-body)',
          fontSize:      'clamp(1rem, 1.3vw, 1.42rem)',
          color:         'rgba(255,255,255,0.65)',
          letterSpacing: '0.04em',
        }}
      >
        Prompt{' '}
        <span
          style={{
            color:      PRIMARY,
            fontWeight: 600,
            textShadow: `0 0 28px rgba(${GOLD_RGB},0.32)`,
          }}
        >
          becomes
        </span>
        {' '}an asset.
      </p>
    </div>
  )
}
