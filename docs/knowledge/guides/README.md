# Engineering Guides

This directory is the source of truth for how agents and humans design, write, and evolve code in **rafaelh-portfolio**.

Read this index first, then open the guide relevant to your task.

## System Snapshot

- **Purpose:** personal portfolio and playground for TanStack Start.
- **Framework:** TanStack Start + TanStack Router (file-based routing), React 19.
- **Language:** TypeScript in strict mode (`strict`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`).
- **Build:** Rsbuild (`@rsbuild/core`) with the TanStack Start and Tailwind plugins.
- **Styling:** Tailwind CSS v4 plus CSS custom properties/design tokens in `src/styles.css`.
- **Linting/formatting:** Biome (`pnpm check`, `pnpm lint`, `pnpm format`). Tabs, double quotes, organized imports.
- **Imports:** canonical alias is `#/*` -> `./src/*` (declared in `package.json#imports`). `@/*` also exists in `tsconfig.json`, but new code should prefer `#/`.
- **Package manager:** pnpm.

## Guides

| Guide | Use it for |
| --- | --- |
| [project-structure-general.md](./project-structure-general.md) | Where files belong, feature boundaries, facades, dependency direction, atomic design layout |
| [code-patterns-general.md](./code-patterns-general.md) | Naming, Clean Code, SOLID, DDD building blocks, React/Atomic Design patterns |
| [development-guide-frontend.md](./development-guide-frontend.md) | Local workflow, commands, adding routes/features/components, styling, definition of done |
| [data-and-server-guide-frontend.md](./data-and-server-guide-frontend.md) | Services, repository ports, DTO mapping, TanStack loaders, server functions, middleware, errors |
| [testing-guide-unit-general.md](./testing-guide-unit-general.md) | Test strategy, what to unit test, fakes, component/hook testing, test tooling plan |

## Non-Negotiable Rules

1. **kebab-case filenames**, with a role suffix that states what the file is:
   - `user-profile.entity.ts`
   - `create-user.use-case.ts`
   - `change-user.controller.ts`
   - `project-card.component.tsx`
   - `use-theme-mode.hook.ts`
   - `project.repository.ts`
2. **Feature-first structure:** application code lives in `src/core`, `src/shared`, or `src/features/<feature>`. Route files only wire URLs to feature entry points.
3. **Features are encapsulated:** other modules import a feature only through `src/features/<feature>/index.ts`. No deep imports across features.
4. **Dependencies point inward:** presentation -> application/use cases -> domain. Domain code has no React, router, browser, or network imports.
5. **Business rules belong in the domain/use cases**, not components, hooks, or route files.
6. **External I/O belongs in services**, behind interfaces (ports) owned by the domain/application layer.
7. **No business logic inside UI components.** Components render state and forward intent; hooks orchestrate React lifecycle; controllers/use cases own actions.
8. **One clear responsibility per file/function**, meaningful names, no dead code or commented-out blocks.
9. **Keep TypeScript strict and honest:** no `any`, no non-null assertions to silence the compiler, no unhandled promise rejections.
10. **Run `pnpm check` before considering a change complete.**

## Current Starter State

The repository still contains the TanStack starter scaffold:

- `src/components/Header.tsx`, `Footer.tsx`, `ThemeToggle.tsx` use PascalCase names and do not follow the feature/shared layout yet.
- `src/routes/index.tsx` and `about.tsx` contain page markup directly.

These are **legacy starter files**, not precedent for new code. New code MUST follow these guides. When you touch a starter file for a real task, migrate it to the conventions in the same change when the scope stays reasonable; do not perform a broad unrequested refactor while doing an unrelated task.

## For Agents

- Inspect existing code and these guides before editing.
- Prefer the smallest coherent change that satisfies the request and respects layer boundaries.
- Do not invent dependencies, test runners, or architecture layers that the project does not have. If a guide describes a target setup that is not installed yet, treat it as the convention to follow when adding that capability.
- Update the relevant guide in the same PR when you introduce a new project-wide convention.

## Precedence

When instructions conflict, follow this order:

1. Explicit user request in the current task.
2. `docs/knowledge/guides/*` (specific guide over this index).
3. Existing patterns in the feature being modified (only if they comply with the guides).
4. TanStack/React framework conventions.
