import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<main className="page-wrap px-4 pt-14 pb-8">
			<section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
				<div className="pointer-events-none absolute -top-24 -left-20 h-56 w-56 rounded-full bg-link/10 blur-2xl" />
				<div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-link/5 blur-2xl" />
				<p className="island-kicker mb-3">TanStack Start Base Template</p>
				<h1 className="display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-text sm:text-6xl">
					Start simple, ship quickly.
				</h1>
				<p className="mb-8 max-w-2xl text-base text-text-subtle sm:text-lg">
					This base starter intentionally keeps things light: two routes, clean
					structure, and the essentials you need to build from scratch.
				</p>
				<div className="flex flex-wrap gap-3">
					<Link
						to="/about"
						className="rounded-full border border-link/30 bg-link/10 px-5 py-2.5 text-sm font-semibold text-link no-underline transition hover:-translate-y-0.5 hover:bg-link/20"
					>
						About This Starter
					</Link>
					<a
						href="https://tanstack.com/router"
						target="_blank"
						rel="noopener noreferrer"
						className="rounded-full border border-line bg-box px-5 py-2.5 text-sm font-semibold text-text no-underline transition hover:-translate-y-0.5 hover:border-text/30"
					>
						Router Guide
					</a>
				</div>
			</section>

			<section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{[
					[
						"Type-Safe Routing",
						"Routes and links stay in sync across every page.",
					],
					[
						"Server Functions",
						"Call server code from your UI without creating API boilerplate.",
					],
					[
						"Streaming by Default",
						"Ship progressively rendered responses for faster experiences.",
					],
					[
						"Tailwind Native",
						"Design quickly with utility-first styling and reusable tokens.",
					],
				].map(([title, desc], index) => (
					<article
						key={title}
						className="island-shell feature-card rise-in rounded-2xl p-5"
						style={{ animationDelay: `${index * 90 + 80}ms` }}
					>
						<h2 className="mb-2 text-base font-semibold text-text">{title}</h2>
						<p className="m-0 text-sm text-text-subtle">{desc}</p>
					</article>
				))}
			</section>

			<section className="island-shell mt-8 rounded-2xl p-6">
				<p className="island-kicker mb-2">Quick Start</p>
				<ul className="m-0 list-disc space-y-2 pl-5 text-sm text-text-subtle">
					<li>
						Edit <code>src/routes/index.tsx</code> to customize the home page.
					</li>
					<li>
						Update <code>src/shared</code> for brand links.
					</li>
					<li>
						Add routes in <code>src/routes</code> and tweak visual tokens in{" "}
						<code>src/styles.css</code>.
					</li>
				</ul>
			</section>
		</main>
	);
}
