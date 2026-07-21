# Release Tracker

A GitHub release download manifest — fetches release data from the GitHub Releases API and displays download stats, charts, and per-asset breakdowns with configurable file type filters.

## Features

- Live release data from any public GitHub repo
- Download stats with bar chart visualization
- Configurable file type filters (toggle built-in categories, add custom extensions)
- Filename search across assets
- Light/dark theme toggle
- Purple GitHub-inspired color scheme with gradient accents

## Getting Started

```bash
pnpm install
pnpm dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Start Vite dev server                |
| `pnpm build`        | Type-check and build for production  |
| `pnpm test`         | Run tests                            |
| `pnpm test:watch`   | Run tests in watch mode              |
| `pnpm lint`         | Lint with ESLint                     |
| `pnpm format`       | Format with Prettier                 |
| `pnpm format:check` | Check formatting                     |
| `pnpm check`        | Run tsc + eslint + tests             |

## Tech Stack

- React 19 + TypeScript
- Vite
- Recharts (bar chart)
- Lucide React (icons)
- Tailwind CSS v4
- Vitest + Testing Library
- ESLint + Prettier
