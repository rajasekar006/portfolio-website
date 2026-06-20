export interface SkillCategory {
  title: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "Java", "Node.js"],
  },
  {
    title: "Web",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
  },
  {
    title: "Database",
    skills: ["MongoDB"],
  },
  {
    title: "Others",
    skills: ["UI/UX", "IoT", "Embedded Systems", "n8n", "Blockchain"],
  },
];
