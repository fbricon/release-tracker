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
bun install
bun run dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `bun run dev`        | Start Vite dev server                |
| `bun run build`      | Type-check and build for production  |
| `bun run test`       | Run tests                            |
| `bun run test:watch` | Run tests in watch mode              |
| `bun run lint`       | Lint and check formatting with Biome |
| `bun run format`     | Format with Biome                    |
| `bun run check`      | Run tsc + Biome + tests              |

## Tech Stack

- React 19 + TypeScript 7
- Vite
- Bun (package manager & script runner)
- Recharts (bar chart)
- Lucide React (icons)
- Tailwind CSS v4
- Vitest + Testing Library
- Biome (linting & formatting)
