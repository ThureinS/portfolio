export interface Job {
  title: string;
  company: string;
  dates: string;
  /** The title before a promotion at the same company. */
  before?: { title: string; dates: string };
  /** What the whole job was about, above the single points. */
  summary?: string;
  points: { label: string; text: string }[];
}

export const jobs: Job[] = [
  {
    title: "Full-Stack Developer",
    company: "Doh Eain",
    dates: "Jul 2026 to now",
    before: { title: "Frontend Developer", dates: "Feb 2025 to Jul 2026" },
    summary:
      "I joined as a front-end developer and grew into looking after the whole Young City Shapers platform, from building features to running the servers.",
    points: [
      {
        label: "Features",
        text: "Designed and built new features across the platform, including a mentorship system, events and an analytics dashboard for staff.",
      },
      {
        label: "Servers",
        text: "Moved three live servers to a new hosting provider and automated the deployments of the platform.",
      },
      {
        label: "Security",
        text: "Carried out security testing on the platform and strengthened its access control, login and input handling.",
      },
      {
        label: "Code quality",
        text: "Modernised an older codebase by moving it to TypeScript and the latest Laravel, and introduced automated testing and CI.",
      },
      {
        label: "Built with",
        text: "Laravel, Vue, TypeScript, MySQL, Redis, Docker",
      },
    ],
  },
  {
    title: "Senior Functional Support",
    company: "A bank, Yangon, Myanmar",
    dates: "Dec 2023 to Feb 2025",
    before: { title: "Functional Support", dates: "Dec 2021 to Dec 2023" },
    points: [
      {
        label: "Reports",
        text: "Wrote and maintained SQL reports on an Oracle database, which internal teams used for daily operations and decisions.",
      },
      {
        label: "Problems",
        text: "Investigated problems in the core banking system and worked with other teams to solve them.",
      },
    ],
  },
  {
    title: "Frontend Web Developer",
    company: "Sa Map, volunteer",
    dates: "Aug 2024 to Mar 2025",
    points: [
      {
        label: "React",
        text: "Built the first pages of a learning management system in React as part of a team, and made them responsive on desktop and mobile.",
      },
    ],
  },
];
