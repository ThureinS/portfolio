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
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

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
              <ExperienceCard key={item.company} item={item} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
