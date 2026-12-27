import {
  BookOpenText,
  CalendarCheck2,
  Languages,
  type LucideIcon,
} from "lucide-react";

export type CategoryId = "notes" | "planning" | "practice";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  href: string;
  category: CategoryId;
  tags: string[];
  icon: LucideIcon;
  accent: string;
  access: "open" | "signin";
};

export const categories: { id: CategoryId; title: string; note: string }[] = [
  { id: "notes", title: "Notes & references", note: "Read" },
  { id: "planning", title: "Planning & tracking", note: "Track" },
  { id: "practice", title: "Practice & revision", note: "Drill" },
];

export const projects: Project[] = [
  {
    id: "super-notes",
    name: "HSC Super Notes",
    tagline:
      "Question maps with complete worked solutions, shortcuts and calculator tricks for Physics, Chemistry and Higher Math.",
    href: "https://hsc-super-notes.vercel.app",
    category: "notes",
    tags: ["Physics", "Chemistry", "Higher Math", "Bangla"],
    icon: BookOpenText,
    accent: "#1E4A3B",
    access: "open",
  },
  {
    id: "planner",
    name: "HSC Planner",
    tagline:
      "Plan the week, log each study session in seconds, and watch real progress add up — offline, on any device.",
    href: "https://hsc-tracker.vercel.app",
    category: "planning",
    tags: ["Timetable", "Study log", "Progress", "Offline"],
    icon: CalendarCheck2,
    accent: "#3A4E8C",
    access: "open",
  },
  {
    id: "lexora",
    name: "LEXORA",
    tagline:
      "Build HSC English vocabulary through mixed, spaced practice with instant feedback on every answer.",
    href: "https://lexora-jet.vercel.app",
    category: "practice",
    tags: ["Vocabulary", "Spaced revision", "Quizzes"],
    icon: Languages,
    accent: "#7A3B52",
    access: "signin",
  },
];

export const hostOf = (href: string): string => new URL(href).host;

export const pad = (n: number): string => String(n).padStart(2, "0");
