# Data and Server Guide (Frontend)

Rules for fetching data, talking to server code, and keeping infrastructure out of UI and domain layers in this TanStack Start app.

## Core Principles

1. **Components and hooks never call `fetch` directly.** Data access goes through a feature service/repository adapter.
2. **Domain/use cases depend on ports, not transport.** Ports are interfaces in `src/features/<feature>/domain/ports/`. Services in `services/` implement them.
3. **Validate and map at the boundary.** External data (API, server function result, URL search params, forms) is `unknown`/DTO until validated and mapped to domain objects or view models. No DTOs leaking into components.
4. **Errors are typed and meaningful.** Surface expected failures (not found, conflict, validation) as typed errors; map them to UI states/messages at the presentation boundary.
5. **Keep secrets and privileged logic on the server.** Anything requiring secrets, filesystem, database, or trusted validation runs in a TanStack Start server function or API route, never imported into client code.

## Layer Map for Data Flow

```text
Route loader / hook
        |
        v
Controller / use case        <- application rules, no transport details
        |
        v
Port (interface in domain)   <- contract owned by the inner layer
        |
        v
Service adapter (services/)  <- HTTP / server function / storage
        |
        v
core/http | TanStack server function | browser API
```

- A **service** translates one external boundary. It should not contain business workflows.
- A **use case** orchestrates domain objects and ports for one operation.
- A **mapper** (`*.mapper.ts`) converts DTO -> domain and domain/view model -> payload. Keep DTO types near the service or in `types.ts`; keep domain types in `domain/`.

## Using the Core HTTP Client

`src/core/http/` owns shared request/response primitives and interceptors/guards. If it does not exist yet and the task needs HTTP, create a minimal typed client there and expose it via `src/core/index.ts`:

- Base URL/config parsed once in `src/core/config/`.
- One fetch wrapper handling JSON headers, non-2xx responses, and error normalization.
- Interceptors such as auth headers or request ids live in `src/core/interceptors/`.
- Never scatter `fetch(...)` calls across features.

Example service shape:

```ts
// src/features/catalog/services/product.repository.ts
import { httpClient } from "#/core/http/http-client";
import type { ProductRepository } from "../domain/ports/product.repository";
import { toProduct } from "./product.mapper";
import type { ProductDto } from "../types";

export class HttpProductRepository implements ProductRepository {
	async findById(id: string) {
		const response = await httpClient.get<ProductDto | null>(`/products/${id}`);
		return response ? toProduct(response) : null;
	}
}
```

## TanStack Router Loaders

Use a route `loader` when route content depends on data that should be resolved before/while rendering, or when benefiting from router caching/preloading.

- Define loaders in the route adapter or feature entry, calling feature services/use cases; return serializable, view-ready data.
- Validate route params/search params at the boundary (`validateSearch` or equivalent) and pass typed values inward.
- Loaders must not contain JSX or complex business rules. If logic is non-trivial, move it into a use case.
- Use the typed route hooks (`Route.useLoaderData()`, `Route.useParams()`, `Route.useSearch()`) inside feature page components only if the route passes them down; prefer feature components receiving typed props/view models so they stay route-agnostic.
- Handle loading/error states with TanStack Router's route-level mechanisms (`pendingComponent`, `errorComponent`, `notFound`) or feature UI states; avoid blank screens.

For client-side interactions/mutations, use feature hooks calling controllers/use cases rather than loaders.

## Server Functions (`createServerFn`)

TanStack Start server functions let UI call server code without hand-writing API boilerplate.

Use them when:

- code needs secrets, server-only dependencies, or trusted validation
- data should not be fetched directly from a third-party API from the browser
- you want end-to-end type safety between client and server

Rules:

- Create server functions in the owning feature's `services/` (or `src/core/server/` for app-wide infrastructure), not in components.
- Validate unknown input at the boundary (schema or explicit guards) before using it. Never trust client-provided values for authorization or pricing/business rules.
- Keep server function handlers thin: validate -> call domain/use case -> return a serializable result. Do not return class instances/entities directly; map to DTO/view models.
- Import server-only modules only inside server function handlers/server modules so they are stripped from client bundles.
- Wrap expected failures into typed, serializable errors/results; avoid leaking stack traces or internal details to the client.
- Client-side callers still go through a service adapter (`services/`) behind a port, so hooks/components never import server functions directly.

Example outline:

```ts
// src/features/contact/services/send-contact-message.service.ts
import { createServerFn } from "@tanstack/react-start";

interface SendContactMessageInput {
	name: string;
	email: string;
	message: string;
}

export const sendContactMessage = createServerFn({ method: "POST" })
	.inputValidator((input: SendContactMessageInput) => input) // replace with a real schema validator when validation tooling is added
	.handler(async ({ data }) => {
		// validate + call server-side use case/service here
		return { ok: true as const };
	});
```

Adapt the validator API to the installed TanStack Start version; the architectural point is: validate -> delegate -> map result.

## Middleware and Guards

- **Server middleware:** use TanStack Start `createMiddleware` for cross-cutting server concerns (auth context, request logging, rate limiting, request ids). Put app-wide middleware in `src/core/server/` and export from core. Feature-specific middleware stays in the feature's server layer.
- **Request interceptors:** client request concerns (headers, base URL, error normalization) live in `src/core/interceptors/` and are composed into the `core/http` client.
- **Route guards:** route-level access checks/redirects belong in route `beforeLoad` or `core/guards/` helpers. Guards may check auth/session and redirect, but do not implement feature business rules.
- **Middleware must be composable and explicit.** Do not hide critical business validation only in middleware; domain/use-case invariants still apply on the server.
- **Client/server distinction:** client interceptors do not secure data. Security/authorization decisions belong on the server.

## Server Routes and API Routes

Use TanStack API routes (`server.handlers` on file routes) only for webhooks, third-party callbacks, or endpoints that must be consumed outside the app's server functions. Keep handlers small and delegate to server-side services/use cases. Prefer server functions for internal app interactions.

## Forms and Mutations

- Validate form input with a schema/typed parser at the boundary (when a validation library is introduced, define `*.schema.ts` files near the feature).
- UI components emit submit intent; hooks manage submitting/success/error state; controllers/use cases perform the operation.
- Disable double submissions while pending; always show accessible error feedback; preserve user input on failure.
- Optimistic updates must have a clear rollback path on error.

## SSR and Browser Storage Safety

- Never touch `window`, `document`, `localStorage`, `sessionStorage`, or `matchMedia` during module evaluation or render. Run in effects/event handlers or guard with `typeof window !== "undefined"`.
- The theme bootstrap in `src/routes/__root.tsx` sets theme before hydration via a `ScriptOnce` script; keep hydration-consistent behavior when touching theme logic.
- Use browser storage adapters in `services/` or `shared/hooks/` with safe parsing and failure handling (storage can throw in private mode).

## Error Handling Cheat Sheet

| Layer | Responsibility |
| --- | --- |
| Service | Normalize transport failures; map DTOs; propagate typed errors with context |
| Use case / entity | Enforce invariants; throw/return domain errors for expected rule violations |
| Controller / hook | Map errors to UI-friendly state; keep loading/error/success explicit |
| Component | Render error state and accessible message; never inspect raw HTTP/error internals |
| Server function / middleware | Validate input, authenticate/authorize, return safe serialized errors |

## Review Checklist

- [ ] No raw `fetch` or server-function imports in components/hooks/routes.
- [ ] Ports/interfaces owned by the feature domain/application layer; concrete adapters in `services/`.
- [ ] DTOs validated and mapped to domain/view models at boundaries.
- [ ] Server-only code stays behind server functions/middleware; secrets never reach the client.
- [ ] Loaders are thin and delegate business logic to use cases; loading/error/empty states handled.
- [ ] Inputs validated at boundaries; expected failures mapped to typed errors and accessible UI feedback.
- [ ] Client code is SSR-safe (no browser globals during render or module evaluation).