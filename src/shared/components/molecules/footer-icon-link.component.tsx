import type { SocialIconName } from "../../types/icon.types";
import type { LinkRenderer } from "../../types/link.types";
import { SocialIcon } from "../atoms/social-icon.component";

export interface FooterIconLinkProps {
	label: string;
	href: string;
	icon: SocialIconName;
	renderLink: LinkRenderer;
}

export function FooterIconLink({
	label,
	href,
	icon,
	renderLink,
}: FooterIconLinkProps) {
	const classes =
		"inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-box text-text-subtle shadow-sm transition hover:-translate-y-0.5 hover:border-link/40 hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link";

	return (
		<>
			{renderLink({
				href,
				className: classes,
				children: (
					<>
						<SocialIcon name={icon} size={20} />
						<span className="sr-only">{label}</span>
					</>
				),
			})}
		</>
	);
}
