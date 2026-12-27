# study-hub

One repository for every HSC study project. `main` holds the shelf that links
them together; every project lives on its own branch, so the repository stays
light and a project can be rewritten without disturbing anything else.

| What | Where |
| --- | --- |
| Shelf (this branch) | https://hsc-studies.vercel.app |
| HSC Planner | https://hsc-tracker.vercel.app · branch `tracker` |

## Branch model

| Branch | Contents | Vercel project |
| --- | --- | --- |
| `main` | The shelf: a single static page that indexes every project | `hsc-studies` |
| `tracker` | HSC Planner: weekly-first study planner PWA | `hsc-tracker` |
| `BDMO` | BDMO papers, as PDFs under `papers/<year>/` | — |

A branch is the unit of work. `main` never holds application code for an
individual project: it holds the shelf, which is intentionally small and
data-driven. Switching branch is switching project.

```bash
git switch tracker      # work on the planner
git switch main         # work on the shelf
```

## The shelf

A single page listing each project as a row on a shelf. Opening a row sends you
to that project in a new tab, so a tool can be redeployed or renamed without
touching this repository.

- **Stack:** Vite, React 19, TypeScript.
- **UI:** Tailwind CSS v4 with [shadcn/ui](https://ui.shadcn.com) primitives
  (Radix UI + `cmdk`). Components live in `src/components/ui` and are owned by
  this repository — edit them freely.
- **Design system:** `src/styles.css` holds the palette, typography and layout
  rules, scoped to the `components` layer, so a shadcn utility always wins over
  a base rule without `!important`. `src/index.css` maps the shadcn tokens
  (`--background`, `--primary`, `--border`, …) onto that palette, in both
  light and dark themes.
- **Search:** the inline field filters the shelf; `⌘K` / `Ctrl+K` opens the
  quick switcher, built on `cmdk` inside a Radix dialog.

### Adding a project

1. Open `src/data/projects.ts`.
2. Add one entry to `projects`:

```ts
{
  id: "chemistry-lab",
  name: "Chemistry Lab",
  tagline: "One sentence on what the tool does and who it is for.",
  href: "https://example.vercel.app",
  category: "practice",           // notes | planning | practice
  tags: ["Organic", "Equations"], // shown as small caps under the tagline
  icon: FlaskConical,             // any lucide-react icon
  accent: "#8a5cc0",              // tints the row's icon and index
  access: "open",                 // open | signin
}
```

Categories, counts and search results update themselves.

### Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # serve the build locally
```

## HSC Planner (`tracker`)

The original project of this repository, rewritten in November 2026: the whole
week (Saturday → Friday) is planned from one board and daily study is captured
from a single line or a one-tap timer.

- **Setup:** student group (Science / Commerce / Arts), subjects, exam window,
  daily study goal.
- **Today:** exam countdown, streak, progress ring, target checklist with a
  timer, inline quick capture, week strip.
- **Weekly Planner:** seven-day board, fast plan, drag to move, carry unfinished
  targets forward, weekly review.
- **Quick entry:** `Physics ch 3 45m` style syntax, plus a `Ctrl/Cmd + K`
  command palette.
- **Insights and History:** subject distribution, chapter coverage, eight-week
  trend, consistency heatmap, searchable sessions with CSV export.
- **Data:** IndexedDB with a localStorage fallback, automatic migration from the
  v1 format, JSON backup and restore.
- **Installable:** versioned service worker, offline app shell, in-app user
  guide.

```bash
git switch tracker
npm install
npm run dev
```

It deploys to the `hsc-tracker` Vercel project, which also answers on
`hsc-study-planner-nine.vercel.app`. Both hostnames are the same deployment.

## Deployment

| Vercel project | Branch | Root directory | Serves |
| --- | --- | --- | --- |
| `hsc-studies` | `main` | repository root | `hsc-studies.vercel.app` |
| `hsc-tracker` | `tracker` | repository root | `hsc-tracker.vercel.app`, `hsc-study-planner-nine.vercel.app` |

Pushes to `main` build the shelf only. The planner builds from its own branch,
so shelf commits never redeploy it.

## Repository layout

```
index.html            shelf entry point
src/
  App.tsx             page composition
  components/         Header, Hero, ToolRow, CommandPalette, Footer
  components/ui/      shadcn/ui primitives (button, badge, dialog, command, …)
  data/projects.ts    the index of every project
  lib/                search, theme and recents helpers
  index.css           Tailwind entry + shadcn token mapping
  styles.css          shelf design system
public/               manifest and icons
```

## Not in this repository

[LEXORA](https://lexora-jet.vercel.app) is a separate project with its own
repository and Vercel configuration. Nothing here reads, writes or deploys it.
