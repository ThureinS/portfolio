"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Download } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { siteConfig } from "@/data/siteConfig";
import { useState } from "react";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-accent/[0.06] blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:items-start md:gap-16 lg:gap-20">
        {/* Text */}
        <div className="flex-1">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-display text-5xl font-bold tracking-tight text-text md:text-7xl"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="mt-4 font-body text-xl text-text-muted"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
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
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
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

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="flex-shrink-0"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
