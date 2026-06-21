# Theme

Black Gold Luxury

Keywords

- cinematic
- mirror chrome
- premium
- luxury tech
- reflective
- glassmorphism

Never use:

- rainbow gradient
- childish icons
- cartoon
- bootstrap look

---

# Colors

Background

#030303

Primary Gold

#F7B72E   →   rgba(247, 183, 46, …)   →   CSS: var(--gold-500)

Deep Gold

#D78D0E   →   rgba(215, 141, 14, …)   →   CSS: var(--gold-700)

Specular Gold

#FFC34A   →   CSS: var(--gold-400)

Text

#FFFFFF

---

## CSS Tokens (src/styles/theme.css)

```
--primary-gold:  #F7B72E    main highlights, text, icons
--accent-gold:   #D78D0E    borders, secondary accents, hover
--gold-500:      #F7B72E    progress bar, counter, active nav dot
--gold-400:      #FFC34A    emphasis text, callout spans
--gold-700:      #D78D0E    visited nav dot, dark gradient stop
--glow:          rgba(247, 183, 46, 0.35)
--glow-sm:       rgba(247, 183, 46, 0.15)
--glow-xs:       rgba(247, 183, 46, 0.08)
```

---

## Chrome Title Gradient

Import `GOLD_GRADIENT` from `src/components/MirrorChromeTitle.tsx`.

Value:

```
linear-gradient(180deg,
  #4a2b00  0%,
  #b96f00 14%,
  #f0a52f 30%,
  #ffd05a 48%,    ← specular peak
  #f7b72e 64%,
  #a86100 84%,
  #351d00 100%
)
```

Never use a 2-stop gradient for chrome titles — it looks flat/matte.

---

## Usage by Role

| Element | Value |
|---|---|
| Chrome title text | `GOLD_GRADIENT` (imported) |
| Active nav dot | `#F7B72E` |
| Visited nav dot | `rgba(247,183,46,0.30)` |
| Slide counter | `var(--gold-500)` |
| Card border | `rgba(215,141,14,0.44)` |
| Card name / icon | `#F7B72E` |
| Emphasis text / question | `var(--gold-400)` |
| Light sweep overlay | `rgba(247,183,46,0.42)` |
| Glow / box-shadow | `rgba(247,183,46,0.18)` |
| RGBA constant in slides | `GOLD_RGB = '247,183,46'` |
| RGBA accent in slides | `ACCENT_RGB = '215,141,14'` |

---

## Implementation Rules

- New slides must match Slide 01's palette — do not introduce new gold values.
- Use CSS vars (`var(--gold-500)` etc.) for solid colors; use `rgba(247,183,46,x)` for transparency.
- For chrome titles always import and use `GOLD_GRADIENT` from `MirrorChromeTitle.tsx`.
- Define `const GOLD_RGB = '247,183,46'` and `const ACCENT_RGB = '215,141,14'` at the top of each slide for all `rgba()` usage.
- Do not use hex values directly inside `rgba()` — `rgba(#F7B72E, 0.5)` is invalid CSS.

---

# Typography

Title

Orbitron

Body

Inter

---

# Animation

Always use GSAP.

Animation must be:

- smooth
- premium
- slow

Avoid:

- bounce
- rotate infinitely
- flashy neon
