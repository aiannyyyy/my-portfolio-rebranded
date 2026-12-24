# johnadrian.dev

My developer portfolio: projects, case studies, engineering notes, and live status for each demo.

**Live site:** https://johnadrian.dev

## Features

- **Projects** with filter tabs, clickable skill chips, screenshots and short demo videos
- **Case studies** for the main projects (`/projects/[slug]`): problem, architecture and the decisions behind it
- **Engineering notes** written in Markdown (`content/notes`)
- **Role pages** (`/for/full-stack`, `/for/frontend`, `/for/backend`, `/for/dotnet`) that lead with the most relevant work
- **Live activity**: an hourly check that each live demo responds, plus recently merged pull requests from my public repos
- **AI assistant** that answers questions about my work, through a server-side route (`/api/chat`) so the API key never reaches the browser
- Light and dark themes, a local-time and availability line, Open Graph images, sitemap and robots

## Stack

- Next.js (App Router) and React, TypeScript
- Styling with CSS variables for the light and dark themes
- Groq API for the assistant
- Vercel hosting and Web Analytics
- GitHub Actions for a weekly demo health check (`.github/workflows/demo-check.yml`)

## Project structure

```
src/
  app/          routes: home, /projects/[slug], /notes/[slug], /for/[role], /api/chat
  components/   layout and page sections
  data/         content: profile, projects, case studies, skills, experience
  lib/          demo status, recently shipped, notes loader, OG image helper
content/notes/  engineering notes (Markdown)
scripts/        demo check script used by the workflow
```

Most content lives in `src/data`, so updating the site usually means editing data, not components.

## Run locally

```bash
npm install
npm run dev
```

The assistant needs a `GROQ_API_KEY` in `.env.local`. Everything else works without it.
