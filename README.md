# Jena Pantano's Portfolio

A personal portfolio site built with React, Vite, Tailwind CSS, and React Router. Every project on
the site links to a full case-study page: the problem, the approach, real bugs or design decisions
hit along the way, and what's next. Meant to double as rehearsed talking points for technical
interviews.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Outputs a static site to `dist/`.

## Routing

This uses React Router's `BrowserRouter`, so project pages get clean URLs like
`/projects/pawgress` instead of `/#/projects/pawgress`. That means the server needs to serve
`index.html` for any path so deep links and refreshes work. Already configured for the three
options below:

- **Netlify**: `public/_redirects` (copied into the build output automatically)
- **Vercel**: `vercel.json`
- **GitHub Pages**: `public/404.html` uses the standard SPA-on-GH-Pages redirect trick (GH Pages
  serves `404.html` for unknown paths; it redirects to `index.html` with the original path encoded
  in a query string, which `src/main.jsx` decodes back before the router mounts)

## Deploying (pick one, all free)

### Option A: Netlify (easiest)
1. Push this project to a GitHub repo.
2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project."
3. Connect the repo. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy. Netlify gives you a URL immediately; you can attach a custom domain later.

### Option B: Vercel
1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → "Add New Project" → import the repo.
3. Vercel auto-detects Vite. Deploy as-is.

### Option C: GitHub Pages
1. Push this project to a GitHub repo (e.g. `jpantano30/portfolio`).
2. Run `npm run build`, then deploy the `dist/` folder to a `gh-pages` branch (the `gh-pages` npm
   package or GitHub's own Pages Actions workflow both work).
3. The `404.html` redirect trick above handles client-side routing. No further config needed.

## Updating content

- `src/data/profile.js`: bio, education, skills, work experience, resume file paths.
- `src/data/projects.js`: every project card and case-study page. Add a new object to the array
  to add a new project; the site picks it up automatically. Set `featured: true` to show it in the
  top row.
- `public/resume-software-developer.pdf` and `public/resume-frontend-ux.pdf`: swap these files to
  update the downloadable resumes without touching any code.
- `public/favicon.svg`: swap for a custom logo/headshot-based icon if you want.

## Design

Light, editorial theme: paper background, near-black ink text, a single terracotta accent, serif
headings (Source Serif 4) paired with sans body text (Inter), rectangular buttons instead of
rounded pills, no gradients or glow effects. Colors and fonts are defined once as design tokens in
`src/index.css` under `@theme`, so retheming means editing that one file rather than hunting
through every component.

## Notes

- Project screenshots for Pawgress, MedManager, The CrossFit Vault, and Paisley Dog Gear & Training
  are hotlinked from their GitHub repos (`raw.githubusercontent.com`). That's fine for now, but if
  a repo is ever made private or a file is renamed, the image will break. Worth copying those
  images into `public/` directly at some point for full control.
- TrickTrack and Thrive Workout don't have a live/screenshot source, so their project pages show a
  terminal-style placeholder instead of an image.
