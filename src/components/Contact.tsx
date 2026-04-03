"use client";

import { Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";
import ScrollReveal from "./ScrollReveal";
import { siteConfig } from "@/data/siteConfig";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Get in Touch" />

        <ScrollReveal className="mx-auto max-w-lg text-center">
          <p className="font-body text-base leading-relaxed text-text-muted">
            I&apos;m always interested in hearing about new opportunities and
            interesting projects. Whether you have a question or just want to say
            hello, feel free to reach out.
          </p>

          <a
            href={`mailto:${siteConfig.email}`}
            className="animate-pulse-border mt-8 inline-flex items-center gap-2 rounded-lg border-2 border-accent px-6 py-3 font-body text-base font-medium text-accent transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:animate-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Mail className="h-5 w-5" />
            Say Hello
          </a>

          <div className="mt-6 flex justify-center">
            <SocialLinks />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
