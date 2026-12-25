export interface Job {
  company: string;
  titles: { title: string; dates: string }[];
  text: string;
}

export const jobs: Job[] = [
  {
    company: "Doh Eain",
    titles: [
      { title: "Full-Stack Developer", dates: "Jul 2026 to now" },
      { title: "Frontend Developer", dates: "Feb 2025 to Jul 2026" },
    ],
    text: "I joined as a front-end developer and grew into looking after the whole platform, from building features to running the servers.",
  },
  {
    company: "A bank",
    titles: [
      { title: "Senior Functional Support", dates: "Dec 2023 to Feb 2025" },
      { title: "Functional Support", dates: "Dec 2021 to Dec 2023" },
    ],
    text: "I wrote SQL reports that teams used for daily work and decisions, and worked with other teams to solve problems in the core banking system.",
  },
  {
    company: "Sa Map",
    titles: [
      {
        title: "Frontend Web Developer, volunteer",
        dates: "Aug 2024 to Mar 2025",
      },
    ],
    text: "I built the first pages of a learning management system in React, as part of a team.",
  },
];
