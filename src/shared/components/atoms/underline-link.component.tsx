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
		"display-title text-[26px] leading-[54px] font-normal text-text hover:text-text",
	nav: "text-[16px] leading-[1.5] font-normal text-header-text hover:text-header-text focus-visible:text-header-text",
	menu: "text-[16px] leading-[1.5] font-normal not-italic text-header-text hover:text-header-text focus-visible:text-header-text",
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
