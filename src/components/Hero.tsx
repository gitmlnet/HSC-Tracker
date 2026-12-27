import type { RefObject } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pad, projects } from "../data/projects";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

const openCount = projects.filter((p) => p.access === "open").length;
const signInCount = projects.length - openCount;

export default function Hero({ query, onQueryChange, inputRef }: Props) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-main">
        <p className="eyebrow">Academic shelf</p>

        <h1 id="hero-title">
          Every study tool,
          <em>one door.</em>
        </h1>

        <p className="lede">
          Notes, planning and practice for the HSC syllabus — gathered on a single
          page, so no link ever gets lost again.
        </p>

        <div className="hero-search">
          <Search className="size-[17px] shrink-0 text-muted-foreground" strokeWidth={1.8} aria-hidden="true" />
          <Input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search notes, planner, vocabulary…"
            aria-label="Search study tools"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
              className="size-7 shrink-0"
            >
              <X className="size-[13px]" strokeWidth={2.2} aria-hidden="true" />
            </Button>
          )}
        </div>

        <p className="hero-hint">
          Press <kbd>/</kbd> to search <span aria-hidden="true">·</span>{" "}
          <kbd>⌘K</kbd> for the quick switcher
        </p>
      </div>

      <aside className="index-card" aria-label="Shelf index">
        <div className="index-card-head">
          <span>Index</span>
          <span>HSC</span>
        </div>
        <dl>
          <div>
            <dt>Tools</dt>
            <dd>{pad(projects.length)}</dd>
          </div>
          <div>
            <dt>Open access</dt>
            <dd>{pad(openCount)}</dd>
          </div>
          <div>
            <dt>With sign-in</dt>
            <dd>{pad(signInCount)}</dd>
          </div>
        </dl>
        <p className="index-card-foot">One link. Every shelf.</p>
      </aside>
    </section>
  );
}
