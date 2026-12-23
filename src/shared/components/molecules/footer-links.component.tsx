import type { FooterLinkItem } from "../../types/footer.types";
import type { LinkRenderer } from "../../types/link.types";
import { FooterIconLink } from "./footer-icon-link.component";

export interface FooterLinksProps {
	links: readonly FooterLinkItem[];
	renderLink: LinkRenderer;
}

export function FooterLinks({ links, renderLink }: FooterLinksProps) {
	return (
		<ul className="m-0 flex list-none flex-col gap-3 p-0">
			{links.map((link) => (
				<li key={`${link.label}-${link.href}`}>
					<FooterIconLink
						label={link.label}
						href={link.href}
						icon={link.icon}
						renderLink={renderLink}
					/>
				</li>
			))}
		</ul>
	);
}
