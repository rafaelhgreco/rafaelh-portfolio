import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

const worker = setupWorker(...handlers);

let startPromise: Promise<void> | null = null;

export function startMocking(): Promise<void> {
	startPromise ??= worker
		.start({ onUnhandledFrame: "bypass" })
		.then(() => undefined);

	return startPromise;
}
