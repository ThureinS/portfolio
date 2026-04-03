export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Primary",
    skills: [
      "Vue.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "HTML / CSS",
      "Oracle SQL",
      "PostgreSQL",
      "Git / GitHub",
    ],
  },
  {
    label: "Growing",
    skills: [
      "React",
      "Next.js",
      "Node.js / Express",
      "shadcn/ui",
      "Redux",
      "Inertia.js",
    ],
  },
  {
    label: "Tools & Infrastructure",
    skills: [
      "Figma",
      "Linux / Nginx",
      "SSH / Server Hardening",
      "Cursor / AI-Assisted Dev",
      "ClickUp",
      "Notion",
      "Docker (Familiar)",
    ],
  },
];
