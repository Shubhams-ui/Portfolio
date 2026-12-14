# Shubham — Applied AI Engineer

Portfolio for Shubham — Applied AI Engineer, Computer Vision & Agentic AI
Developer. Built with Next.js App Router, TypeScript and Tailwind CSS v4, and
shipped as a fully static export.

## Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- Tailwind CSS v4
- `motion` for transitions, `lucide-react` for icons
- Geist Sans / Geist Mono

## Scripts

```bash
npm install
npm run dev        # local dev server on :3000
npm run build      # static export to out/
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

There is no `start` script: the deployable artifact is the generated `out/`
folder, not a Node server.

## Structure

```
src/app/            routes, metadata, sitemap, robots, JSON-LD
src/components/     layout, sections, project visuals, UI primitives
src/data/           project content (three case studies)
src/lib/            site config, schema helpers
public/             resume.pdf, favicon, static assets
design/             OG card source (design/og-card.html)
```

All content lives in `src/lib/site.ts` and `src/data/projects.ts`, so copy
changes do not require touching components.

## Resume

The published resume is the one-page PDF at `public/resume.pdf`. The hero,
navbar, mobile menu and contact panel link to it with `target="_blank"`, so it
opens in the browser's PDF viewer where it can be downloaded or printed.
`resume.available` in `src/lib/site.ts` gates the control so it never points at a
missing file.

To update the resume, replace `public/resume.pdf` with the new export and keep
the filename. The published copy has the Expense Tracker project removed so the
resume matches the three-project portfolio; if you replace the file with a fresh
export, remove that project again before publishing.

## Deployment (GitHub Pages)

The site is served from `https://<owner>.github.io/<repo>/`, so it is built with
a base path. `next.config.ts` and `src/lib/site.ts` read the same two variables:

| Variable                | Value for this repo                |
| ----------------------- | ---------------------------------- |
| `NEXT_PUBLIC_BASE_PATH` | `/Portfolio`                       |
| `NEXT_PUBLIC_SITE_URL`  | `https://shubhams-ui.github.io`     |

`.github/workflows/deploy.yml` builds on every push to `main` and publishes
`out/` with GitHub Pages. It sets both variables from the repository context, so
nothing needs to be configured per environment.

**One-time setup:** in the repository, open **Settings → Pages** and set
**Source** to **GitHub Actions**. The first workflow run will then publish the
site. Every later push to `main` redeploys automatically.

To build the same artifact locally:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/Portfolio"
$env:NEXT_PUBLIC_SITE_URL="https://shubhams-ui.github.io"
npm run build
```

Without those variables the build targets the site root (`/`), which is what a
custom domain or a `*.github.io` user page needs.

## Notes

- `out/` and `.next/` are ignored; only source is committed.
- Local review scripts and screenshots live in `review/`, also ignored.
- No analytics, trackers or third-party scripts are loaded.
