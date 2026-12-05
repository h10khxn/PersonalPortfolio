# hamdankhan.dev

My personal portfolio: a React + TypeScript single-page app, live at **[hamdankhan.dev](https://hamdankhan.dev)**.

## What's on it

- **Experience**: Jr. Data Analyst at Ontario Tech University (Office of the President), Protection, Control & Automation co-op at Hydro One, and Software Engineer Intern at Wouessi Digital
- **Projects**: an LLM-powered nuclear workforce skill-demand pipeline, a rock-paper-scissors AI that predicts your next move, QLoRA fine-tuning experiments, and more
- **Blog**: write-ups on CI/CD, data parsing and telemetry reliability
- **Live GitHub activity feed** pulled from the GitHub API, cached in the browser for 30 minutes

## Stack

React 18 · TypeScript · Vite 8 · Tailwind CSS · Framer Motion · React Router · Netlify (security headers + CSP in `netlify.toml`)

## Run locally

Requires Node 20.19+ or 22.12+ (Vite 8).

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build to dist/
npm run lint     # ESLint 9 (flat config in eslint.config.js)
```

## Structure

```
src/
  components/   page sections (Hero, Experience, ProjectsAndDetails, Skills, ...)
                and ui.tsx (shared Container, Stage, Tag and button styles)
  pages/        Portfolio, BlogIndex, BlogPost
  data/posts.ts blog content
public/         images, resume.pdf, robots.txt, sitemap.xml
```

Project, experience and skill data live at the top of their component files, so updating content is a one-file change.

When you add a project or blog post, also add its URL to `public/sitemap.xml`.

## Design

The home page is drawn as a process-flow diagram: each section is a numbered
`Stage` on one flowline that fills as you scroll. The palette follows
high-performance HMI practice (ISA-101), as used on SCADA screens: a grey panel,
dark ink text, process blue for flow and actions, and amber only for unfinished
work (planned, in progress). Colours live in `tailwind.config.js`. The type is
Archivo at three widths (`font-expanded` for headlines, normal for body,
`font-condensed` for data), plus JetBrains Mono inside the hero terminal.
