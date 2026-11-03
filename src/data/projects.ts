export interface Project {
  title: string;
  description: string;
  impact?: string;
  techTags: string[];
  category: "professional" | "personal";
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Alumni/Capstone Projects Platform",
    description:
      "Full-stack feature built end-to-end: submission flow, detail views, showcase with search and filtering, plus a complete admin management interface for CRUD and curation.",
    impact:
      "Enabled YCS to publicly showcase alumni outcomes for the first time, reducing manual coordination and increasing platform usefulness.",
    techTags: ["Vue.js", "Laravel", "Inertia.js", "Tailwind CSS", "PostgreSQL"],
    category: "professional",
    image: "/images/projects/capstone.png",
  },
  {
    title: "Ambassador Badge System",
    description:
      "Designed and shipped a complete recognition system — database schema, backend logic, admin tooling for badge CRUD and assignment, and student-facing display. Deployed to production and stabilized through iteration.",
    impact:
      "Recognition became scalable and admin-operable without engineering dependency.",
    techTags: ["Vue.js", "Laravel", "MySQL", "Figma"],
    category: "professional",
    image: "/images/projects/badge.png",
  },
  {
    title: "Booking Journey & Infrastructure",
    description:
      "Hardened the mentor booking flow end-to-end: cancel/reschedule, Google Calendar integration, automated reminder emails, OAuth security fixes. Built a staging environment and led 3 production server migrations (DigitalOcean → Hetzner) with security hardening.",
    impact:
      "Reduced production risk, restored broken OAuth flows, and made high-risk deployments safe through staging-first validation.",
    techTags: [
      "Laravel",
      "Vue.js",
      "Nginx",
      "Linux",
      "Google OAuth",
      "Supervisor",
    ],
    category: "professional",
    image: "/images/projects/booking.png",
  },
  {
    title: "Solidify (2-7-30)",
    description:
      "Production-grade spaced repetition engine implementing the 2-7-30 review algorithm (Fixed & Adaptive forgetting curves). Engineered with layered architecture, JWT rotating auth, database query optimization (EXPLAIN ANALYZE), and an isolated asynchronous email queue worker via Redis & BullMQ.",
    impact:
      "133/133 unit tests passed (Vitest), comprehensive Swagger/OpenAPI documentation, Docker Compose local orchestration, and verified zero-eviction Redis queue reliability.",
    techTags: [
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Vitest",
      "Docker",
    ],
    category: "personal",
    image: "/images/projects/solidify.png",
    liveUrl: "https://solidify-with-2-7-30-7dc4.vercel.app",
    repoUrl: "https://github.com/ThureinS/solidify-with-2-7-30",
  },
  {
    title: "Kalendar",
    description:
      "Next.js App Router project with authentication, database integrations, reusable shadcn/ui components, and production deployment on Vercel.",
    techTags: ["Next.js", "React", "Drizzle ORM", "Neon Postgres", "shadcn/ui"],
    category: "personal",
    image: "/images/projects/kalendar.png",
    liveUrl: "https://kalender-tau.vercel.app/",
    repoUrl: "https://github.com/ThureinS/kalender",
  },
  {
    title: "HireHarbor",
    description:
      "React application with job-board features, deployed workflow, and documented setup with security considerations. Built to demonstrate end-to-end React project ownership.",
    techTags: ["React", "Vite", "Supabase", "Tailwind CSS", "Clerk"],
    category: "personal",
    image: "/images/projects/hireharbor.png",
    liveUrl: "https://hire-harbor-roan.vercel.app/",
    repoUrl: "https://github.com/ThureinS/hire-harbor",
  },
];
