export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: "full-time" | "volunteer";
  description: string;
  highlight?: string;
}

export const experiences: ExperienceItem[] = [
  {
    company: "Doh Eain",
    role: "Frontend Developer → Full-Stack Contributor & Scrum Master",
    period: "Feb 2025 — Present",
    type: "full-time",
    description:
      "Delivering production features end-to-end across 3 platforms. Owned the full feature lifecycle — Figma design to Vue.js/React frontend to Laravel API to production deployment. Led server migrations, initiated TypeScript adoption, and mentored newer team members.",
    highlight:
      "10+ production features shipped. 3 server migrations led. 4.5/5 performance review.",
  },
  {
    company: "Sa Map",
    role: "Frontend Web Developer",
    period: "Aug 2024 — Mar 2025",
    type: "volunteer",
    description:
      "Built frontend UI for in-house web projects in an async cross-functional team with PMs, designers, and backend developers.",
  },
  {
    company: "Code Mal",
    role: "Frontend Web Developer",
    period: "Sep 2024 — Mar 2025",
    type: "volunteer",
    description:
      "Contributed to frontend development and participated in product roadmap brainstorming with the tech team.",
  },
  {
    company: "Abank",
    role: "Functional Support → Senior Functional Support",
    period: "Dec 2021 — Feb 2025",
    type: "full-time",
    description:
      "Supported business-critical core banking operations — incident investigation, user maintenance, and cross-team coordination. Created SQL reports using Oracle DBMS, building early data and systems fluency.",
    highlight:
      "3+ years in banking operations. Built foundation in SQL, systems thinking, and working under pressure.",
  },
];
