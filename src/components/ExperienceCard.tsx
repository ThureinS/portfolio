"use client";

import { motion } from "motion/react";
import type { ExperienceItem } from "@/data/experience";

const cardVariants = {
  hidden: { opacity: 0, x: 50, rotate: 2 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

export default function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <motion.div variants={cardVariants} className="relative pl-10">
      <div className="absolute left-[-8px] top-6 h-5 w-5 rounded-full border-2 border-accent bg-bg ring-4 ring-bg transition-colors" />

      <div
        className="rounded-xl border border-border bg-card-bg p-6 transition-all duration-300 hover:border-accent/20 hover:shadow-[var(--shadow-card-hover)]"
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
