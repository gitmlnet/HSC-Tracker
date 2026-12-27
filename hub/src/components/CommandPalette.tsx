import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { CornerDownLeft, Search } from "lucide-react";
import { hostOf, projects } from "../data/projects";
import { searchProjects } from "../lib/search";

type Props = {
  open: boolean;
  onClose: () => void;
  onOpenProject: (id: string) => void;
};

export default function CommandPalette({ open, onClose, onOpenProject }: Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeRef = useRef<HTMLAnchorElement | null>(null);
  const results = useMemo(() => searchProjects(projects, query), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [active]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((current) => (results.length ? (current + 1) % results.length : 0));
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((current) =>
          results.length ? (current - 1 + results.length) % results.length : 0,
        );
        return;
      }
      if (event.key === "Enter") {
        const target = results[active];
        if (!target) return;
        event.preventDefault();
        onOpenProject(target.id);
        window.open(target.href, "_blank", "noopener,noreferrer");
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, results, active, onClose, onOpenProject]);

  if (!open) return null;

  return createPortal(
    <div
      className="palette-scrim"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Quick switcher"
      >
        <div className="palette-field">
          <Search size={17} strokeWidth={1.8} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a tool…"
            aria-label="Search study tools"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd aria-hidden="true">esc</kbd>
        </div>

        <div className="palette-list">
          {results.length === 0 && (
            <p className="palette-empty">No tool matches “{query.trim()}”.</p>
          )}

          {results.map((project, index) => {
            const Icon = project.icon;
            return (
              <a
                key={project.id}
                ref={index === active ? activeRef : null}
                className={`palette-item${index === active ? " is-active" : ""}`}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOpenProject(project.id)}
                onMouseEnter={() => setActive(index)}
                style={{ "--accent": project.accent } as CSSProperties}
              >
                <span className="palette-icon" aria-hidden="true">
                  <Icon size={15} strokeWidth={1.7} />
                </span>
                <span className="palette-copy">
                  <span className="palette-name">{project.name}</span>
                  <span className="palette-sub">{project.tagline}</span>
                </span>
                <span className="palette-host" aria-hidden="true">
                  {hostOf(project.href)}
                </span>
              </a>
            );
          })}
        </div>

        <div className="palette-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <CornerDownLeft size={11} aria-hidden="true" /> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
