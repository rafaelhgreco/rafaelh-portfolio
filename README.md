# Rafael Henrique Portfolio

Personal portfolio built with TanStack Start, React 19, Tailwind CSS v4, and Rsbuild.

## Getting Started

```bash
pnpm install
pnpm dev
```

The app runs on `http://localhost:3000`. In development, MSW mocks API requests from `src/core/mocks/handlers.ts` against endpoints under `/api`.

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the development server on port 3000 |
| `pnpm build` | Build client and SSR bundles (regenerates the route tree) |
| `pnpm start` | Serve the production build |
| `pnpm preview` | Preview the production build |
| `pnpm lint` | Run Biome lint |
| `pnpm format` | Run Biome formatter |
| `pnpm check` | Run Biome check (lint + format + imports) |

## Features

- `/` — main page with introduction and profile photo linking to Instagram
- `src/features/blog` — blog post list at `/blog`
- `src/features/projects` — projects page at `/projects`
- `src/features/list-100` — List 100 page at `/list-100`

Shared UI lives in `src/shared`, infrastructure (config, HTTP client, MSW mocks) in `src/core`, and file-based route adapters in `src/routes`.

Project conventions and architecture guides are in `docs/knowledge/guides`.
