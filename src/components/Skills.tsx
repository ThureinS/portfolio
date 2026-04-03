"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/data/skills";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
            <motion.div key={group.label} variants={itemVariants}>
              <h3 className="mb-4 font-body text-xs font-medium uppercase tracking-widest text-text-muted">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-accent/30 px-3 py-1 font-mono text-sm text-text transition-colors hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
