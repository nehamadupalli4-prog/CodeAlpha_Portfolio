# Neha Madupalli — Portfolio

A premium, animated personal portfolio built with **React + TypeScript + Vite**.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The static site is output to `dist/`.

---

## Adding your project screenshots & certificate images

You don't need to touch any component code — just drop image files into the
right folder and reference the filename in the matching data file.

1. **Projects** → put images in `src/assets/projects/` (e.g. `calculator.png`),
   then open `src/data/projects.ts` and set `image: 'calculator.png'` on the
   matching project object.
2. **Certifications** → put images in `src/assets/certificates/` (e.g.
   `future-interns.jpg`), then open `src/data/certifications.ts` and set
   `image: 'future-interns.jpg'` on the matching certificate object.

Until an image is added, each card shows a themed gradient placeholder with an
icon, so the site always looks complete.

## Resume

A complete 2-page resume PDF is already included at `public/resume.pdf`, built from
your resume content and styled to match the site. Clicking **Download Resume** (in
the hero or navbar) opens an in-page preview of the PDF with a **Download PDF** button
inside — it doesn't download immediately, it shows the resume first.

To update it, replace `public/resume.pdf` with a new file (same filename) — no code
changes needed. If you want the *content* changed, edit `resume-source/resume.html`
(included alongside this project) and re-export it to `public/resume.pdf` using any
HTML-to-PDF tool, or send me the changes and I'll regenerate it.

## Adding real GitHub / Live Demo links

Open `src/data/projects.ts` and set `githubUrl` / `demoUrl` per project.

## Customizing

- **Colors** — `src/index.css`, under `:root` (`--color-primary`, `--color-secondary`, `--color-accent`, `--color-bg`).
- **Fonts** — already wired to Sora, Space Grotesk, and JetBrains Mono via Google Fonts in `index.html`.
- **Content** — `src/data/*.ts` for skills, projects, experience, certifications.
- **Contact form** — currently opens the visitor's email client pre-filled (no backend). Swap the `handleSubmit` logic in `src/sections/Contact.tsx` for a real endpoint (e.g. Formspree, EmailJS) whenever you're ready.

## Deploying

Any static host works great:

- **Vercel** — import the repo, framework preset "Vite", zero config needed.
- **Netlify** — build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — build, then push the contents of `dist/` to a `gh-pages` branch (or use the `gh-pages` npm package).

## Tech stack

- React 19 + TypeScript + Vite
- Plain CSS with design tokens (no UI framework) for full control over the glassmorphism/gradient look
- `lucide-react` for icons
- IntersectionObserver-driven scroll reveals, a canvas data-node background, custom cursor, typing effect, and animated counters — all hand-built, no animation library dependency
