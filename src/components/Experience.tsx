"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "@/data/experience";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Experience" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="relative ml-1.5 space-y-8 border-l border-border"
        >
          {experiences.map((item) => (
            <ExperienceCard key={item.company} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
