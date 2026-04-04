"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { Download } from "lucide-react";
import SocialLinks from "./SocialLinks";
import ParticleBackground from "./ParticleBackground";
import { siteConfig } from "@/data/siteConfig";
import { useState, useRef, type MouseEvent } from "react";

const NAME_DELAY = siteConfig.name.split(" ").length * 0.15;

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

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <ParticleBackground />

      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-[300px] w-[300px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:items-start md:gap-16 lg:gap-20">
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
              delay: NAME_DELAY + 0.1,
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
              delay: NAME_DELAY + 0.3,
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
              delay: NAME_DELAY + 0.5,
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
