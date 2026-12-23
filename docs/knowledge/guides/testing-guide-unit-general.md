# Unit Testing Guide

Testing strategy and conventions for this project.

## Current State

The repository does **not** have a test runner or test script installed yet (`package.json` has no test dependency or `test` script). This guide defines the standard to follow when tests or the test tooling are introduced:

- Recommended stack: **Vitest** (test runner, jsdom/happy-dom environment) + **@testing-library/react** and **@testing-library/user-event** for hooks/components.
- Proposed scripts once installed: `pnpm test` (watch/dev) and `pnpm test:run` (CI single run), plus coverage via Vitest.
- Do not claim tests were run when the runner is not installed. If a task requires adding tests, install/configure the tooling in the same change and document it.

## Principles

1. **Test behavior, not implementation.** Assert observable outputs, rendered UI, emitted events, and state transitions — not private methods or internal hook state shape.
2. **Test at the lowest layer that owns the behavior.**
   - Domain entities/value objects: pure unit tests, no mocks.
   - Use cases: unit tests with in-memory fake ports.
   - Controllers: unit tests with fake use cases/repositories.
   - Services/mappers: tests with mocked transport (fetch/core client) or fake server responses.
   - Hooks/components: behavior tests with Testing Library.
   - Routes/E2E: only when routing/SSR integration is the risk.
3. **Prefer fakes over module mocks.** Implement the port interface as an in-memory fake. Use `vi.mock` only for true external boundaries (network, browser APIs, router).
4. **Deterministic and isolated.** No shared mutable state between tests; reset fakes in `beforeEach`; inject fixed ids/clocks/randomness where relevant; avoid real timers/network.
5. **One behavior per test.** Test names describe expected behavior and context, e.g. `it("rejects an empty user name")`.
6. **Coverage is a signal, not a target.** Prioritize domain invariants, use-case branching, error mapping, and regressions. Do not write snapshot-heavy or trivial getter tests to inflate coverage.
7. **Tests are first-class code.** Same naming/linting rules; small helpers; no dead tests or `.skip` left behind.

## File Naming and Location

- Co-locate tests next to the subject in kebab-case: `create-user.use-case.test.ts`, `user-profile.entity.test.ts`, `use-change-user.hook.test.ts`, `project-card.component.test.tsx`.
- Shared test utilities/fakes live in `src/features/<feature>/testing/` or beside the port as `user.repository.fake.ts` (only exported if tests need it; never part of the feature's public facade unless intentionally public).
- Use `.test.ts` for non-JSX tests and `.test.tsx` for component/hook JSX tests.

## Structure (AAA)

```ts
// src/features/users/use-cases/create-user.use-case.test.ts
import { describe, expect, it } from "vitest";
import { CreateUserUseCase } from "./create-user.use-case";
import { InvalidUserNameError } from "../domain/errors/invalid-user-name.error";
import { InMemoryUserRepository } from "../testing/in-memory-user.repository";

describe("CreateUserUseCase", () => {
	it("persists a normalized user profile", async () => {
		// Arrange
		const repository = new InMemoryUserRepository();
		const useCase = new CreateUserUseCase(repository);

		// Act
		await useCase.execute({ id: "user-1", name: "  Rafael  " });

		// Assert
		const saved = await repository.findById("user-1");
		expect(saved?.name).toBe("Rafael");
	});

	it("rejects an empty user name", async () => {
		const repository = new InMemoryUserRepository();
		const useCase = new CreateUserUseCase(repository);

		await expect(useCase.execute({ id: "user-1", name: "   " })).rejects.toThrow(
			InvalidUserNameError,
		);
		expect(repository.items).toHaveLength(0);
	});
});
```

Fake port example:

```ts
// src/features/users/testing/in-memory-user.repository.ts
import type { UserRepository } from "../domain/ports/user.repository";
import type { UserProfile } from "../domain/entities/user-profile.entity";

export class InMemoryUserRepository implements UserRepository {
	readonly items: UserProfile[] = [];

	async findById(id: string): Promise<UserProfile | null> {
		return this.items.find((user) => user.id === id) ?? null;
	}

	async save(user: UserProfile): Promise<void> {
		const index = this.items.findIndex((item) => item.id === user.id);
		if (index >= 0) {
			this.items[index] = user;
		} else {
			this.items.push(user);
		}
	}
}
```

## Testing Hooks and Components

- Test components through their feature/page boundary where practical: render with required props/provider wrappers, interact with `userEvent`, assert visible text/roles/accessible names and callback calls.
- Wrap interactive assertions in `waitFor`/`findBy*` for async states; avoid arbitrary `setTimeout` delays.
- Test loading, empty, success, and error states explicitly for data-driven UI.
- Verify accessibility basics: query by role/label; buttons have accessible names; forms associate labels/errors.
- Hooks that use controllers/use cases receive them via props/arguments or context so tests can inject fakes instead of mocking modules.
- Snapshot tests are discouraged; if used for stable static markup, keep them small and explain why.
- Mock router primitives (`Link`, route hooks) only when the component is tested outside a router; prefer a minimal test router wrapper for navigation assertions.

## What to Test vs. Not Test

Test:

- domain invariants and value-object validation
- use-case success paths, rule violations, error propagation, side-effect ordering
- controller mapping of inputs/results
- mappers and serializers (DTO <-> domain)
- hook state transitions and cleanup
- component user interactions, conditional rendering, accessibility labels
- bug fixes (add a regression test first when feasible)

Do not unit test:

- third-party library internals
- generated `routeTree.gen.ts`
- trivial types, simple pass-through wrappers, or static styling classes
- implementation details (internal state variables, private field names, exact DOM nesting without behavioral reason)

## Adding the Test Stack (When Required)

When a task calls for tests and Vitest is not installed:

1. Add Vitest and the React Testing Library packages as dev dependencies; configure the environment for DOM tests and path alias `#/*` matching `tsconfig.json`.
2. Add `test`/`test:run` scripts and ensure tests are picked up by TypeScript and Biome includes.
3. Keep test files under `src/` and follow the naming above.
4. Run the suite and `pnpm check`, then update this guide if setup details become concrete (versions, config file paths, commands).

## Checklist

- [ ] Tests assert behavior through public APIs/UI, not internals.
- [ ] Dependencies are injected or faked at ports/boundaries.
- [ ] Tests are deterministic, isolated, and readable (AAA).
- [ ] Domain invariants, error paths, and regressions are covered where relevant.
- [ ] Test names are kebab-case files with `.test.ts(x)` and descriptive English `it(...)` strings.
- [ ] Suite and `pnpm check` pass (when test tooling is installed).