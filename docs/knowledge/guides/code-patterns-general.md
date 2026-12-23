# Code Patterns Guide

Conventions for writing code in this repository: naming, Clean Code, SOLID, Domain-Driven Design (DDD), and Atomic Design.

## 1. Naming Conventions

### Files and folders: kebab-case with a role suffix

Every file name is kebab-case and ends with a suffix that states its role:

| Kind | Pattern | Example |
| --- | --- | --- |
| Domain entity | `<concept>.entity.ts` | `user-profile.entity.ts` |
| Value object | `<concept>.value-object.ts` | `money.value-object.ts` |
| Domain error | `<concept>.error.ts` | `insufficient-funds.error.ts` |
| Port (interface) | `<concept>.repository.ts` / `<concept>.gateway.ts` | `user.repository.ts` |
| Use case | `<verb>-<concept>.use-case.ts` | `create-user.use-case.ts` |
| Controller | `<verb>-<concept>.controller.ts` | `change-user.controller.ts` |
| Service/adapter | `<concept>.service.ts` / `<concept>.repository.ts` / `<concept>.mapper.ts` | `user.repository.ts`, `user.mapper.ts` |
| React component | `<name>.component.tsx` | `user-card.component.tsx` |
| Hook | `use-<name>.hook.ts` | `use-theme-mode.hook.ts` |
| Schema/validation | `<name>.schema.ts` | `create-user.schema.ts` |
| Utility | `<name>.util.ts` or `<purpose>.ts` in `lib/` | `format-date.util.ts` |
| Types barrel | `types.ts` | `src/features/catalog/types.ts` |
| Public facade | `index.ts` | `src/features/catalog/index.ts` |
| Test | `<subject>.test.ts(x)` | `create-user.use-case.test.ts` |

Rules:

- **kebab-case** for all folders and files, including React components (`theme-toggle.component.tsx`, not `ThemeToggle.tsx`). Framework-mandated exceptions are allowed: `__root.tsx`, `routeTree.gen.ts`, `$projectId.tsx`, config files at repo root.
- Do not encode role words twice, e.g. `user-use-case.use-case.ts`.
- Route filenames follow TanStack file-based routing and stay kebab-case: `project-details.tsx`, `contact.tsx`.
- No generic names: `utils.ts`, `helpers.ts`, `service.ts`, `data.ts`, `temp.ts`, `index.ts` (unless it is a real public facade).

### Code identifiers

- **camelCase** for variables, functions, parameters, methods, and object fields.
- **PascalCase** for types, interfaces, classes, React components, enums, and value objects.
- **SCREAMING_SNAKE_CASE** only for true module-level constants that never change (e.g. `MAX_RETRY_COUNT`).
- Booleans read as assertions: `isLoading`, `hasError`, `canEdit` (not `flag` or `loading`).
- Functions start with a verb: `createUser`, `formatPrice`, `handleSubmit`. Handlers passed to React use `onX` for props (`onSelect`) and `handleX` for implementations (`handleSelect`).
- Use domain language from the feature. Avoid abbreviations except widely understood ones (`id`, `url`, `api`).
- Named exports are preferred over default exports, except where TanStack Router requires an exported `Route` object (which is named, not default). Do not mix default and named exports.

## 2. Clean Code

- **Small, focused units.** A function should do one thing at one level of abstraction. Extract when a block needs a comment to explain *what* it does, not *why*.
- **Meaningful names over comments.** Comment only non-obvious decisions, invariants, or workarounds.
- **Explicit over implicit.** Pass dependencies as parameters; avoid hidden globals and module-level mutable state.
- **Guard clauses over deep nesting.** Return early for invalid/empty/loading states.
- **No magic values.** Named constants, design tokens, or domain value objects instead of unexplained strings/numbers.
- **No dead code.** Delete unused exports, commented-out blocks, unused files, and speculative abstractions.
- **Immutability by default.** Use `const`, `readonly`, and non-mutating array/object operations; mutate only inside local construction or entity methods that enforce invariants.
- **Errors are explicit.** Model expected failures as typed domain errors; do not `catch` and silently return `undefined`, and do not throw bare strings.
- **TypeScript strictness.** No `any`; prefer `unknown` + narrowing. Avoid `as` casts, `@ts-ignore`, and `!` non-null assertions. Use discriminated unions for state (`idle | loading | success | error`).
- **Boundaries are explicit.** Validate external input (form, URL params, API/server-function response) and convert it to trusted domain/application types.
- **No premature abstraction.** Duplicate twice before extracting; extract only when the shared concept is clear.

## 3. SOLID in Practice

- **Single Responsibility (SRP):** one reason to change per module. Entity = invariants; use case = one workflow; service = one external boundary; component = one visual unit; hook = one piece of React orchestration.
- **Open/Closed (OCP):** extend behavior through composition and new implementation of a port (e.g. a new `UserRepository` adapter) rather than editing switch statements everywhere. Components accept props/children/slots instead of hard-coding variants.
- **Liskov Substitution (LSP):** any implementation of a port (real HTTP repository, in-memory fake) must honor the same contract and error semantics.
- **Interface Segregation (ISP):** ports are small and consumer-oriented (`UserReader` vs a god `UserRepository`) when responsibilities diverge. Components receive only the props they need.
- **Dependency Inversion (DIP):** use cases/controllers depend on abstractions (ports) declared in the inner layer; concrete services in `services/` implement them and are injected from the composition boundary.

React specifics:

- Keep components pure with respect to props/state. Side effects live in hooks/services.
- Props are read-only contracts; no prop drilling through many layers — use composition, context in `shared`/feature scope, or colocate state where it belongs.
- A hook that handles fetching/mutations should expose a clear state + actions interface and should not know how HTTP is performed.

## 4. Domain-Driven Design (DDD) on the Frontend

DDD here is pragmatic: model the business concepts that actually exist, and protect the domain from UI and infrastructure details.

### Entity

Has identity and protects its invariants through methods. Do not use it as an anemic data bag.

```ts
// src/features/users/domain/entities/user-profile.entity.ts
import { InvalidUserNameError } from "../errors/invalid-user-name.error";

export class UserProfile {
	private constructor(
		readonly id: string,
		private _name: string,
	) {}

	static create(id: string, name: string): UserProfile {
		const trimmedName = name.trim();
		if (trimmedName.length === 0) {
			throw new InvalidUserNameError();
		}
		return new UserProfile(id, trimmedName);
	}

	get name(): string {
		return this._name;
	}

	rename(newName: string): void {
		const trimmedName = newName.trim();
		if (trimmedName.length === 0) {
			throw new InvalidUserNameError();
		}
		this._name = trimmedName;
	}
}
```

### Value Object

Immutable, equality by value, validates itself: `Email`, `Money`, `Slug`.

### Domain Error

Small typed error classes per failure mode (`product-not-found.error.ts`). The UI layer maps them to messages/UI state; domain code never formats user-facing copy.

### Port

Interface owned by the inner layer, implemented outside:

```ts
// src/features/users/domain/ports/user.repository.ts
import type { UserProfile } from "../entities/user-profile.entity";

export interface UserRepository {
	findById(id: string): Promise<UserProfile | null>;
	save(user: UserProfile): Promise<void>;
}
```

### Service

Concrete adapter that talks to the outside world (HTTP, server function, storage) and maps DTOs to domain objects. Services do not contain business workflows.

```ts
// src/features/users/services/user.mapper.ts
import type { UserDto } from "../types";
import { UserProfile } from "../domain/entities/user-profile.entity";

export function toUserProfile(dto: UserDto): UserProfile {
	return UserProfile.create(dto.id, dto.name);
}
```

```ts
// src/features/users/services/user.repository.ts
import { httpClient } from "#/core/http/http-client";
import type { UserRepository } from "../domain/ports/user.repository";
import { UserProfile } from "../domain/entities/user-profile.entity";
import { toUserProfile } from "./user.mapper";
import type { UserDto } from "../types";

export class HttpUserRepository implements UserRepository {
	async findById(id: string): Promise<UserProfile | null> {
		const response = await httpClient.get<UserDto | null>(`/users/${id}`);
		return response ? toUserProfile(response) : null;
	}

	async save(user: UserProfile): Promise<void> {
		await httpClient.put(`/users/${user.id}`, { name: user.name });
	}
}
```

### Use Case

One user/system intention. Takes dependencies as arguments/interfaces, returns a result, contains no React or routing code.

```ts
// src/features/users/use-cases/create-user.use-case.ts
import type { UserRepository } from "../domain/ports/user.repository";
import { UserProfile } from "../domain/entities/user-profile.entity";

export interface CreateUserInput {
	id: string;
	name: string;
}

export class CreateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(input: CreateUserInput): Promise<void> {
		const user = UserProfile.create(input.id, input.name);
		await this.userRepository.save(user);
	}
}
```

Composition/injection happens at the composition boundary (controller factory, route loader, or a feature dependency factory). Avoid a service locator or global mutable singleton for feature dependencies; `core` singletons are reserved for truly app-wide infrastructure.

### Controller

Presentation-agnostic orchestration between UI intent and use cases. Useful when a screen has non-trivial flows, multiple use cases, or view-model mapping. No JSX, no React hooks, no DOM APIs.

```ts
// src/features/users/controllers/change-user.controller.ts
import type { UserRepository } from "../domain/ports/user.repository";
import type { ChangeUserInput } from "../types";

export class ChangeUserController {
	constructor(private readonly userRepository: UserRepository) {}

	async changeName(input: ChangeUserInput): Promise<void> {
		const user = await this.userRepository.findById(input.id);
		if (!user) {
			return;
		}
		user.rename(input.name);
		await this.userRepository.save(user);
	}
}
```

For larger features, inject a use case (`RenameUserUseCase`) instead of calling a repository directly. Controllers are optional for trivial features; do not create pass-through classes that add no behavior.

### Hook

Binds controller/use case behavior to React. Owns loading/error state, effects, subscriptions, and stable callbacks. UI components call hooks; hooks do not render JSX.

```ts
// src/features/users/hooks/use-change-user.hook.ts
import { useState } from "react";
import type { ChangeUserController } from "../controllers/change-user.controller";

type ChangeUserStatus = "idle" | "loading" | "success" | "error";

export function useChangeUser(controller: ChangeUserController) {
	const [status, setStatus] = useState<ChangeUserStatus>("idle");

	async function changeName(id: string, name: string): Promise<void> {
		setStatus("loading");
		try {
			await controller.changeName({ id, name });
			setStatus("success");
		} catch {
			setStatus("error");
		}
	}

	return { status, changeName };
}
```

Dependency direction reminder: `components -> hooks -> controllers -> use-cases -> domain`; `services` implement `domain/ports` and are wired at the boundary.

## 5. Atomic Design

Atomic Design is a composition hierarchy, not a folder for every tiny thing.

| Level | Meaning | Examples | Location |
| --- | --- | --- | --- |
| **Atoms** | Indivisible primitives; no business knowledge | `button`, `input`, `label`, `badge`, `icon` | `src/shared/components/atoms/` |
| **Molecules** | Small combinations of atoms with one focused purpose | `search-field`, `theme-toggle`, `form-field` | `src/shared/components/molecules/` or feature `components/molecules/` |
| **Organisms** | Distinct UI sections composed of molecules/atoms | `site-header`, `product-grid`, `contact-form` | feature `components/organisms/` or `shared/components/organisms/` |
| **Templates** | Page-level layout without real content/state | `dashboard-layout` | feature `components/templates/` or `shared` |
| **Pages** | Template + data/state for a route | `catalog-page` | feature `components/pages/`, rendered by `routes/` |

Rules:

- A feature-specific UI piece stays in the feature. Only domain-agnostic primitives used by multiple features live in `shared/components`.
- Atoms/molecules are presentational: props in, events out. They do NOT fetch data, use feature hooks, or know about routing.
- Organisms/pages may use feature hooks, but still delegate business rules to controllers/use cases.
- Compose up: never import an organism into an atom/molecule. Shared UI must not import feature UI.
- Accessibility is part of the component contract: semantic HTML, labels for inputs, `type="button"` on non-submit buttons, keyboard support, visible focus states, `aria-*` only when semantics need help.
- Styling uses Tailwind utilities and existing design tokens from `src/styles.css` (`text-text`, `text-text-subtle`, `bg-box`, `text-link`, `text-warning`, `border-line`, etc.). Avoid new hard-coded hex values; add a semantic token in `styles.css` if a genuinely new color role is needed.
- Keep component files focused: one main exported component per file, small internal subcomponents only when not reusable elsewhere. Extract a child component/molecule instead of growing a 200-line JSX block.

## 6. React and TanStack Patterns

- Use function components and hooks only. No class components.
- Server Components are not used in this project; TanStack Start renders SSR/streaming React. Keep components SSR-safe: do not touch `window`, `document`, or `localStorage` during module evaluation or render. Guard access in effects or behind `typeof window !== "undefined"` (see the existing theme init script in `src/routes/__root.tsx`).
- Use TanStack Router `<Link>` for internal navigation, not raw `<a>` for in-app routes. External links use `<a target="_blank" rel="noopener noreferrer">`.
- Route files wire metadata/loaders and render a feature page/facade. Avoid importing feature internals from routes.
- Keys in lists are stable domain ids, never array indexes unless the list is truly static and never reordered.
- State: local UI state stays in components; shared feature state in feature hooks/context; server state comes from route loaders or feature services. Do not copy server data into duplicated global stores.
- Avoid `useEffect` for derived state; compute during render or with `useMemo` only when profiling justifies it.
- Event handlers passed to components are named `on*` props; implementations inside components are `handle*`.

## 7. Review Checklist

- [ ] File and folder names are kebab-case with the correct role suffix.
- [ ] File lives in the correct layer (`core`, `shared`, feature, or route adapter).
- [ ] Cross-feature imports go through `index.ts` facades only.
- [ ] No business rules in components, hooks, or routes.
- [ ] Domain has no React/router/browser/network imports; infrastructure sits behind ports/services.
- [ ] Types are strict: no `any`, casts, or non-null assertions hiding real uncertainty.
- [ ] UI is accessible and uses existing design tokens.
- [ ] Tests (when present) cover behavior at the appropriate layer.
- [ ] `pnpm check` passes.
