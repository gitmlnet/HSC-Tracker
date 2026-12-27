import type { Project } from "../data/projects";

const scoreOf = (project: Project, query: string): number => {
  const name = project.name.toLowerCase();
  if (name.startsWith(query)) return 100;
  if (name.includes(query)) return 80;
  if (project.tags.join(" ").toLowerCase().includes(query)) return 60;
  if (project.tagline.toLowerCase().includes(query)) return 40;
  if (project.category.startsWith(query)) return 20;
  return 0;
};

export const searchProjects = (list: Project[], raw: string): Project[] => {
  const query = raw.trim().toLowerCase();
  if (!query) return list;

  return list
    .map((project) => ({ project, score: scoreOf(project, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.project);
};
