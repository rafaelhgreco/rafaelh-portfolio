import profilePicture from "#/assets/picture/1795700600211.jpg";
import { MainLayout, renderAppLink, TextLink } from "#/shared";

const INSTAGRAM_URL = "https://www.instagram.com/rafaelgrec0";

export function HomePage() {
	return (
		<MainLayout
			imageSrc={profilePicture}
			imageAlt="Foto de Rafael Henrique"
			imageHref={INSTAGRAM_URL}
		>
			<p className="m-0">
				I&apos;m Rafael Henrique, a developer focused on building thoughtful web
				experiences. I work mostly with React and TypeScript, and I care about
				clean interfaces, accessible interactions, and code that is easy to
				evolve.
			</p>

			<p className="mt-5 text-text-subtle">
				Outside of work I&apos;m usually exploring design systems, writing about
				what I learn on{" "}
				<TextLink
					href="https://github.com/rafaelhgreco"
					variant="italic"
					renderLink={renderAppLink}
				>
					GitHub
				</TextLink>
				, or looking for the next interesting problem to solve. If you would
				like to talk, feel free to send me an{" "}
				<TextLink
					href="mailto:rafaelhgreco888@gmail.com"
					variant="thin"
					renderLink={renderAppLink}
				>
					email
				</TextLink>
				.
			</p>
		</MainLayout>
	);
}
