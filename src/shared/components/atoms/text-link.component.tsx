import type { ReactNode } from "react";
import type { LinkRenderer } from "../../types/link.types";

export type TextLinkVariant = "default" | "bold" | "italic" | "thin";

export interface TextLinkProps {
	href: string;
	children: ReactNode;
	variant?: TextLinkVariant;
	className?: string;
	onClick?: () => void;
	renderLink?: LinkRenderer;
}

const BASE_CLASSES =
	"text-link underline decoration-link/40 underline-offset-4 transition hover:decoration-link focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link";

const VARIANT_CLASSES: Record<TextLinkVariant, string> = {
	default: "",
	bold: "font-bold",
	italic: "italic",
	thin: "font-thin opacity-70",
};

export function TextLink({
	href,
	children,
	variant = "default",
	className,
	onClick,
	renderLink,
}: TextLinkProps) {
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
