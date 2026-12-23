import { Link, type LinkProps } from "@tanstack/react-router";
import type { LinkRendererProps } from "../types/link.types";

function isHttpHref(href: string): boolean {
	return /^(https?:)?\/\//.test(href);
}

export function isExternalHref(href: string): boolean {
	return (
		isHttpHref(href) || href.startsWith("mailto:") || href.startsWith("tel:")
	);
}

export function renderAppLink({ href, ...linkProps }: LinkRendererProps) {
	if (isHttpHref(href)) {
		return (
			<a {...linkProps} href={href} target="_blank" rel="noopener noreferrer" />
		);
	}

	if (isExternalHref(href)) {
		return <a {...linkProps} href={href} />;
	}

	return <Link {...linkProps} to={href as LinkProps["to"]} />;
}
