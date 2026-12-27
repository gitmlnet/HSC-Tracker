import { useState, type CSSProperties } from "react";
import { CornerDownLeft } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { hostOf, projects } from "../data/projects";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenProject: (id: string) => void;
};

const hint = "rounded border border-border px-1.5 py-0.5 font-mono text-[0.58rem] tracking-[0.08em]";

export default function CommandPalette({ open, onOpenChange, onOpenProject }: Props) {
  const [query, setQuery] = useState("");

  const openProject = (index: number) => {
    const project = projects[index];
    if (!project) return;

    onOpenProject(project.id);
    window.open(project.href, "_blank", "noopener,noreferrer");
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setQuery("");
        onOpenChange(next);
      }}
      title="Quick switcher"
      description="Jump straight to any study tool"
    >
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="Jump to a tool…"
        aria-label="Search study tools"
        autoComplete="off"
        spellCheck={false}
      />

      <CommandList>
        <CommandEmpty>No tool matches “{query.trim()}”.</CommandEmpty>

        <CommandGroup heading="Tools">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <CommandItem
                key={project.id}
                value={`${project.name} ${project.tagline} ${project.tags.join(" ")}`}
                onSelect={() => openProject(index)}
                style={{ "--accent": project.accent } as CSSProperties}
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-lg text-[color-mix(in_oklab,var(--accent)_80%,var(--ink))]"
                  style={{ background: "color-mix(in oklab, var(--accent) 15%, transparent)" }}
                  aria-hidden="true"
                >
                  <Icon size={16} strokeWidth={1.7} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.92rem] font-medium">
                    {project.name}
                  </span>
                  <span className="block truncate text-[0.76rem] text-muted-foreground">
                    {project.tagline}
                  </span>
                </span>

                <span className="hidden shrink-0 font-mono text-[0.62rem] tracking-[0.06em] text-muted-foreground sm:block">
                  {hostOf(project.href)}
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>

      <footer
        className="flex items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-[0.58rem] tracking-[0.12em] text-muted-foreground uppercase"
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <kbd className={hint}>↑</kbd>
          <kbd className={hint}>↓</kbd>
          <span className="ml-0.5">navigate</span>
        </span>
        <span className="flex items-center gap-1.5">
          <CornerDownLeft className="size-3" />
          open
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <kbd className={hint}>esc</kbd>
          close
        </span>
      </footer>
    </CommandDialog>
  );
}
