# Visual Polish Design Spec

## Context

The portfolio for Thurein Soe (frontend developer, Yangon, Myanmar) is functional and clean but feels static — like a document rather than an interactive experience. The goal is to make it feel alive, expressive, and technically impressive for hiring managers and recruiters.

**Approach chosen:** Expressive Without 3D (Approach B). Particles + lenis + parallax + dramatic scroll animations. No three.js.

**All original "calm minimalism" constraints are lifted.** Spring physics, parallax, animated backgrounds, and text reveals are all permitted.

**New dependencies:** `tsparticles`, `@tsparticles/react`, `lenis`

---

## Section 1: Hero

### Interactive Particle Background
- tsparticles particle field behind the hero content
- Small teal-tinted dots that drift slowly, connecting with faint lines when near each other
- Particles gently repel from cursor (push interaction)
- Opacity ~30-40% so text remains readable
- Theme-aware: light mode uses dark particles, dark mode uses light/teal particles

### Text Animation
- Name ("Thurein Soe") reveals word-by-word with 0.15s stagger between words
- Tagline fades up after name completes
- Bio paragraph fades up next
- Buttons/social links animate last

### Photo Parallax Tilt
- Mouse-tracking tilt effect on the profile photo container
- Subtly rotates on X/Y axis as cursor moves (max ~5 degrees)
- Creates a 3D-card feel using CSS transforms, no three.js
- Resets smoothly when cursor leaves the area

### Preserved Elements
- Radial glow behind photo area (existing)
- Social links row (existing)
- Resume download button (existing)
- All existing content and layout unchanged

---

## Section 2: Scroll Experience (Global)

### Smooth Scrolling (Lenis)
- Lenis with 1.1s duration, smooth deceleration curve
- Replaces native `scroll-behavior: smooth`
- All navbar anchor links work through Lenis
- CSS overrides: `html.lenis { scroll-behavior: auto !important; }`

### Scroll Progress Bar
- 2px accent-colored bar fixed at the very top of the page, above the navbar
- Grows left-to-right driven by `useScroll` + `useSpring` (critically damped, no jitter)
- Full width of the viewport

### Parallax Decorative Layers
- 2-3 blurred accent-colored circles/shapes placed between sections
- Each moves at a different speed relative to scroll (foreground faster, background slower)
- Purely decorative, never blocking content
- Subtle — think floating "ink blots" that drift through the page

### Per-Section Entry Animations
- **Skills:** Tags slide in from the left in staggered waves
- **Experience:** Cards slide in from the right, alternating sides
- **Projects:** Cards scale up from 0.9 with a fade
- **Contact:** Simple fade-up (calm closing energy)

---

## Section 3: Experience Timeline

### Animated Fill Line
- The vertical timeline line starts as muted border color
- An accent-colored overlay line fills downward as user scrolls through the section
- Driven by `useScroll` scoped to the Experience section container
- Positioned as absolute overlay on the existing border-l

### Enhanced Timeline Dots
- Size increased from h-3 to h-5
- Accent fill with a bg-colored ring cutout effect
- When the fill line reaches a dot, it pulses once (single scale animation)

### Card Entrances
- Cards alternate sliding in from the right with slight rotation (2-3 degrees)
- Rotation straightens as card settles into final position
- Staggered with the fill line reaching each corresponding dot

### Card Hover
- Card lifts with growing shadow
- Faint accent border glow appears
- The corresponding timeline dot brightens on card hover

---

## Section 4: Project Cards

### Professional Cards
- Image area has inner parallax — image shifts within container as user scrolls past (window effect)
- Hover: card lifts (y: -6), shadow grows dynamically, border transitions to accent/30, image zooms (scale 1.03)

### Personal Cards
- Same hover lift and shadow treatment
- "Live Demo" and "Source Code" buttons are hidden by default, slide up from below on card hover

### Tech Tags on Hover
- When a card is hovered, tech tags animate in sequence
- Accent color ripples through tags left-to-right (border color transition with staggered delay)

### Entry Animation
- Cards scale up from 0.9 with fade
- Staggered 0.12s apart within each sub-section

---

## Section 5: Skills

### Tag Hover
- Fill with accent/10 background
- Scale to 1.05
- Border sharpens to full accent color

### Entry Animation
- Tags slide in from the left in staggered waves
- Grouped by category: Primary → Growing → Tools & Infrastructure

---

## Section 6: Contact

### Entry
- Simple fade-up (calm energy for closing section)

### CTA Button
- "Say Hello" button has a continuous subtle pulse animation
- Accent border color breathes in and out on a ~3s interval
- Draws the eye as the primary call-to-action

---

## Section 7: Footer

### Back-to-Top Button
- ArrowUp icon button, right-aligned in footer
- Accent border on hover
- On click: smooth scroll to top via Lenis

---

## Section 8: Navbar Enhancements

### Sliding Active Indicator
- The active section underline slides smoothly between links (CSS transition on position/width)
- Instead of appearing/disappearing, the bar translates to the active link

### Scroll Progress Bar
- Same bar described in Section 2 — implemented inside Navbar component
- Positioned at the very top of the viewport, above the sticky header
- 2px height, accent color, left-to-right fill

### Backdrop Blur Intensification
- Backdrop blur slightly intensifies as user scrolls deeper into the page

---

## Technical Notes

### New Dependencies
- `tsparticles` + `@tsparticles/react` — interactive particle background
- `lenis` — smooth scroll library

### New Components
- `ParticleBackground.tsx` — tsparticles wrapper, theme-aware
- `LenisProvider.tsx` — smooth scroll provider
- `ParallaxLayer.tsx` — decorative parallax elements

### Modified Components
- `Hero.tsx` — particle bg, text reveal animation, photo tilt
- `Navbar.tsx` — scroll progress bar, sliding indicator, dynamic blur
- `Skills.tsx` — slide-in entry, enhanced tag hover
- `Experience.tsx` — animated fill line, parallax-driven
- `ExperienceCard.tsx` — larger dots, slide-in entry, hover glow
- `ProjectCard.tsx` — parallax image, dynamic shadow, tag ripple, button reveal
- `Projects.tsx` — scale-up entry animation
- `Contact.tsx` — CTA pulse animation
- `Footer.tsx` — back-to-top button
- `globals.css` — shadow tokens, parallax utilities, lenis overrides
- `layout.tsx` — LenisProvider wrapper
- `page.tsx` — parallax layer elements between sections

### Performance Considerations
- tsparticles: lazy-load the particle engine, reduce particle count on mobile
- Parallax layers: use `will-change: transform` for GPU acceleration
- Lenis: disable on devices that prefer reduced motion (`prefers-reduced-motion`)
- All scroll-driven animations use `useScroll` with scoped targets to avoid unnecessary recalculations
