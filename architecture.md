# Architecture Rules

This architecture is STRICT.

Claude Code must follow this structure exactly.

## Source Structure

src/
  slides/
  components/
  background/
  effects/
  speakerNotes/
  hooks/
  utils/
  assets/
  styles/

## Rules

- Do not invent a different folder structure.
- Do not create giant components.
- Do not put GSAP animation logic directly inside slide components.
- All reusable UI components must be in components/.
- All background effects must be in background/.
- All animation helpers must be in effects/.
- All speaker notes must be markdown files in speakerNotes/.
- Slides must be placed in slides/.