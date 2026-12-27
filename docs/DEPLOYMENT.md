# Deployment notes

The planner is deployed on Vercel from branch `tracker` of `gitmlnet/HSC-Tracker`.

| | |
| --- | --- |
| Vercel project | `hsc-tracker` (`prj_3xaXQF8KPo9Bv7G38dtRfPJF9tP7`) |
| Branch | `tracker` |
| Root directory | repository root |
| Live aliases | https://hsc-tracker.vercel.app · https://hsc-study-planner-nine.vercel.app |

Both aliases point at the same project and the same deployment; either can be
shared. Per-deployment URLs such as
`hsc-tracker-xxxx-vercel-be18.vercel.app` are protected by the team's SSO policy
and redirect to a Vercel login page — that is why a deployment link can look
blank while an alias works.

## How a change reaches production

1. Commit and push to `tracker`.
2. Create the production deployment for that branch:

   ```bash
   curl -X POST -H "Authorization: Bearer $VERCEL_TOKEN" -H "Content-Type: application/json" \
     -d '{"name":"hsc-tracker","project":"prj_3xaXQF8KPo9Bv7G38dtRfPJF9tP7",
          "target":"production",
          "gitSource":{"type":"github","repoId":1466618992,"ref":"tracker"}}' \
     "https://api.vercel.com/v13/deployments?teamId=team_fqALVjg6k1MxpoFO9JJgvp1k"
   ```

   The project still declares `main` as its production branch, but its ignored
   build step (`commandForIgnoringBuildStep`) skips every ref except `tracker`,
   so pushes to `main` — which now carries the Study Hub shelf — never overwrite
   this app. Pointing the dashboard's production branch at `tracker` would remove
   the need for the explicit call; the API refuses that field.

## Build

```bash
npm install
npm run build     # vite build + tsc --noEmit
npm run preview
```

`vite.config.ts` sets `base: "./"`, so the build also works under a subpath.

## GitHub Pages

Not enabled, and not needed. The Pages workflow that targeted pushes to `main`
was deleted on 2026-12-27: `main` holds the shelf, not this app. Vercel is the
single deployment target, and `https://gitmlnet.github.io/HSC-Tracker/` returns
404.
