"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import { GitHubIcon } from "./SocialLinks";
import LiveDemoModal from "./LiveDemoModal";
import type { Project } from "@/data/projects";
import { useState } from "react";
import { safeHref } from "@/lib/utils";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const safeLiveUrl = safeHref(project.liveUrl);
  const safeRepoUrl = safeHref(project.repoUrl);

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-xl border border-border bg-card-bg transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card-hover)]"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-bg-secondary">
        {project.image && !imgError ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techTags.map((tag, i) => (
            <span
              key={tag}
              className="rounded-md border border-accent/30 px-2.5 py-0.5 font-mono text-xs text-text-muted transition-all duration-300 group-hover:border-accent group-hover:text-accent"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {(safeLiveUrl || safeRepoUrl) && (
          <div className="mt-5 flex flex-wrap items-center gap-3 opacity-100 translate-y-0 transition-all duration-300 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0">
            {safeLiveUrl && (
              <button
                onClick={() => setDemoOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent bg-accent px-3 py-1.5 font-body text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Play className="h-3.5 w-3.5" />
                Preview
              </button>
            )}
            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent px-3 py-1.5 font-body text-sm text-accent transition-colors hover:bg-accent hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
            {safeRepoUrl && (
              <a
                href={safeRepoUrl}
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

      {safeLiveUrl && (
        <LiveDemoModal
          isOpen={demoOpen}
          url={safeLiveUrl}
          title={project.title}
          onClose={() => setDemoOpen(false)}
        />
      )}
    </motion.div>
  );
}
