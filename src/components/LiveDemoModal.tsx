"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, X } from "lucide-react";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface LiveDemoModalProps {
  isOpen: boolean;
  url: string;
  title: string;
  onClose: () => void;
}

export default function LiveDemoModal({
  isOpen,
  url,
  title,
  onClose,
}: LiveDemoModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogA11y(isOpen, panelRef, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm md:p-8"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Live preview of ${title}`}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-card-bg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
              <p className="truncate font-body text-sm font-medium text-text">
                {title} — live preview
              </p>
              <div className="flex items-center gap-1">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${title} in a new tab`}
                  className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close preview"
                  className="rounded-lg p-2 text-text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={url}
              title={`${title} live preview`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms"
              className="h-full w-full flex-1 bg-white"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
