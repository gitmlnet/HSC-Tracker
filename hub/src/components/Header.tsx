import { Moon, Search, Sun } from "lucide-react";
import GitHubMark from "./GitHubMark";
import type { Theme } from "../lib/useTheme";

type Props = {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
};

export default function Header({ theme, onToggleTheme, onOpenPalette }: Props) {
  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <a className="brand" href="/" aria-label="Study Hub — home">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span className="brand-text">
            <span className="brand-name">Study Hub</span>
            <span className="brand-sub">HSC · Class 11–12</span>
          </span>
        </a>

        <nav className="header-actions" aria-label="Utilities">
          <button
            type="button"
            className="search-trigger"
            onClick={onOpenPalette}
            aria-label="Search study tools"
          >
            <Search size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Search tools</span>
            <kbd aria-hidden="true">⌘K</kbd>
          </button>

          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <Sun size={17} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>

          <a
            className="icon-button"
            href="https://github.com/gitmlnet"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GitHubMark size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}
