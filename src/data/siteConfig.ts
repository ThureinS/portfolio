export const siteConfig = {
  name: "Thurein Soe",
  tagline: "Frontend Developer · Full-Stack Contributor",
  email: "thureinjarvis@gmail.com",
  location: "Yangon, Myanmar",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-eta-seven-mh55dka0n5.vercel.app",
  socials: {
    github: "https://github.com/ThureinS",
    linkedin: "https://www.linkedin.com/in/thurein-soe-16b36224a/",
  },
  resumeFileName: "thurein-soe-cv.pdf",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
