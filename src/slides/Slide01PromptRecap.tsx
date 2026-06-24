/**
 * Slide 01 — Prompt Engineering Recap
 * Thin composition layer: layout + refs only.
 * All GSAP logic lives in effects/slide01.ts (architecture rule).
 *
 * Layout trick: the gold reflection is position:absolute so it does NOT add
 * to the title section's layout height. This lets the subtitle sit right
 * below the main text while the reflection still shows visually, giving
 * the constellation cards 90+ px of clearance above the subtitle.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import { animateSlide01 }                        from '../effects/slide01'
import { MirrorChromeTitle, GOLD_GRADIENT }      from '../components/MirrorChromeTitle'
import { AICore }                                from '../components/AICore'
import { TechniqueCard }                         from '../components/TechniqueCard'

/* ── Lucide-style SVG icons ─────────────────────────────────────────────── */
const SvgWrap = ({ children }: { children: React.ReactNode }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.6"
       strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)

const Icons = {
  chain: (
    <SvgWrap>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </SvgWrap>
  ),
  fork: (
    <SvgWrap>
      <circle cx="12" cy="18" r="3"/>
      <circle cx="6"  cy="6"  r="3"/>
      <circle cx="18" cy="6"  r="3"/>
      <path d="M6 9v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"/>
      <path d="M12 12v3"/>
    </SvgWrap>
  ),
  file: (
    <SvgWrap>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <path d="M14 2v6h6"/>
      <path d="M16 13H8"/>
      <path d="M16 17H8"/>
    </SvgWrap>
  ),
  refresh: (
    <SvgWrap>
      <path d="M23 4v6h-6"/>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </SvgWrap>
  ),
  list: (
    <SvgWrap>
      <circle cx="3" cy="6"  r="1" fill="currentColor" stroke="none"/>
      <circle cx="3" cy="12" r="1" fill="currentColor" stroke="none"/>
      <circle cx="3" cy="18" r="1" fill="currentColor" stroke="none"/>
      <line x1="8"  y1="6"  x2="21" y2="6"/>
      <line x1="8"  y1="12" x2="21" y2="12"/>
      <line x1="8"  y1="18" x2="21" y2="18"/>
    </SvgWrap>
  ),
  target: (
    <SvgWrap>
      <circle cx="12" cy="12" r="10"/>
      <line x1="22" y1="12" x2="18" y2="12"/>
      <line x1="6"  y1="12" x2="2"  y2="12"/>
      <line x1="12" y1="6"  x2="12" y2="2"/>
      <line x1="12" y1="22" x2="12" y2="18"/>
    </SvgWrap>
  ),
  layers: (
    <SvgWrap>
      <path d="M12 2 2 7l10 5 10-5-10-5z"/>
      <path d="m2 17 10 5 10-5"/>
      <path d="m2 12 10 5 10-5"/>
    </SvgWrap>
  ),
  helpCircle: (
    <SvgWrap>
      <circle cx="12" cy="12" r="10"/>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
      <path d="M12 17h.01"/>
    </SvgWrap>
  ),
}

/* ── Constellation data — DOM order = clockwise stagger order ────────────── */
const CORE_SIZE = 158 // px

const TECHNIQUES = [
  { name: 'Chain-of-thought',     description: 'step-by-step thinking',                   x: 0,   y: -19,   icon: Icons.chain      },
  { name: 'Tree-of-thought',      description: 'explore multiple paths',                   x: 26,  y: -13, icon: Icons.fork       },
  { name: 'Generated knowledge',  description: <>gather facts<br/>before answering</>,     x: 32,  y: 1,     icon: Icons.file       },
  { name: 'Self-refine',          description: <>check and<br/>improve answers</>,         x: 26,  y: 15,    icon: Icons.refresh    },
  { name: 'Least-to-most',        description: <>solve easy<br/>parts first</>,            x: 0,   y: 20,    icon: Icons.list       },
  { name: 'Directional-stimulus', description: <>follow rules<br/>or keywords</>,          x: -26, y: 15,    icon: Icons.target     },
  { name: 'Complexity-based',     description: <>choose the most<br/>detailed solution</>, x: -32, y: 1,     icon: Icons.layers     },
  { name: 'Maieutic',             description: 'deeper explanations',                      x: -26, y: -13, icon: Icons.helpCircle },
]

function cardPos(x: number, y: number) {
  const offset = (value: number) => {
    const min = value * 7
    const max = value * 12
    return value < 0
      ? `clamp(${max}px, ${value}vmin, ${min}px)`
      : `clamp(${min}px, ${value}vmin, ${max}px)`
  }
  return {
    left: offset(x),
    top:  offset(y),
  }
}

/* Shared chrome-text style for the standalone reflection */
const CHROME_BASE: CSSProperties = {
  fontFamily:           'var(--font-display)',
  fontSize:             'clamp(2rem, 5.9vw, 5.75rem)',
  fontWeight:           800,
  letterSpacing:        '0.1em',
  textTransform:        'uppercase',
  lineHeight:           1.1,
  whiteSpace:           'nowrap',
  background:           GOLD_GRADIENT,
  WebkitBackgroundClip: 'text',
  backgroundClip:       'text',
  WebkitTextFillColor:  'transparent',
  color:                'transparent',
  display:              'block',
  userSelect:           'none',
}

/* ── Component ─────────────────────────────────────────────────────────── */
export function Slide01PromptRecap({ isActive = false }: { isActive?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) return
    const ctx = animateSlide01(containerRef.current)
    return () => ctx.revert()
  }, [isActive])

  return (
    <div
      ref={containerRef}
      style={{
        position:        'relative',
        width:           '100%',
        height:          '100vh',
        overflow:        'hidden',
        background:      'radial-gradient(ellipse at 50% 50%, #100d00 0%, #030303 72%)',
        transformOrigin: 'center center',
      }}
    >
      {/* ── TITLE SECTION
            data-s01-title (outer) is the GSAP blur/fade target.
            No overflow:hidden here — allows the reflection to show visually
            below without adding to the flex layout height.
            Inner wrapper has overflow:hidden to clip the light sweep only. ── */}
      <div
        style={{
          position:       'absolute',
          top:            '3vh',
          left:           0,
          right:          0,
          zIndex:         10,
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          gap:            '0.35rem',
        }}
      >
        {/* Outer: GSAP blur/fade/y target; no overflow clip */}
        <div
          data-s01-title
          style={{
            position:     'relative',
            display:      'inline-block',
            marginBottom: 'clamp(2.35rem, 4.35vw, 4.15rem)',
          }}
        >
          {/* Inner: clips the sweep while main text shows at full height */}
          <div
            style={{
              position:   'relative',
              overflow:   'hidden',
              display:    'inline-block',
            }}
          >
            {/* Main chrome title — reflection suppressed here */}
            <MirrorChromeTitle
              text="Prompt Engineering"
              size="clamp(2rem, 5.9vw, 5.75rem)"
              reflection={false}
            />

            {/* Gold light sweep — clipped by parent overflow:hidden */}
            <div
              data-s01-sweep
              aria-hidden="true"
              style={{
                position:   'absolute',
                inset:      0,
                background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.18) 48%, rgba(247,183,46,0.42) 50%, rgba(255,255,255,0.18) 52%, transparent 80%)',
                pointerEvents: 'none',
                transform:  'translateX(-120%)',
              }}
            />
          </div>

          {/* Reflection — position:absolute so it doesn't add to layout height.
              Overflows the outer wrapper downward; visible through the
              unconstricted title section. zIndex inherited from title section (10). */}
          <div
            aria-hidden="true"
            style={{
              position:      'absolute',
              top:           'calc(100% - 2.5em)',
              left:          0,
              right:         0,
              textAlign:     'center',
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                ...CHROME_BASE,
                lineHeight:          0.94,
                transform:           'scaleY(-1)',
                opacity:            0.50,
                filter:             'blur(0.6px)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 60%)',
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 60%)',
              }}
            >
              Prompt Engineering
            </span>
          </div>
        </div>

        <p
          data-s01-subtitle
          style={{
            fontFamily:    'var(--font-body)',
            fontSize:      'clamp(0.85rem, 1.3vw, 1.15rem)',
            color:         'rgba(255,255,255,0.82)',
            letterSpacing: '0.1em',
            margin:        0,
          }}
        >
          The art of asking AI better.
        </p>
      </div>

      {/* ── CONSTELLATION — sphere centre at 52% from top ── */}
      <div
        style={{
          position:  'absolute',
          top:       '50%',
          left:      '50%',
          transform: 'translate(-50%, -50%)',
          zIndex:    5,
        }}
      >
        {/* Zero-size anchor for radial card layout */}
        <div style={{ position: 'relative', width: 0, height: 0 }}>

          {/* Technique cards:
              wrapper div: centering transform (no GSAP conflict)
              TechniqueCard root: data-s01-card for GSAP scale/opacity/blur */}
          {TECHNIQUES.map(({ name, description, x, y, icon }) => {
            const pos = cardPos(x, y)
            return (
              <div
                key={name}
                style={{
                  position:  'absolute',
                  left:      pos.left,
                  top:       pos.top,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <TechniqueCard name={name} description={description} icon={icon} />
              </div>
            )
          })}

          {/* AI Core — pixel offset avoids % transform / GSAP conflict */}
          <div
            data-s01-core
            style={{
              position: 'absolute',
              left:     `${-Math.round(CORE_SIZE / 2)}px`,
              top:      `${-Math.round(CORE_SIZE / 2)}px`,
            }}
          >
            <AICore size={CORE_SIZE} />
          </div>
        </div>
      </div>

      {/* ── BOTTOM TEXT
            bottom: 4.5rem leaves ~40 px clearance above the fixed nav dots
            (which sit at bottom: 2rem). Explicit margins replace the uniform
            gap so we can add a larger visual break before the curiosity hook. ── */}
      <div
        style={{
          position:      'absolute',
          bottom:        '4.5rem',
          left:          0,
          right:         0,
          zIndex:        10,
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           0,
        }}
      >
        {/* Body explanation */}
        <p
          data-s01-message
          style={{
            fontFamily:  'var(--font-body)',
            fontSize:    'clamp(0.78rem, 1.05vw, 0.95rem)',
            color:       'rgba(255,255,255,0.68)',
            lineHeight:  1.85,
            textAlign:   'center',
            margin:      0,
            marginBottom: '0.45rem',
          }}
        >
          Prompt Engineering is the process of writing & refining instructions so AI tools
          <br />
          like ChatGPT, Gemini and Claude understand exactly what you want.
        </p>

        {/* Summary tagline */}
        <p
          data-s01-message
          style={{
            fontFamily:  'var(--font-body)',
            fontSize:    'clamp(0.78rem, 1.05vw, 0.95rem)',
            color:       'var(--gold-400)',
            lineHeight:  1.6,
            textAlign:   'center',
            margin:      0,
            marginBottom: '0.55rem',
          }}
        >
          Clear prompts → Better understanding → Better answers.
        </p>

        <div
          aria-hidden="true"
          style={{
            width:        'min(52vw, 780px)',
            height:       1,
            marginBottom: '0.55rem',
            background:   'linear-gradient(90deg, transparent, rgba(247,183,46,0.42), transparent)',
          }}
        />

        {/* Curiosity hook — dimmer parent line + gold question */}
        <p
          data-s01-ending
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   'clamp(0.72rem, 0.98vw, 0.88rem)',
            color:      'rgba(255,255,255,0.58)',
            lineHeight: 1.75,
            textAlign:  'center',
            margin:     0,
          }}
        >
          Prompt Engineering helps AI answer better. But...
          <br />
          <span style={{ fontWeight: 700, fontSize: '1.08em', color: 'var(--gold-400)' }}>
            Can Prompt alone create a reusable workflow?
          </span>
        </p>
      </div>
    </div>
  )
}
