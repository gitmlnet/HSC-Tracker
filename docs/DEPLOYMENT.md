# DEPLOYMENT.md — Vercel

## Live
- Production URL: https://bdmo-ascend.vercel.app
- Vercel project: `bdmo-ascend` (team `vercel-be18`)
- Inspect: https://vercel.com/vercel-be18/bdmo-ascend
- Source repo: github.com/gitmlnet/study-hub (repo renamed from HSC-Tracker) (branch `BDMO`)

## How it builds
- Vercel detects Vite: Build `npm run build`, Output `dist/` (see vercel.json).
- App is a static SPA with hash routing (no server rewrites needed).

## Deploy commands
- Manual production deploy from a clean checkout of BDMO:
  `npx --yes vercel@latest deploy --prod --yes --name bdmo-ascend --token $VERCEL_TOKEN`
- Local preview: `npm run build && npm run preview` (port 12000).

## Note on auto-deploy branch
The GitHub integration currently has `link.productionBranch = main`. To make pushes
to `BDMO` auto-deploy to production, set it in the dashboard:
Settings -> Git -> Production Branch -> `BDMO`. (The REST API rejected
productionBranch/link/gitBranch updates when attempted via CLI token; use the dashboard.)

Until then: pushes to BDMO create Preview deployments; run the manual deploy command
(or "Redeploy" in the dashboard) to publish.
