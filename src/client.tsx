import { StartClient } from "@tanstack/react-start/client";
import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";

async function enableMocking(): Promise<void> {
	const { startMocking } = await import("#/core/mocks/browser");
	await startMocking();
}

function hydrateApp(): void {
	startTransition(() => {
		hydrateRoot(
			document,
			<StrictMode>
				<StartClient />
			</StrictMode>,
		);
	});
}

if (import.meta.env.DEV) {
	enableMocking()
		.catch((error: unknown) => {
			console.error("Failed to start MSW mocks", error);
		})
		.finally(hydrateApp);
} else {
	hydrateApp();
}
