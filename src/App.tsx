import { useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ToolRow from "./components/ToolRow";
import CommandPalette from "./components/CommandPalette";
import Footer from "./components/Footer";
import { categories, pad, projects, type Project } from "./data/projects";
import { searchProjects } from "./lib/search";
import { useTheme } from "./lib/useTheme";
import { useRecents } from "./lib/useRecents";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";

const isTypingTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
};

export default function App() {
  const { theme, toggle } = useTheme();
  const { recents, remember } = useRecents();
  const [query, setQuery] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (event.key === "/" && !isTypingTarget(event.target)) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = useMemo(() => searchProjects(projects, query), [query]);

  const recentProjects = useMemo(
    () =>
      recents
        .map((id) => projects.find((project) => project.id === id))
        .filter((project): project is Project => Boolean(project)),
    [recents],
  );

  const openProject = (id: string) => {
    remember(id);
    setPaletteOpen(false);
  };

  const shelves = categories.map((category) => ({
    ...category,
    items: projects.filter((project) => project.category === category.id),
  }));

  return (
    <TooltipProvider delayDuration={250}>
      <div className="page">
      <a className="skip-link" href="#tools">
        Skip to the shelf
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggle}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="shell">
        <Hero query={query} onQueryChange={setQuery} inputRef={searchRef} />

        {recentProjects.length > 0 && !query && (
          <section className="recents" aria-label="Recently opened">
            <span className="recents-label">Continue</span>
            {recentProjects.map((project) => {
              const Icon = project.icon;
              return (
                <Button
                  key={project.id}
                  asChild
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1.5 px-2.5 text-[0.72rem] text-muted-foreground hover:text-foreground"
                >
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => remember(project.id)}
                  >
                    <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
                    {project.name}
                  </a>
                </Button>
              );
            })}
          </section>
        )}

        <div className="catalog" id="tools">
          <h2 className="sr-only">Study tools</h2>

          {query && (
            <section className="shelf" aria-labelledby="results-title">
              <header className="shelf-head">
                <h2 id="results-title">Results</h2>
                <span className="shelf-rule" aria-hidden="true" />
                <span className="shelf-meta" aria-live="polite">
                  {pad(results.length)} found
                </span>
              </header>

              {results.length > 0 ? (
                <div className="tool-list">
                  {results.map((project, index) => (
                    <ToolRow
                      key={project.id}
                      project={project}
                      index={index + 1}
                      onOpen={openProject}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <p className="empty-title">Nothing on this shelf</p>
                  <p className="empty-text">No tool matches “{query.trim()}”.</p>
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setQuery("")}
                    className="h-auto px-0 text-[0.86rem]"
                  >
                    Show every tool
                  </Button>
                </div>
              )}
            </section>
          )}

          {!query &&
            shelves.map((shelf) => (
              <section
                className="shelf"
                key={shelf.id}
                aria-labelledby={`shelf-${shelf.id}`}
              >
                <header className="shelf-head">
                  <h2 id={`shelf-${shelf.id}`}>{shelf.title}</h2>
                  <span className="shelf-rule" aria-hidden="true" />
                  <span className="shelf-meta">{shelf.note}</span>
                </header>

                <div className="tool-list">
                  {shelf.items.map((project, index) => (
                    <ToolRow
                      key={project.id}
                      project={project}
                      index={index + 1}
                      onOpen={openProject}
                    />
                  ))}
                </div>
              </section>
            ))}
        </div>
      </main>

      <Footer />

        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          onOpenProject={openProject}
        />
      </div>
    </TooltipProvider>
  );
}
