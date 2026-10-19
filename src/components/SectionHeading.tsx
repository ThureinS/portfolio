"use client";

import { motion } from "motion/react";

interface SectionHeadingProps {
  title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-16"
    >
      <div className="flex items-center gap-4">
        <span className="block h-[3px] w-8 rounded-full bg-accent" aria-hidden="true" />
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
          {title}
        </h2>
      </div>
    </motion.div>
  );
}
