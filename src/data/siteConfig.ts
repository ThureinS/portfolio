export const siteConfig = {
  name: "Thurein Soe",
  tagline: "Frontend Developer · Full-Stack Contributor",
  email: "thureinjarvis@gmail.com",
  location: "Yangon, Myanmar",
  socials: {
    github: "https://github.com/ThureinS",
    linkedin: "https://www.linkedin.com/in/thurein-soe-16b36224a/",
  },
  resumeFileName: "Thurein_Soe_CV.pdf",
  meta: {
    title: "Thurein Soe — Frontend & Full-Stack Developer",
    description:
      "Thurein Soe is a frontend and full-stack developer based in Yangon, Myanmar. Building with React, Next.js, Vue.js, TypeScript, and Laravel. Explore projects, experience, and skills.",
    ogImage: "/og-image.png",
  },
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
