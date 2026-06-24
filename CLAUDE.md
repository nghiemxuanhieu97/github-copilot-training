# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # dev server at http://localhost:5173
npm run build        # tsc -b && vite build
npm run lint         # eslint .
npx tsc --noEmit     # type-check only (no emit)
```

Screenshot a slide for visual verification:
```bash
node -e "
const{chromium}=require('C:/Users/ADMIN/AppData/Roaming/npm/node_modules/playwright');
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage();
  await p.setViewportSize({width:1920,height:1080});
  await p.goto('http://localhost:5173/#slide-1');
  await p.waitForTimeout(5000);
  await p.screenshot({path:'slide01.png'});
  await b.close();
})()
"
```

## Stack

- **React 19 + Vite 8 + TypeScript 6**
- **TailwindCSS v4** via `@tailwindcss/vite` plugin — no `postcss.config` needed, no `tailwind.config`
- **GSAP 3.15** with Flip + ScrollTrigger registered once in `src/utils/gsap.ts` — always import `gsap` from `../utils/gsap` (never from `gsap` directly), or the plugins won't be registered

## Architecture

### Slide phases
- **Phase 1** — `SlidePlaceholder` component in `src/components/SlidePlaceholder.tsx`. Slides 03–10 are still Phase 1.
- **Phase 2** — Real visual implementation. Slides 01 and 02 are Phase 2.

Slide registry is `src/slides/index.ts` — single source of truth for slide order.

### GSAP rule — effects live in `src/effects/`, never inline
All `gsap.*` calls go in `src/effects/`. Slide components only call the exported animate function in a `useEffect`.

```ts
// ✅ correct — slide component
useEffect(() => {
  const ctx = animateSlide01(containerRef.current)
  return () => ctx.revert()
}, [])

// ❌ wrong — never write gsap.to() directly in a slide component
```

Shared presets (`blurReveal`, `goldSweep`, `slowZoom`, `staggerReveal`) live in `src/effects/animations.ts`. Slide-specific timelines import from there.

### GSAP data-attribute targeting
GSAP targets use `data-s##-*` attributes, never CSS classes or IDs. Scoped with `gsap.utils.selector(container)`:

```ts
const q = gsap.utils.selector(container)
gsap.from(q('[data-s01-title]'), { ... })
```

### GSAP + CSS transform conflict rule
Never apply GSAP `x`/`y`/`scale` to an element that also has a CSS `transform: translate(-50%, -50%)` centering. Instead use a two-div pattern:

```tsx
{/* outer: CSS centering transform */}
<div style={{ position: 'absolute', transform: 'translate(-50%, -50%)' }}>
  {/* inner: data-attr for GSAP */}
  <MyComponent data-s01-card />
</div>
```

### Reflection layout pattern (Slide 01)
The gold mirror reflection is `position: absolute` outside the flex flow so it doesn't add height to the title section. The structure:

```tsx
{/* outer: GSAP blur/fade target — no overflow:hidden */}
<div data-s01-title style={{ position: 'relative', display: 'inline-block' }}>
  {/* inner: clips the light sweep only */}
  <div style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
    <MirrorChromeTitle reflection={false} />
    <div data-s01-sweep />   {/* clipped here */}
  </div>
  {/* reflection: absolute, doesn't push subtitle down */}
  <div aria-hidden="true" style={{ position: 'absolute', top: 'calc(100% + 2px)', left: 0, right: 0 }}>
    ...flipped text...
  </div>
</div>
```

### Navigation
- URL hash: `#slide-1` through `#slide-10`; `src/hooks/useSlides.ts` syncs state ↔ hash + browser history
- Keyboard: Arrow keys, Space, PageUp/Down, Home/End (`src/hooks/useKeyboard.ts`)
- Slide transitions: `src/effects/transitions.ts` (`executeSlideTransition`, horizontal GSAP timeline, 0.75s `power3.inOut`)

## Brand colors

These are the brand values used by the current completed slides. Prefer CSS vars from `src/styles/theme.css`; do not create a separate gold palette per slide.

| Token | Hex | Usage |
|---|---|---|
| primary gold | `#F7B72E` | Active dots, card names, icon color, key emphasis text |
| accent gold | `#D78D0E` | Borders, secondary gold accents, darker gradient stops |
| specular gold | `#FFC34A` | Bright chrome highlight and selected emphasis |
| glow | `rgba(247,183,46,...)` | Sphere glow, card box-shadow, orbit rings |

Chrome metallic title gradient (180deg multi-stop, symmetric with specular peak):
```
linear-gradient(180deg, #4a2b00 0%, #b96f00 14%, #f0a52f 30%, #ffd05a 48%, #f7b72e 64%, #a86100 84%, #351d00 100%)
```
Two-stop gradients look flat/matte. Always import and reuse `GOLD_GRADIENT` from `src/components/MirrorChromeTitle.tsx` for chrome titles.

## Key components

- `src/components/MirrorChromeTitle.tsx` — exports `GOLD_GRADIENT` (the multi-stop string above) and `GOLD_STOPS`; `reflection` prop (default true) renders the flipped copy inline
- `src/components/AICore.tsx` — radial-gradient sphere + three CSS-animated orbit rings (`aicore-ring-pulse` keyframe in `theme.css`)
- `src/components/TechniqueCard.tsx` — constellation card; root div has `data-s01-card` for GSAP
- `src/components/ProgressIndicator.tsx` — fixed top progress bar + dot nav + slide counter; GSAP animates dot scale/color
- `src/background/ParticleBackground.tsx` — canvas particle field, `position: fixed`, `mixBlendMode: screen`, respects `prefers-reduced-motion`
