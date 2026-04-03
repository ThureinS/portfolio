"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./SocialLinks";
import type { Project } from "@/data/projects";
import { useState } from "react";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProjectCard({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);
  const isProfessional = project.category === "professional";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-xl border border-border bg-card-bg"
    >
      {/* Image area for professional projects */}
      {isProfessional && (
        <div className="relative aspect-video w-full overflow-hidden bg-bg-secondary">
          {project.image && !imgError ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-accent/30 px-2.5 py-0.5 font-mono text-xs text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links for personal projects */}
        {!isProfessional && (project.liveUrl || project.repoUrl) && (
          <div className="mt-5 flex items-center gap-3">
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
