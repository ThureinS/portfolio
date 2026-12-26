export const siteConfig = {
  name: "Thurein Soe",
  role: "Full-Stack Developer",
  intro:
    "Full-stack developer with over two years of experience, mainly in Laravel, Vue and React. Based in Pattaya, Thailand.",
  email: "thureinjarvis@gmail.com",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://portfolio-eta-seven-mh55dka0n5.vercel.app",
  socials: {
    github: "https://github.com/ThureinS",
    linkedin: "https://linkedin.com/in/thurein-soe-16b36224a",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "/#ycs", wideOnly: true },
  { label: "Experience", href: "/#experience", wideOnly: false },
  { label: "Contact", href: "/#contact", wideOnly: false },
] as const;

/** First screen: the start of the ride, and the fast way past it. */
export const heroLinks = {
  projects: { label: "See my projects", href: "#ycs" },
  experience: { label: "My experience", href: "#experience" },
} as const;

/** The same CV with and without a photo. */
export const cvDownload = {
  label: "Download CV",
  shortLabel: "CV", // in the header on the phone
  files: [
    { label: "Without photo", href: "/thurein-soe-cv.pdf" },
    { label: "With photo", href: "/thurein-soe-cv-photo.pdf" },
  ],
} as const;

export const headings = {
  experience: "Experience",
  contact: "Write to me",
} as const;

/** Under the email address on the last page. */
export const openTo = "Open to remote work and to relocation.";

export const backToTop = "Back to top";

export const notFoundText = {
  title: "Page not found",
  text: "Sorry, the page you are looking for doesn't exist or has been moved.",
  back: "Back to home",
} as const;
