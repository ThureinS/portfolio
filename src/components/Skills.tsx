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
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const tagContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

const tagVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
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
