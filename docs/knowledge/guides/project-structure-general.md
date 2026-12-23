# Project Structure Guide

## Target Directory Layout

All new application code follows this feature-first structure:

```text
src/
├── core/                       # App-wide singletons, config, HTTP client, interceptors, guards, server middleware
│   ├── config/
│   ├── errors/
│   ├── guards/
│   ├── http/
│   ├── interceptors/
│   ├── mocks/                  # MSW request handlers and browser worker setup (dev-only)
│   ├── server/
│   └── index.ts                # Public facade of core
├── shared/                     # Cross-feature, domain-agnostic UI and utilities
│   ├── components/
│   │   ├── atoms/
│   │   └── molecules/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── index.ts                # Public facade of shared
├── features/
│   ├── checkout/
│   │   ├── components/
│   │   │   ├── atoms/
│   │   │   ├── molecules/
│   │   │   └── organisms/
│   │   ├── controllers/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── value-objects/
│   │   │   ├── errors/
│   │   │   └── ports/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── use-cases/
│   │   ├── types.ts
│   │   └── index.ts            # Public facade of the feature
│   └── catalog/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types.ts
│       └── index.ts
├── routes/                     # TanStack Router file-based route adapters only
├── router.tsx
├── styles.css
└── main.tsx                    # Only when a custom Start entry is required
```

Notes about the current repository:

- TanStack Start owns the app entry today, so `src/main.tsx` does not exist yet. Add it only if you genuinely need custom client entry behavior.
- `src/routes/` is required by TanStack Router file-based routing. It is an **adapter layer**, not a place for product code.
- `src/routeTree.gen.ts` is generated. Never edit it manually.
- The minimal feature tree is `components/`, `hooks/`, `services/`, `types.ts`, `index.ts`. Add `domain/`, `use-cases/`, and `controllers/` when the feature has real business behavior. Do not create empty layers just to fill a template.

## Layer Responsibilities

### `core/`

Application-wide infrastructure that is not tied to one feature:

- configuration (`core/config/`): environment parsing, app constants, typed config
- HTTP primitives (`core/http/`): fetch wrapper/client, request/response types
- interceptors and guards (`core/interceptors/`, `core/guards/`): request/response transforms, route/access guards
- MSW mocks (`core/mocks/`): development-only request handlers (`handlers.ts`) and browser worker bootstrap (`browser.ts`); `public/mockServiceWorker.js` is the generated worker script served by Rsbuild
- server middleware (`core/server/`): TanStack Start middleware (`createMiddleware`) shared across server functions
- cross-cutting errors (`core/errors/`): infrastructure-level error types only

Rules:

- `core` MUST NOT import from `features` or `shared` UI.
- `core` MUST NOT import React components or route files.
- Expose stable API through `src/core/index.ts`; deep imports inside a feature are discouraged except for `core`'s own submodules.

### `shared/`

Reusable, domain-agnostic building blocks used by two or more features:

- `components/atoms/`: `button.component.tsx`, `input.component.tsx`, `badge.component.tsx`, `icon.component.tsx`
- `components/molecules/`: `search-field.component.tsx`, `theme-toggle.component.tsx`, `empty-state.component.tsx`
- `hooks/`: reusable hooks with no feature knowledge, e.g. `use-media-query.hook.ts`, `use-local-storage.hook.ts`
- `lib/`: pure helpers (formatters, parsers, class-name utilities)
- `types/`: shared utility types

Rules:

- `shared` MUST NOT import from `features`.
- If a component knows about checkout, projects, catalog, or any domain concept, it does not belong in `shared`.
- A shared component MUST NOT fetch data or depend on a feature's state.
- Prefer promoting a component to `shared` after a second real use, not speculatively.

### `features/<feature>/`

A feature is a vertical slice of one bounded context (for example `checkout`, `catalog`, `projects`, `contact`). It owns its UI, state, orchestration, business rules, and data adapters.

Inside a feature, dependencies flow inward:

```text
components/  ->  hooks/  ->  controllers/  ->  use-cases/  ->  domain/
                                                    ^             ^
                                                    |             |
                                                services/ --------+
                                             (implement ports from domain)
```

- `domain/`: `entities/`, `value-objects/`, `errors/`, `ports/` (interfaces only). No React, router, browser API, `fetch`, or service imports.
- `use-cases/`: one operation per use case, e.g. `create-user.use-case.ts`. Orchestrates domain objects and ports. No React/DOM imports.
- `services/`: infrastructure adapters implementing ports: HTTP repositories, server-function clients, browser storage adapters, DTO mappers.
- `controllers/`: framework-agnostic presentation orchestration, e.g. `change-user.controller.ts`. Converts UI intent into use-case calls and maps outcomes/errors into UI-friendly results. No JSX, no DOM, no React hooks.
- `hooks/`: React bindings, e.g. `use-change-user.hook.ts`. Owns loading/error state, lifecycle, subscriptions, memoization; delegates actions to controllers/use cases.
- `components/`: feature UI organized with Atomic Design (`atoms/`, `molecules/`, `organisms/`). Pages/templates may live in `components/templates/` and `components/pages/` when complex.
- `types.ts`: public types owned by the feature (view models, props, input/output contracts).
- `index.ts`: the feature's public facade.

### `routes/`

TanStack Router file-based adapters:

- Each route file defines the route (`createFileRoute`) and delegates rendering to a feature page or organism.
- Route filenames follow TanStack conventions and kebab-case: `__root.tsx`, `index.tsx`, `about.tsx`, `project-details.tsx`, `$projectId.tsx`.
- Keep route files thin: metadata (`head`), loaders/validation at the boundary, and one component reference. No markup-heavy pages, no business logic, no direct `fetch`.
- Route files may import feature public facades (`#/features/catalog`) or `shared`. They MUST NOT reach into feature internals.

## Feature Anatomy Example

```text
src/features/catalog/
├── components/
│   ├── atoms/
│   │   └── price-tag.component.tsx
│   ├── molecules/
│   │   └── product-card.component.tsx
│   └── organisms/
│       └── product-grid.component.tsx
├── controllers/
│   └── search-products.controller.ts
├── domain/
│   ├── entities/
│   │   └── product.entity.ts
│   ├── value-objects/
│   │   └── money.value-object.ts
│   ├── errors/
│   │   └── product-not-found.error.ts
│   └── ports/
│       └── product.repository.ts
├── hooks/
│   └── use-product-search.hook.ts
├── services/
│   ├── product.repository.ts
│   └── product.mapper.ts
├── use-cases/
│   └── search-products.use-case.ts
├── types.ts
└── index.ts
```

For a purely presentational section with no business rules, the same feature may contain only `components/` and `types.ts` plus `index.ts`. Add layers when they earn their place.

## Public Facade (`index.ts`)

Every feature exposes a small, intentional public API:

```ts
// src/features/catalog/index.ts
export { ProductGrid } from "./components/organisms/product-grid.component";
export { useProductSearch } from "./hooks/use-product-search.hook";
export type { ProductCardViewModel } from "./types";
```

Rules:

- Routes and other features import only from `#/features/<feature>`, never `#/features/<feature>/components/...`.
- Do not re-export everything with `export *`; explicit exports keep the boundary deliberate and avoid name collisions.
- Internal services, mappers, domain internals, and implementation details stay private unless another layer genuinely needs them.
- No circular dependencies between modules, features, or layers. If two features need to cooperate, compose them in a route/feature at a higher level or extract shared domain-agnostic code. Do not let features import each other's internals.

## Placement Decision Tree

1. Is it app-wide infrastructure (config, HTTP, middleware, guards)? -> `src/core/`.
2. Is it domain-agnostic UI/utility reused by multiple features? -> `src/shared/`.
3. Does it belong to one business capability? -> `src/features/<feature>/`.
4. Is it URL matching/metadata/loader wiring? -> `src/routes/`.

When in doubt, keep code inside the feature until a second consumer proves it is truly shared.
