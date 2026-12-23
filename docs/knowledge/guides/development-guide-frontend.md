# Frontend Development Guide

Practical workflow for building in this TanStack Start application while respecting the guides in this folder.

## Prerequisites and Commands

Use pnpm (the repo has `pnpm-lock.yaml` and `pnpm-workspace.yaml`).

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start dev server on port `3000` (Rsbuild + TanStack Start) |
| `pnpm build` | Production build |
| `pnpm preview` | Preview the production build |
| `pnpm start` | Serve production build (`srvx`) |
| `pnpm lint` | Biome lint |
| `pnpm format` | Biome format |
| `pnpm check` | Biome lint + format + import organization checks |
| `pnpm generate-routes` | Regenerates TanStack route tree via `rsbuild build`; edit route files normally, never edit `src/routeTree.gen.ts` |

Before finishing any task, run `pnpm check`. If TypeScript feedback is needed, run `pnpm build` (the project has no standalone `typecheck` script).

## Tech Stack Facts Agents Must Know

- **TanStack Start** with React 19 and SSR/streaming defaults. No Next.js, no React Router, no Vite.
- **TanStack Router** file-based routes in `src/routes/`. Router config lives in `src/router.tsx` and `tsr.config.json`.
- **Tailwind CSS v4** compiled through `@rsbuild/plugin-tailwindcss`; theme tokens are CSS variables in `src/styles.css`. The typography plugin is enabled.
- **Biome 2** owns formatting/linting: tabs for indentation, double quotes, organized imports, recommended rules. `src/routeTree.gen.ts` and `src/styles.css` are excluded from Biome.
- **TypeScript strict mode** with `verbatimModuleSyntax`: use `import type` for type-only imports. Unused locals/parameters fail the build.
- **Import alias `#/*`** maps to `src/*` (package `imports`). Prefer `#/` in new code. Relative imports are fine within the same feature folder; do not use long `../../..` chains across layers when `#/features/<feature>/...` or `#/shared/...` is clearer.

## Standard Workflow

1. **Understand the request and locate the bounded context.** Identify the feature (`projects`, `contact`, `about`, or the one being created) and which layer changes.
2. **Check boundaries.** Re-read `project-structure-general.md` and `code-patterns-general.md` if adding files or moving logic.
3. **Model first when rules exist.** Add/adjust domain entity/value object/port and a use case before building UI.
4. **Add infrastructure if needed.** Implement/extend a service adapter and mapper; keep network/storage details out of hooks/components.
5. **Build presentation.** Hook -> molecules/organisms -> page composition. Keep route files as thin adapters.
6. **Export from the facade.** Update `src/features/<feature>/index.ts` with only the intended public API.
7. **Validate.** Run `pnpm check` and `pnpm build` for type/route generation feedback. Manually verify the affected route in dev when UI changed.
8. **Update docs.** If you add a new convention or layer, update the relevant guide.

## Adding a New Route

Routes are TanStack file-based adapters in `src/routes/`.

1. Create a kebab-case route file, e.g. `src/routes/projects.tsx` (dynamic routes: `src/routes/projects.$projectId.tsx`).
2. Define the route with `createFileRoute` and export `Route`.
3. Put the page implementation inside the owning feature (e.g. `src/features/projects/components/pages/projects-page.component.tsx`) and export it from `#/features/projects`.
4. Keep the route file limited to metadata and wiring:

```tsx
// src/routes/projects.tsx
import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "#/features/projects";

export const Route = createFileRoute("/projects")({
	head: () => ({
		meta: [{ title: "Projects | Rafael H." }],
	}),
	component: ProjectsPage,
});
```

5. Add navigation via TanStack `<Link to="/projects">`. Never hand-edit `src/routeTree.gen.ts`.

For route-level data loading, see `data-and-server-guide-frontend.md`. Loaders call feature use cases/services and return view-ready data; they do not contain business rules or markup.

## Adding a New Feature

1. Choose a short domain name in kebab-case (e.g. `src/features/contact/`).
2. Start with the minimal folders you need: `components/`, `hooks/`, `services/`, `types.ts`, `index.ts`.
3. Add `domain/`, `use-cases/`, `controllers/` when the feature has rules worth protecting or multi-step flows. One use case per operation, named `<verb>-<concept>.use-case.ts`.
4. Add the public facade `index.ts` and expose only what routes/other modules need.
5. Compose the page in `components/pages/` (or an organism) and render it from `src/routes/`.

Do not create cross-feature imports. If two features must interact, compose them in a route or in a higher-level feature that owns both.

## Adding a Component

1. Decide Atomic level and ownership:
   - domain-agnostic primitive -> `src/shared/components/atoms|molecules/`
   - feature-specific UI -> `src/features/<feature>/components/atoms|molecules|organisms/`
2. File name: `<name>.component.tsx`; export a named component (`export function ProjectCard(...)`), not default.
3. Keep it presentational: typed props, events out, no fetching, no use-case calls, no router imports unless it is a page-level organism (prefer receiving `href`/handlers or using `Link` in a feature organism).
4. Use Tailwind utilities and existing tokens from `src/styles.css`. Ensure semantic HTML, labels, focus states, and keyboard interaction.
5. If it needs state/side effects, create or reuse a hook in the feature (or `shared/hooks` if domain-agnostic) and call it from the page/organism, or expose a focused stateful wrapper while keeping atoms pure.

Example presentational molecule:

```tsx
// src/features/projects/components/molecules/project-card.component.tsx
import { Link } from "@tanstack/react-router";
import type { ProjectCardViewModel } from "../../types";

interface ProjectCardProps {
	project: ProjectCardViewModel;
}

export function ProjectCard({ project }: ProjectCardProps) {
	return (
		<article className="island-shell rounded-2xl p-5">
			<h2 className="text-base font-semibold text-text">{project.title}</h2>
			<p className="text-sm text-text-subtle">{project.summary}</p>
			<Link
				to="/projects/$projectId"
				params={{ projectId: project.id }}
				className="hover-underline text-sm font-semibold text-link"
			>
				View project
			</Link>
		</article>
	);
}
```

## Adding a Hook

- File: `use-<name>.hook.ts`, named export `use<Name>`.
- Hooks may own React lifecycle, local state, effects, subscriptions, and memoization. They delegate business actions to controllers/use cases; they do not call `fetch` or build API URLs directly.
- Keep the returned object explicit and stable: `{ status, data, error, actions }` or similar.
- SSR safety: never access `window`/`document`/`localStorage` at module top level or unconditionally during render.
- Clean up listeners/timers in effect cleanup.
- For cross-feature reusable hooks with no domain knowledge, place them in `src/shared/hooks/`.

## Adding a Service / Data Adapter

- Services implement domain/application ports and translate DTOs <-> domain types via mappers (`*.mapper.ts`).
- Network access goes through `src/core/http` (create the shared client there if it does not exist yet) or TanStack Start server functions, not ad-hoc `fetch` calls scattered across hooks/components.
- Map transport errors to typed errors with actionable context; never leak raw DTO shapes into components.
- Full details and server-function/middleware rules are in `data-and-server-guide-frontend.md`.

## Styling Rules

- Tailwind utilities are the default. Reuse existing semantic color tokens (`text-text`, `text-text-subtle`, `bg-box`, `text-link`, `border-line`, etc.) and helper classes defined in `src/styles.css` (`page-wrap`, `island-shell`, `island-kicker`, `display-title`, `hover-underline`).
- Do not introduce inline `style` except for dynamic values that cannot be expressed with classes (e.g. staggered animation delay).
- Do not add raw hex colors in components; add a CSS variable + `@theme inline` token in `src/styles.css` when a new role is needed.
- Theme modes (`light`, `dark`, `auto`) are driven by the `html` class/data attribute and CSS variables. Verify both themes when changing colors/surfaces.
- Keep responsive behavior mobile-first (`sm:`, `md:`, `lg:`), and avoid layout regressions from absolute positioning.

## MSW Mocks

- Handlers live in `src/core/mocks/handlers.ts`; add endpoints there using `http` and `HttpResponse` from `msw`.
- `src/core/mocks/browser.ts` exports `startMocking()`, which starts the browser worker with `onUnhandledFrame: "bypass"`.
- `src/client.tsx` is the custom TanStack Start client entry: it awaits `startMocking()` only when `import.meta.env.DEV` is true before hydrating the app, then renders `<StartClient />`. Production builds hydrate directly without loading mocks.
- The worker script is generated at `public/mockServiceWorker.js` (`pnpm exec msw init public --save`); re-run that command after upgrading `msw`.
- Features consume mocked endpoints through `src/core/http/http-client.ts` (`httpClient`) with feature services—never direct `fetch` in components/hooks.

## Migrating Legacy Starter Files

The starter files (`src/components/*.tsx`, page markup inside `src/routes/index.tsx` and `about.tsx`) predate these conventions. Do not copy their style.

When a task touches one of them:

- Move reusable presentational pieces into `src/shared/components/` or a feature with kebab-case + `.component.tsx` names.
- Move feature-specific logic into a feature; split hooks (`use-theme-mode.hook.ts`) from UI (`theme-toggle.component.tsx`).
- Replace in-app `<a href>` with TanStack `<Link>`.
- Keep changes scoped to what the task needs; do not mass-migrate unrelated files in the same change.

## Definition of Done

- [ ] Behavior matches the request; edge cases and error states handled explicitly.
- [ ] Files/folders follow kebab-case and layering guides; feature facade updated when public API changes.
- [ ] No business logic in components/routes; no infrastructure in domain/use-cases.
- [ ] Accessible markup and responsive layout verified for UI changes.
- [ ] `pnpm check` passes; `pnpm build` passes when types/routes/config changed.
- [ ] Relevant unit tests added or updated once the test stack exists (see `testing-guide-unit-general.md`).
- [ ] Guides updated if a project-wide convention changed.
