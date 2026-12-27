# Study Hub

One link for every HSC study tool: notes, planning and practice.

**Live: https://hsc-studies.vercel.app**

The hub is a single static page that lists each academic project as a row on a
shelf. Opening a row sends you to that project in a new tab. Nothing is
duplicated here — the hub only points at the projects, so a tool can be
redeployed or renamed without touching this repository.

It lives in `hub/` inside the HSC-Tracker repository and is deployed as its own
Vercel project, `hsc-studies`, with the repository root as the build source for
the tracker and `hub/` as the source for the shelf. The two projects are
independent: a change under `hub/` redeploys only the shelf.

## Adding a project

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
  accent: "#6B3B52",              // tints the row's icon and hover rail
  access: "open",                 // open | signin
}
```

3. Commit and push. Vercel rebuilds the page automatically.

Search, the quick switcher, the category counts and the index card are all
derived from that list, so nothing else needs editing.

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Keyboard

- `/` — focus the search field
- `⌘K` / `Ctrl K` — quick switcher
- `↑` `↓` `Enter` `Esc` — move, open and close the switcher

## Notes on access

Tools marked `access: "signin"` still appear on the shelf, with a small badge,
but they sit behind the provider's own sign-in. That is deliberate: the shelf
describes reality rather than hiding it.

## Technology

React 19, TypeScript, Vite, Lucide React and hand-written CSS. No backend, no
analytics, no tracking.
