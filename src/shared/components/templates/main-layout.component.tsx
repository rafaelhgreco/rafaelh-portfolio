import type { ReactNode } from "react";
import { renderAppLink } from "../../lib/link-renderer";

export interface MainLayoutProps {
	imageSrc: string;
	imageAlt: string;
	imageHref: string;
	children: ReactNode;
}

export function MainLayout({
	imageSrc,
	imageAlt,
	imageHref,
	children,
}: MainLayoutProps) {
	return (
		<main className="page-wrap px-4 py-12 sm:py-16">
			<section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
				<article className="max-w-[65ch] text-base leading-8 text-text sm:text-lg sm:leading-9">
					{children}
				</article>

				<div className="flex justify-center lg:justify-end">
					{renderAppLink({
						href: imageHref,
						className:
							"inline-flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link",
						children: (
							<img
								src={imageSrc}
								alt={imageAlt}
								width={288}
								height={288}
								className="aspect-square w-48 rounded-full object-cover sm:w-56 lg:w-72"
							/>
						),
					})}
				</div>
			</section>
		</main>
	);
}
