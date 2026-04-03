# Visual Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the portfolio from a static document into an expressive, interactive experience with particle backgrounds, smooth scroll, parallax layers, and dramatic section animations.

**Architecture:** Add 3 new provider/wrapper components (ParticleBackground, LenisProvider, ParallaxLayer) and enhance all existing section components with richer animations. Global CSS gets shadow tokens and lenis overrides. Layout wraps children in LenisProvider. Page inserts parallax layers between sections.

**Tech Stack:** Next.js 16, Tailwind CSS v4, Motion for React (motion/react), @tsparticles/react + @tsparticles/slim, lenis + lenis/react

---

### Task 1: Install Dependencies & Update globals.css

**Files:**
- Modify: `package.json` (via npm install)
- Modify: `src/app/globals.css`

- [ ] **Step 1: Install new packages**

Run:
```bash
cd /Users/thureinsoe/Learning/my-project/portfolio && npm install @tsparticles/react @tsparticles/slim lenis
```

Expected: packages added to dependencies, no errors.

- [ ] **Step 2: Update globals.css with shadow tokens and lenis overrides**

Replace the full contents of `src/app/globals.css` with:

```css
@import "tailwindcss";

@theme inline {
  --color-bg: var(--bg);
  --color-bg-secondary: var(--bg-secondary);
  --color-bg-alt: var(--bg-alt);
  --color-text: var(--text);
  --color-text-muted: var(--text-muted);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-border: var(--border);
  --color-card-bg: var(--card-bg);
  --font-display: var(--font-outfit);
  --font-body: var(--font-ibm-plex-sans);
  --font-mono: var(--font-jetbrains-mono);
}

:root {
  --bg: #fafaf9;
  --bg-secondary: #f0efed;
  --bg-alt: #f5f4f2;
  --text: #1c1917;
  --text-muted: #78716c;
  --accent: #0f766e;
  --accent-hover: #0d9488;
  --border: #e7e5e4;
  --card-bg: #ffffff;
  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-card-hover: 0 10px 25px rgba(0, 0, 0, 0.07), 0 4px 10px rgba(0, 0, 0, 0.04);
  --particle-color: #1c1917;
  --particle-links: #78716c;
}

[data-theme="dark"] {
  --bg: #0f0f0f;
  --bg-secondary: #1a1a1a;
  --bg-alt: #141414;
  --text: #e7e5e4;
  --text-muted: #a8a29e;
  --accent: #2dd4bf;
  --accent-hover: #5eead4;
  --border: #292524;
  --card-bg: #1c1917;
  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-card-hover: 0 10px 25px rgba(0, 0, 0, 0.4), 0 4px 10px rgba(0, 0, 0, 0.3);
  --particle-color: #2dd4bf;
  --particle-links: #a8a29e;
}

/* Lenis smooth scroll overrides */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
}

/* Skip to content link */
.skip-to-content {
  position: absolute;
  top: -40px;
  left: 0;
  padding: 8px 16px;
  background-color: var(--accent);
  color: #ffffff;
  z-index: 100;
  transition: top 0.2s;
}

.skip-to-content:focus {
  top: 0;
}

/* CTA pulse animation */
@keyframes pulse-border {
  0%,
  100% {
    border-color: var(--accent);
  }
  50% {
    border-color: transparent;
  }
}

.animate-pulse-border {
  animation: pulse-border 3s ease-in-out infinite;
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: Build passes with zero errors.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: install tsparticles, lenis; update globals.css with shadow tokens and lenis overrides"
```

---

### Task 2: Create LenisProvider

**Files:**
- Create: `src/components/LenisProvider.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create LenisProvider component**

Create `src/components/LenisProvider.tsx`:

```tsx
"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export default function LenisProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
```

- [ ] **Step 2: Wrap layout.tsx with LenisProvider**

In `src/app/layout.tsx`, add the import:
```tsx
import LenisProvider from "@/components/LenisProvider";
```

Then wrap the body contents — change:
```tsx
<ThemeProvider>
  <a href="#main" className="skip-to-content ...">Skip to content</a>
  {children}
</ThemeProvider>
```

To:
```tsx
<ThemeProvider>
  <LenisProvider>
    <a href="#main" className="skip-to-content ...">Skip to content</a>
    {children}
  </LenisProvider>
</ThemeProvider>
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: Build passes. No errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/LenisProvider.tsx src/app/layout.tsx && git commit -m "feat: add LenisProvider for smooth scroll"
```

---

### Task 3: Create ParticleBackground

**Files:**
- Create: `src/components/ParticleBackground.tsx`

- [ ] **Step 1: Create ParticleBackground component**

Create `src/components/ParticleBackground.tsx`:

```tsx
"use client";

import { useCallback, useMemo } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "next-themes";
import type { Engine } from "@tsparticles/engine";

export default function ParticleBackground() {
  const { resolvedTheme } = useTheme();

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: false,
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: { enable: true, mode: "repulse" as const },
        },
        modes: {
          repulse: { distance: 120, duration: 0.4 },
        },
      },
      particles: {
        color: {
          value: resolvedTheme === "dark" ? "#2dd4bf" : "#1c1917",
        },
        links: {
          color: resolvedTheme === "dark" ? "#a8a29e" : "#78716c",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none" as const,
          outModes: { default: "bounce" as const },
        },
        number: {
          density: { enable: true },
          value: 60,
        },
        opacity: { value: 0.35 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
    }),
    [resolvedTheme]
  );

  return (
    <Particles
      id="hero-particles"
      init={particlesInit}
      options={options}
      className="absolute inset-0 -z-10"
    />
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/ParticleBackground.tsx && git commit -m "feat: add ParticleBackground component with theme-aware particles"
```

---

### Task 4: Create ParallaxLayer

**Files:**
- Create: `src/components/ParallaxLayer.tsx`

- [ ] **Step 1: Create ParallaxLayer component**

Create `src/components/ParallaxLayer.tsx`:

```tsx
"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface ParallaxLayerProps {
  speed?: number;
  className?: string;
}

export default function ParallaxLayer({
  speed = 0.5,
  className,
}: ParallaxLayerProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 200]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`pointer-events-none absolute ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/ParallaxLayer.tsx && git commit -m "feat: add ParallaxLayer component for decorative scroll-driven elements"
```

---

### Task 5: Update Hero — Particles, Text Reveal, Photo Tilt

**Files:**
- Modify: `src/components/Hero.tsx`

- [ ] **Step 1: Replace Hero.tsx with enhanced version**

Replace the full contents of `src/components/Hero.tsx` with:

```tsx
"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { Download } from "lucide-react";
import SocialLinks from "./SocialLinks";
import ParticleBackground from "./ParticleBackground";
import { siteConfig } from "@/data/siteConfig";
import { useState, useRef, type MouseEvent } from "react";

function WordReveal({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.15 }}
          className="mr-[0.3em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) / (rect.width / 2);
    const y = (e.clientY - centerY) / (rect.height / 2);
    rotateY.set(x * 5);
    rotateX.set(-y * 5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformPerspective: 800,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const nameDelay = siteConfig.name.split(" ").length * 0.15;

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      {/* Particle background */}
      <ParticleBackground />

      {/* Radial glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-[300px] w-[300px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:items-start md:gap-16 lg:gap-20">
        {/* Text */}
        <div className="flex-1">
          <h1 className="font-display text-5xl font-bold tracking-tight text-text md:text-7xl">
            <WordReveal text={siteConfig.name} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: nameDelay + 0.1,
            }}
            className="mt-4 font-body text-xl text-text-muted"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: nameDelay + 0.3,
            }}
            className="mt-8 max-w-xl space-y-4 font-body text-base leading-relaxed text-text"
          >
            <p>
              I build web applications that are fast, reliable, and thoughtfully
              designed. My journey started in banking systems, where I spent
              three years supporting core operations at Abank. That sparked a
              deeper interest in building — not just supporting — software. I
              transitioned into frontend development through volunteer work, and
              now I ship full-stack features end-to-end at Doh Eain, where I
              work across Vue.js, Laravel, and increasingly React and Next.js.
            </p>
            <p>
              I care about the details: clean component architecture, production
              reliability, and making things work well for real users. Currently
              deepening my React and Next.js expertise and looking to grow in
              that direction.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: nameDelay + 0.5,
            }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={`/${siteConfig.resumeFileName}`}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <SocialLinks />
          </motion.div>
        </div>

        {/* Photo with tilt */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="flex-shrink-0"
        >
          <TiltCard>
            <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-border shadow-lg shadow-accent/10 md:h-[400px] md:w-[400px]">
              {imgError ? (
                <div className="flex h-full w-full items-center justify-center bg-bg-secondary">
                  <span className="font-display text-5xl font-bold text-text-muted md:text-7xl">
                    TS
                  </span>
                </div>
              ) : (
                <Image
                  src="/images/profile.jpg"
                  alt="Thurein Soe — Frontend and Full-Stack Developer"
                  width={400}
                  height={400}
                  priority
                  className="h-full w-full object-cover"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/Hero.tsx && git commit -m "feat: hero with particle background, word-by-word text reveal, and photo tilt"
```

---

### Task 6: Update Navbar — Scroll Progress Bar, Sliding Indicator, Dynamic Blur

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: Replace Navbar.tsx with enhanced version**

Replace the full contents of `src/components/Navbar.tsx` with:

```tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    skipInitialAnimation: true,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = navLinks.findIndex(
              (l) => l.href === `#${entry.target.id}`
            );
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = linkRefs.current[activeIndex];
    if (el) {
      const parent = el.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        setIndicatorStyle({
          left: elRect.left - parentRect.left + 12,
          width: elRect.width - 24,
        });
      }
    }
  }, [activeIndex]);

  const blurClass = scrolled
    ? "backdrop-blur-lg bg-bg/85"
    : "backdrop-blur-md bg-bg/80";

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "left" }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-accent"
      />

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${blurClass} ${
          scrolled ? "border-b border-border" : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#about"
            className="font-display text-xl font-bold text-accent"
          >
            thurein.
          </a>

          <div className="relative hidden items-center gap-1 md:flex">
            {/* Sliding indicator */}
            <motion.span
              className="absolute bottom-0 h-0.5 rounded-full bg-accent"
              animate={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  activeIndex === i ? "text-accent" : "text-text-muted"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/Navbar.tsx && git commit -m "feat: navbar with scroll progress bar, sliding active indicator, dynamic blur"
```

---

### Task 7: Update Skills — Slide-In Entry, Enhanced Tag Hover

**Files:**
- Modify: `src/components/Skills.tsx`

- [ ] **Step 1: Replace Skills.tsx**

Replace the full contents of `src/components/Skills.tsx` with:

```tsx
"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/data/skills";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const groupVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const tagContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

const tagVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Skills" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid gap-12 md:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div key={group.label} variants={groupVariants}>
              <h3 className="mb-4 font-body text-xs font-medium uppercase tracking-widest text-text-muted">
                {group.label}
              </h3>
              <motion.div
                variants={tagContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={tagVariants}
                    className="cursor-default rounded-md border border-accent/30 px-3 py-1 font-mono text-sm text-text transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent/10 hover:text-accent"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/Skills.tsx && git commit -m "feat: skills with slide-in entry animation and enhanced tag hover"
```

---

### Task 8: Update Experience — Animated Timeline, Enhanced Cards

**Files:**
- Modify: `src/components/Experience.tsx`
- Modify: `src/components/ExperienceCard.tsx`

- [ ] **Step 1: Replace Experience.tsx**

Replace the full contents of `src/components/Experience.tsx` with:

```tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import SectionHeading from "./SectionHeading";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "@/data/experience";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    skipInitialAnimation: true,
  });

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Experience" />

        <div ref={timelineRef} className="relative ml-2.5">
          {/* Background track */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

          {/* Animated fill line */}
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="absolute left-0 top-0 bottom-0 w-px bg-accent"
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-8"
          >
            {experiences.map((item, index) => (
              <ExperienceCard
                key={item.company}
                item={item}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace ExperienceCard.tsx**

Replace the full contents of `src/components/ExperienceCard.tsx` with:

```tsx
"use client";

import { motion } from "motion/react";
import type { ExperienceItem } from "@/data/experience";

const cardVariants = {
  hidden: { opacity: 0, x: 50, rotate: 2 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

export default function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <motion.div variants={cardVariants} className="relative pl-10">
      {/* Timeline dot */}
      <div className="absolute left-[-8px] top-6 h-5 w-5 rounded-full border-2 border-accent bg-bg ring-4 ring-bg transition-colors" />

      <div className="rounded-xl border border-border bg-card-bg p-6 transition-all duration-300 hover:border-accent/20 hover:shadow-[var(--shadow-card-hover)]"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <h3 className="font-display text-xl font-semibold text-text">
          {item.company}
        </h3>
        <p className="mt-1 font-body text-base text-text">{item.role}</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="font-body text-sm text-text-muted">
            {item.period}
          </span>
          {item.type === "volunteer" && (
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
              Volunteer
            </span>
          )}
        </div>
        <p className="mt-4 font-body text-sm leading-relaxed text-text-muted">
          {item.description}
        </p>
        {item.highlight && (
          <p className="mt-3 font-body text-sm font-medium text-accent">
            {item.highlight}
          </p>
        )}
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 4: Commit**

```bash
git add src/components/Experience.tsx src/components/ExperienceCard.tsx && git commit -m "feat: experience with animated timeline fill, slide-in cards, enhanced hover"
```

---

### Task 9: Update ProjectCard — Dynamic Shadow, Tag Ripple, Button Reveal

**Files:**
- Modify: `src/components/ProjectCard.tsx`
- Modify: `src/components/Projects.tsx`

- [ ] **Step 1: Replace ProjectCard.tsx**

Replace the full contents of `src/components/ProjectCard.tsx` with:

```tsx
"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./SocialLinks";
import type { Project } from "@/data/projects";
import { useState } from "react";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);
  const isProfessional = project.category === "professional";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-xl border border-border bg-card-bg transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card-hover)]"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {/* Image area for professional projects */}
      {isProfessional && (
        <div className="relative aspect-video w-full overflow-hidden bg-bg-secondary">
          {project.image && !imgError ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="font-display text-lg font-semibold text-text-muted">
                {project.title}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-text">
          {project.title}
        </h3>
        <p className="mt-3 font-body text-sm leading-relaxed text-text-muted">
          {project.description}
        </p>

        {project.impact && (
          <p className="mt-3 font-body text-sm italic text-accent">
            {project.impact}
          </p>
        )}

        {/* Tech tags with ripple effect on card hover */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techTags.map((tag, i) => (
            <span
              key={tag}
              className="rounded-md border border-accent/30 px-2.5 py-0.5 font-mono text-xs text-text-muted transition-all duration-300 group-hover:border-accent group-hover:text-accent"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links for personal projects — slide up on hover */}
        {!isProfessional && (project.liveUrl || project.repoUrl) && (
          <div className="mt-5 flex items-center gap-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent px-3 py-1.5 font-body text-sm text-accent transition-colors hover:bg-accent hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 font-body text-sm text-text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Replace Projects.tsx with scale-up entry animation**

Replace the full contents of `src/components/Projects.tsx` with:

```tsx
"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export default function Projects() {
  const professional = projects.filter((p) => p.category === "professional");
  const personal = projects.filter((p) => p.category === "personal");

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Projects" />

        {/* Professional Work */}
        <div className="mb-16">
          <h3 className="mb-8 font-body text-xs font-medium uppercase tracking-widest text-text-muted">
            Professional Work
          </h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-2"
          >
            {professional.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        </div>

        {/* Personal Projects */}
        <div>
          <h3 className="mb-8 font-body text-xs font-medium uppercase tracking-widest text-text-muted">
            Personal Projects
          </h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid gap-8 md:grid-cols-2"
          >
            {personal.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 4: Commit**

```bash
git add src/components/ProjectCard.tsx src/components/Projects.tsx && git commit -m "feat: project cards with dynamic shadows, tag ripple, button reveal on hover"
```

---

### Task 10: Update Contact — CTA Pulse Animation

**Files:**
- Modify: `src/components/Contact.tsx`

- [ ] **Step 1: Replace Contact.tsx**

Replace the full contents of `src/components/Contact.tsx` with:

```tsx
"use client";

import { Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";
import ScrollReveal from "./ScrollReveal";
import { siteConfig } from "@/data/siteConfig";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Get in Touch" />

        <ScrollReveal className="mx-auto max-w-lg text-center">
          <p className="font-body text-base leading-relaxed text-text-muted">
            I&apos;m always interested in hearing about new opportunities and
            interesting projects. Whether you have a question or just want to say
            hello, feel free to reach out.
          </p>

          <a
            href={`mailto:${siteConfig.email}`}
            className="animate-pulse-border mt-8 inline-flex items-center gap-2 rounded-lg border-2 border-accent px-6 py-3 font-body text-base font-medium text-accent transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:animate-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Mail className="h-5 w-5" />
            Say Hello
          </a>

          <div className="mt-6 flex justify-center">
            <SocialLinks />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/Contact.tsx && git commit -m "feat: contact CTA with pulse border animation"
```

---

### Task 11: Update Footer — Back-to-Top Button

**Files:**
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Replace Footer.tsx**

Replace the full contents of `src/components/Footer.tsx` with:

```tsx
"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <p className="font-body text-sm text-text-muted">
          &copy; 2026 Thurein Soe. Built with Next.js &amp; Tailwind CSS.
        </p>
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="rounded-full border border-border p-2 text-text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/components/Footer.tsx && git commit -m "feat: footer with back-to-top button"
```

---

### Task 12: Update page.tsx — Parallax Layers Between Sections

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace page.tsx**

Replace the full contents of `src/app/page.tsx` with:

```tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParallaxLayer from "@/components/ParallaxLayer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-hidden">
        <Hero />

        {/* Parallax decorative elements */}
        <div className="relative">
          <ParallaxLayer
            speed={-0.3}
            className="-right-20 top-0 h-64 w-64 rounded-full bg-accent/[0.04] blur-3xl"
          />
          <div className="bg-bg-alt">
            <Skills />
          </div>
        </div>

        <div className="relative">
          <ParallaxLayer
            speed={0.4}
            className="-left-32 top-1/3 h-48 w-48 rounded-full bg-accent/[0.05] blur-3xl"
          />
          <Experience />
        </div>

        <div className="relative">
          <ParallaxLayer
            speed={-0.2}
            className="right-10 top-20 h-56 w-56 rounded-full bg-accent/[0.03] blur-3xl"
          />
          <ParallaxLayer
            speed={0.5}
            className="-left-16 bottom-20 h-40 w-40 rounded-full bg-accent/[0.04] blur-3xl"
          />
          <div className="bg-bg-alt">
            <Projects />
          </div>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build passes.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx && git commit -m "feat: parallax layers between sections with alternating backgrounds"
```

---

### Task 13: Final Build Verification

**Files:** None (verification only)

- [ ] **Step 1: Full build**

Run: `npm run build`
Expected: Build passes with zero errors, zero warnings.

- [ ] **Step 2: Start dev server and verify visually**

Run: `npm run dev`

Verify in browser at http://localhost:3000:
- Particles visible and interactive in hero (repulse on hover)
- Name reveals word-by-word
- Photo tilts on mouse move
- Scroll progress bar at top of page fills as you scroll
- Navbar active indicator slides between links
- Skills tags slide in from left, hover fills with accent tint
- Experience timeline fills with accent color on scroll
- Experience cards slide in from right with slight rotation
- Project cards scale up on scroll, have dynamic shadows
- Tech tags ripple accent on card hover
- Personal project buttons slide up on hover
- Contact "Say Hello" button pulses
- Footer has back-to-top button
- Parallax blobs drift at different speeds
- Skills and Projects sections have slightly different background
- Light/dark mode both work correctly
- No horizontal overflow on mobile widths

- [ ] **Step 3: Final commit if any fixes needed**

```bash
git add -A && git commit -m "fix: final polish adjustments"
```
