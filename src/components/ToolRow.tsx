import type { CSSProperties } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { hostOf, pad, type Project } from "../data/projects";

type Props = {
  project: Project;
  index: number;
  onOpen: (id: string) => void;
};

export default function ToolRow({ project, index, onOpen }: Props) {
  const Icon = project.icon;

  return (
    <a
      className="tool"
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onOpen(project.id)}
      style={{ "--accent": project.accent } as CSSProperties}
    >
      <span className="tool-index" aria-hidden="true">
        {pad(index)}
      </span>

      <span className="tool-icon" aria-hidden="true">
        <Icon size={19} strokeWidth={1.6} />
      </span>

      <span className="tool-body">
        <span className="tool-heading">
          <span className="tool-title">{project.name}</span>
          {project.access === "signin" && (
            <Badge variant="brass" size="sm" className="font-mono tracking-[0.1em] uppercase">
              <Lock strokeWidth={2.4} aria-hidden="true" />
              Sign-in
            </Badge>
          )}
        </span>

        <span className="tool-tagline">{project.tagline}</span>

        <span className="tool-tags">
          {project.tags.map((tag) => (
            <span className="tool-tag" key={tag}>
              {tag}
            </span>
          ))}
        </span>
      </span>

      <span className="tool-host" aria-hidden="true">
        {hostOf(project.href)}
      </span>

      <span className="tool-go" aria-hidden="true">
        <ArrowUpRight size={16} strokeWidth={1.9} />
      </span>

      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
