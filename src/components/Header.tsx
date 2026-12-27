import { Moon, Search, Sun } from "lucide-react";
import GitHubMark from "./GitHubMark";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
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
            <span className="brand-sub">Project shelf</span>
          </span>
        </a>

        <nav className="header-actions" aria-label="Utilities">
          <Button
            type="button"
            variant="outline"
            onClick={onOpenPalette}
            aria-label="Search study tools"
            aria-keyshortcuts="Meta+K Control+K"
            className="size-9 gap-2 px-0 text-muted-foreground hover:text-foreground sm:h-9 sm:w-auto sm:px-3"
          >
            <Search className="size-[15px]" strokeWidth={1.8} aria-hidden="true" />
            <span className="hidden sm:inline">Search tools</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded-md border border-border px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-muted-foreground sm:inline"
            >
              ⌘K
            </kbd>
          </Button>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? (
                  <Sun className="size-[17px]" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Moon className="size-[17px]" strokeWidth={1.8} aria-hidden="true" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {theme === "dark" ? "Light theme" : "Dark theme"}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" asChild>
                <a
                  href="https://github.com/gitmlnet/HSC-Tracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Source on GitHub (opens in a new tab)"
                >
                  <GitHubMark size={17} />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Source on GitHub</TooltipContent>
          </Tooltip>
        </nav>
      </div>
    </header>
  );
}
