import type { ReactNode } from "react";
import type { LinkRenderer } from "../../types/link.types";

export type UnderlineLinkVariant = "title" | "nav" | "menu";

export interface UnderlineLinkProps {
	href: string;
	children: ReactNode;
	variant?: UnderlineLinkVariant;
	className?: string;
	onClick?: () => void;
	renderLink?: LinkRenderer;
}

const BASE_CLASSES =
	"hover-underline whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link";

const VARIANT_CLASSES: Record<UnderlineLinkVariant, string> = {
	title:
		"display-title text-xl font-bold tracking-tight text-text hover:text-text sm:text-3xl",
	nav: "text-xs font-semibold text-text-subtle hover:text-text focus-visible:text-text sm:text-sm",
	menu: "text-sm font-medium text-text-subtle hover:text-text focus-visible:text-text",
};

export function UnderlineLink({
	href,
	children,
	variant = "nav",
	className,
	onClick,
	renderLink,
}: UnderlineLinkProps) {
	const classes = [BASE_CLASSES, VARIANT_CLASSES[variant], className]
		.filter(Boolean)
		.join(" ");

	if (renderLink) {
		return (
			<>
				{renderLink({
					href,
					className: classes,
					children,
					onClick,
				})}
			</>
		);
	}

	return (
		<a href={href} className={classes} onClick={onClick}>
			{children}
		</a>
	);
}
