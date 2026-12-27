# Repository guide

One repository, one branch per academic project. `main` is the shelf: the page
that links every project together.

## Branches

| Branch | Contents | Deployed by |
| --- | --- | --- |
| `main` | The shelf (`src/`, Vite + React) | Vercel project `hsc-studies` |
| `tracker` | HSC Planner, a weekly-first planner PWA | Vercel project `hsc-tracker` |
| `BDMO` | BDMO papers: PDFs under `papers/<year>/`, described in its README | — |

Keep project code out of `main` and shelf code out of project branches.

`tracker` is the only planner branch. Two older lines were consolidated into it
on 2026-12-27 and deleted: `arena/06ece2f2-hsc-tracker` (a rewrite of the
planner, 24 commits) and `pwa/install-invitation` (the same 24 plus 3 more, so it
was a strict superset). `tracker` now carries the union.

`study-hub` was deleted the same day: it held the first `hub/` attempt plus the
pre-rewrite planner, and every file in it was an older copy of something `main`
or `tracker` now has. Restore with
`git push origin 5d2682d:refs/heads/study-hub` if that snapshot is ever wanted.

`BDMO` holds documents only. It has no `package.json` on purpose: its pushes are
skipped by both projects' ignored build steps, so nothing tries to build it.

## Commands (on `main`)

```bash
npm install
npm run dev       # vite dev server
npm run build     # vite build + tsc --noEmit
npm run preview   # serve dist/
```

## Vercel

| Project | ID | Root | Ignored build step |
| --- | --- | --- | --- |
| `hsc-studies` | `prj_oUloAbnfBNYN357g9UdFG13aavYj` | repository root | build only when ref is `main` |
| `hsc-tracker` | `prj_3xaXQF8KPo9Bv7G38dtRfPJF9tP7` | repository root | build only when ref is `tracker` |

Team: `team_fqALVjg6k1MxpoFO9JJgvp1k` (`vercel-be18`).

Things the API taught us:

- The project-level ignored-build-step field is `commandForIgnoringBuildStep`,
  not `ignoreCommand`. Exit 1 builds, exit 0 skips.
- `PATCH /v9/projects/{id}` accepts `rootDirectory` but rejects `link`,
  `productionBranch` and `git`. The planner project still declares `main` as its
  production branch, so production deployments for it are created explicitly:

  ```bash
  POST /v13/deployments {name: "hsc-tracker", project: <id>, target: "production",
                         gitSource: {type: "github", repoId: 1466618992, ref: "tracker"}}
  ```

  Every push to `main` is skipped for that project by the ignored build step, so
  `hsc-tracker.vercel.app` keeps serving the planner build.
- `hsc-tracker` answers on both `hsc-tracker.vercel.app` and
  `hsc-study-planner-nine.vercel.app`; they are one deployment, not two.
- The repository rename to `study-hub` needs the GitHub UI: no available token
  has admin rights on `gitmlnet/HSC-Tracker` (403 on rename).

## Stack notes

- Tailwind CSS v4 through `@tailwindcss/vite`; no `tailwind.config.js`. Theme
  tokens are declared with `@theme inline` in `src/index.css`, mapped onto the
  shelf palette from `src/styles.css`.
- `src/styles.css` is wrapped in `@layer components`. Rules outside a layer beat
  Tailwind utilities, which is why the hand-written focus ring broke shadcn
  inputs until it moved inside the layer.
- shadcn/ui components in `src/components/ui` are maintained by hand: `npx
  shadcn@latest init` hangs waiting on prompts here. `components.json` is valid,
  so `npx shadcn@latest add <component>` still works.
- TypeScript 7 removed `baseUrl`; the `@/*` alias is declared with `paths`
  alone.
- Icons are `lucide-react`; the quick switcher is `cmdk` inside a Radix dialog.

## Assets

- Icons follow one pattern in both apps: an SVG source plus PNGs rendered from
  it with Chromium (`192`, `512`, and a padded maskable variant). Only the padded
  file is declared `maskable`; the edge-to-edge artwork is `any`.
- Regenerate rather than hand-edit PNGs. The planner's first PNG icons were
  truncated PNG streams that Chrome rendered anyway but strict decoders rejected.
- The planner's service worker precaches the icons, so any icon or shell change
  needs a matching bump in both `public/sw.js` (`VERSION`) and
  `src/registerSW.ts` (`SW_VERSION`) to reach installed clients.

## Constraints

- **LEXORA is off-limits.** Do not read, modify, build or deploy
  `https://lexora-jet.vercel.app`, its repository, or the Vercel project
  `lexora` (`prj_ssUwuBBngAzww0VsvEvAYJtGVCJs`) unless the user says otherwise.
