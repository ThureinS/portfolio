"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <p className="font-body text-sm text-text-muted">
          &copy; 2026 Thurein Soe. Built with Next.js &amp; Tailwind CSS.
        </p>
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="rounded-full border border-border p-2 text-text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
