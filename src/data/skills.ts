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
      "Redis",
      "BullMQ",
      "shadcn/ui",
      "Inertia.js",
      "Redux",
    ],
  },
  {
    label: "Tools & Infrastructure",
    skills: [
      "Docker",
      "Swagger / OpenAPI",
      "Vitest",
      "Linux / Nginx",
      "SSH / Server Hardening",
      "Figma",
      "Cursor / AI-Assisted Dev",
      "ClickUp",
      "Notion",
    ],
  },
];
