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

#F7B72E

Deep Gold

#D78D0E

Specular Gold

#FFC34A

Text

#FFFFFF

Implementation rule:

- New slides must match Slide 01's current black-gold palette.
- Use `src/styles/theme.css` tokens (`--gold-500`, `--gold-400`, `--gold-700`) instead of older yellow/deep-gold literals.
- For chrome titles, use `GOLD_GRADIENT` from `src/components/MirrorChromeTitle.tsx`.
- Do not introduce separate gold palettes per slide.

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
