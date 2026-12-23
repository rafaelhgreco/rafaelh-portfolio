import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
	component: About,
});

function About() {
	return (
		<main className="page-wrap px-4 py-12 sm:py-16">
			<article className="max-w-[65ch]">
				<p className="island-kicker mb-2">About</p>
				<h1 className="display-title mb-4 text-4xl font-bold text-text sm:text-5xl">
					A small starter with room to grow.
				</h1>
				<p className="m-0 text-base leading-8 text-text-subtle sm:text-lg sm:leading-9">
					TanStack Start gives you type-safe routing, server functions, and
					modern SSR defaults. Use this as a clean foundation, then layer in
					your own routes, styling, and add-ons.
				</p>
			</article>
		</main>
	);
}
