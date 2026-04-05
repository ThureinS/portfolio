# Development Journal — Portfolio Visual Polish

## Starting Point

The portfolio was scaffolded with Next.js 16 (App Router), Tailwind CSS v4, and Motion for React. It had all the content — hero, skills, experience, projects, contact — but felt flat. Cards had no shadows, hover effects were minimal color changes, sections blended together, and scrolling felt like reading a static document.

The original design spec called for "refined minimalism" — a Japanese stationery brand vibe with subtle animations. The result was clean but bland. It didn't feel like something a frontend developer built.

---

## The Problem

The site lacked **interactivity**. A recruiter scrolling through it would see a well-structured page, but nothing about the experience would signal "this person cares about frontend craft." The animations were functional (fade-up on scroll) but generic — the same treatment every AI-generated portfolio uses.

---

## Brainstorming: What to Change

Used the Superpowers `/brainstorming` skill to systematically explore what "bland" meant and what changes would have the most impact.

### Key questions explored:
1. **What specifically feels wrong?** → The site feels static, like a document. It doesn't respond to the user's presence.
2. **What level of interactivity?** → Expressive craft — more than polish, the effects should show off technical skill.
3. **Should we keep the original constraints?** → No. The "calm inhale" constraint was producing a site that felt like every other developer portfolio. We decided to break those rules.
4. **Where does it matter most?** → The hero (first 3 seconds) and the scroll experience (the journey top to bottom).
5. **What kind of hero?** → Interactive background — particles with connecting lines, reacting to cursor.
6. **Bundle size concerns?** → None. Go all in.

### Decision: Approach B — "Expressive Without 3D"

Three approaches were considered:

| Approach | Description | Trade-off |
|---|---|---|
| **A: Full Immersive** | Particles + 3D floating shape (react-three/fiber) + lenis + parallax | Heaviest bundle (~200kb). Most impressive but risky — a bad 3D element hurts more than it helps. |
| **B: Expressive Without 3D** | Particles + lenis + parallax + dramatic animations. Photo gets CSS tilt instead of 3D. | ~50kb added. 90% of the wow factor. Much simpler to maintain. |
| **C: Motion-Maximalist** | No particles. CSS gradient mesh + dramatic Motion animations. Lenis only. | Lightest (~8kb). Still an upgrade but no interactive background. |

**Chose B because:** The user said don't care about bundle size, but when asked "will 3D be unsuitable?", the honest answer was: it depends on execution, and a bad 3D element on a portfolio targeting hiring managers is worse than no 3D at all. The photo tilt effect gives the same "this person knows what they're doing" signal without the risk.

Full spec: `docs/superpowers/specs/2026-04-04-visual-polish-design.md`

---

## Implementation Decisions

### Particles: tsparticles vs alternatives

Chose `@tsparticles/react` + `@tsparticles/slim` over:
- **particles.js** — unmaintained, no React wrapper
- **react-particles** — thin wrapper around particles.js
- **Custom canvas** — too much work for a standard effect

The "slim" bundle includes only what we need (circles, links, repulse interaction) without the full tsparticles weight.

**Theme-awareness:** Particles adapt to light/dark mode — dark particles on light bg, teal particles on dark bg. This was done via `useMemo` keyed on `resolvedTheme` from next-themes.

**Strict Mode guard:** React 18+ Strict Mode runs effects twice in dev. `initParticlesEngine` is not idempotent, so we store the promise at module scope as a singleton.

### Smooth Scroll: Lenis

Chose `lenis` over:
- **Locomotive Scroll** — heavier, more opinionated
- **Native `scroll-behavior: smooth`** — no control over easing or duration
- **Custom rAF loop** — reinventing the wheel

Used `lenis/react`'s `<ReactLenis>` component with `anchors: true` to keep navbar anchor links working. The easing function `Math.min(1, 1.001 - Math.pow(2, -10 * t))` produces a smooth exponential deceleration — brisk but not sluggish at 1.1s duration.

### Photo Tilt: CSS Transforms vs three.js

The photo uses `useMotionValue` + `useSpring` to track mouse position and apply `rotateX`/`rotateY` transforms with `transformPerspective: 800`. Max rotation is 5 degrees — enough to notice, not enough to distort the image.

This was chosen over three.js because:
- No additional dependency
- Works on all devices (no WebGL requirement)
- The spring physics (stiffness: 150, damping: 20) make it feel physical without being bouncy

### Word-by-Word Text Reveal

The hero name splits into words and staggers each with 0.15s delay. This was chosen over:
- **Letter-by-letter** — too slow for a 2-word name, feels like a loading screen
- **Full-line fade** — what we had before, too generic
- **Typing effect** — overused in developer portfolios

### Scroll Progress Bar

A 2px accent bar at the very top of the viewport, driven by `useScroll` + `useSpring` (stiffness: 200, damping: 50). The spring is critically damped — it follows scroll position smoothly without oscillating.

### Timeline Fill Animation

The experience timeline has an accent-colored line that fills downward as you scroll through the section. This uses `useScroll` scoped to the timeline container with `offset: ["start center", "end center"]`, so it fills between when the section enters center viewport and when it exits.

### Section Entry Animations

Each section enters differently to create visual variety:
- **Skills:** Tags slide in from the left (x: -20 → 0) in staggered waves
- **Experience:** Cards slide in from the right with slight rotation (x: 50, rotate: 2 → 0)
- **Projects:** Cards scale up from 0.9 → 1
- **Contact:** Simple fade-up (calm closing energy)

This was a deliberate decision — the original spec used the same fade-up everywhere, which made the page feel monotonous.

### Card Shadows and Hover Effects

Cards use CSS custom properties for shadows:
```css
--shadow-card: 0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06);
--shadow-card-hover: 0 10px 25px rgba(0,0,0,0.07), 0 4px 10px rgba(0,0,0,0.04);
```

Separate light/dark values because shadow opacity needs to be much higher on dark backgrounds to be visible.

Project cards have a **tag ripple effect** — on card hover, tech tags transition to accent color with staggered delays (`transitionDelay: ${i * 50}ms`), creating a left-to-right wave. Personal project link buttons are hidden by default and slide up on hover.

### Parallax Layers

Decorative blurred accent circles placed between sections, moving at different speeds on scroll. These are purely aesthetic — they add depth without carrying meaning.

Each `ParallaxLayer` uses its own `useScroll` subscription. Motion's internal system deduplicates scroll listeners, so this is efficient despite having 4 instances.

---

## Code Review Findings

After implementation, ran a 3-agent parallel code review (reuse, quality, efficiency). Key fixes:

| Issue | Fix |
|---|---|
| `ExperienceCard` had an unused `index` prop | Removed |
| `siteConfig.name.split(" ")` ran every render in Hero | Hoisted to module-level constant |
| Skills had redundant `whileInView` on inner tag containers | Removed — parent already propagates |
| `initParticlesEngine` not idempotent in Strict Mode | Added singleton promise guard |
| `cn()` utility existed but was never imported | Used in Navbar and ParallaxLayer |
| `navLinks` duplicated in Navbar and MobileMenu | Moved to shared `siteConfig.ts` export |
| Navbar indicator used `useEffect` for DOM measurement | Switched to `useLayoutEffect` |

---

## Commit History

| Commit | What |
|---|---|
| `5a23ee6` | Initial Next.js scaffold with all portfolio content |
| `4e2f964` | Design spec from brainstorming session |
| `a7c808f` | 13-task implementation plan |
| `f54cfe4` | Install tsparticles + lenis, update CSS tokens |
| `8fdbafb` | New components: LenisProvider, ParticleBackground, ParallaxLayer |
| `2626dd1` | All visual enhancements across every section |
| `c191d79` | Code review cleanup (simplify round 1) |
| `40fc745` | Security: HTTP headers + image allowlist (HIGH-001) |
| `48132e8` | Security: safeHref + particle .catch() (MEDIUM-002, MEDIUM-003) |
| `c7e847e` | Security: pin deps, resume filename, robots.txt, dead code (all LOWs) |
| `bb7ccc0` | Simplify round 2: redundant safeHref calls, particle retry guard |

---

## Security Audit & Fix (2026-04-05)

Ran a full security audit (`/security-audit`) covering OWASP Top 10:2025 and NIST CSF 2.0. The project is a static site with no backend, so most categories were N/A. Results: 0 Critical, 1 High, 3 Medium, 4 Low, 3 Info.

### HIGH-001 Fixed: Missing HTTP Security Headers

The `next.config.ts` was completely empty — no security headers at all. This meant:
- Site was frameable (clickjacking)
- No MIME sniffing protection
- Full referrer URL leaked to GitHub/LinkedIn on every outbound link click
- No Content Security Policy

**Fix:** Added `headers()` function with:
- `X-Frame-Options: DENY` — prevents embedding in iframes
- `X-Content-Type-Options: nosniff` — prevents MIME confusion
- `Referrer-Policy: strict-origin-when-cross-origin` — only sends origin, not full path
- `Permissions-Policy` — disables camera, mic, geolocation APIs
- `Content-Security-Policy` — baseline policy allowing self + inline (needed for Next.js hydration and Tailwind), blocking all frames

Also added `images: { remotePatterns: [] }` to explicitly document that no external image sources are allowed — prevents a future contributor from adding a wildcard that opens an SSRF vector via `/_next/image`.

**Decision:** CSP uses `'unsafe-inline'` for scripts and styles because Next.js hydration scripts and Tailwind inline styles require it. A nonce-based CSP would be more secure but requires middleware — overkill for a static portfolio.

### MEDIUM-003 Fixed: Particle Engine Error Handling

Added `.catch()` to the `initParticlesEngine` singleton promise. On failure, it logs the error and resets `enginePromise = null` so a remount can retry. Previously, a rejected promise stayed rejected forever — every subsequent mount silently did nothing.

### MEDIUM-002 Fixed: URL Protocol Validation

Added `safeHref()` to `src/lib/utils.ts` — validates that URLs start with `https://`, `http://`, `/`, or `mailto:`. Applied to all external links in `ProjectCard.tsx` and `SocialLinks.tsx`. This prevents `javascript:` or `data:` URIs from rendering as clickable links if the data source ever becomes dynamic (CMS, API, env vars).

**Decision:** Chose a simple string-prefix check over `new URL()` parsing because all current URLs are hardcoded strings and the prefix check is cheaper. If data ever comes from an API, upgrade to full URL parsing with try/catch.

### LOW-001 Fixed: Pin Dependency Versions

Removed all `^` caret ranges from package.json. Every dependency now uses the exact installed version (e.g., `"motion": "12.38.0"` instead of `"^12.38.0"`). `next` and `react` were already pinned. This prevents a supply-chain attack via malicious minor/patch release from silently entering the build.

### LOW-002 Fixed: Resume Filename

Updated `siteConfig.resumeFileName` from `"Thurein_Soe_CV.pdf"` to `"Thurein Soe — CV.pdf"` to match the actual file. The user needs to place this file in `public/` before deploying.

### LOW-003 Fixed: robots.txt and security.txt

Added `public/robots.txt` (Allow: /) and `public/.well-known/security.txt` (contact email per RFC 9116).

### LOW-004 Fixed: Dead siteConfig.meta

Deleted the `meta` block from `siteConfig.ts`. It was never imported anywhere — `layout.tsx` defines metadata independently. The block also referenced `/og-image.png` which doesn't exist. Single source of truth is now `layout.tsx`.

### All audit findings resolved.

Full report: `security-audit-report.md`

---

## What's Left

- Replace placeholder images (profile photo, project screenshots)
- Visual testing across viewports and both themes
- Deploy to Vercel
- Consider `prefers-reduced-motion` support for accessibility
