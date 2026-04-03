"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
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
