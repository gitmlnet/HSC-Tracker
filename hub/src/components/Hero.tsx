import type { RefObject } from "react";
import { Search, X } from "lucide-react";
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
          <Search size={17} strokeWidth={1.8} aria-hidden="true" />
          <input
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
            <button
              type="button"
              className="clear-button"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
            >
              <X size={13} strokeWidth={2.2} aria-hidden="true" />
            </button>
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
