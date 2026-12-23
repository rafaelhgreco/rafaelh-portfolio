import type { HeaderNavItem, HeaderNavLink } from "../../types/header.types";
import type { LinkRenderer } from "../../types/link.types";
import { UnderlineLink } from "../atoms/underline-link.component";
import { HeaderNavDropdown } from "./header-nav-dropdown.component";

function resolveDirectLink(item: HeaderNavItem): HeaderNavLink | null {
	if (item.items && item.items.length > 1) {
		return null;
	}

	if (item.items && item.items.length === 1) {
		const [singleItem] = item.items;
		return singleItem ?? null;
	}

	if (item.href) {
		return { label: item.label, href: item.href };
	}

	return null;
}

export interface HeaderNavProps {
	items: readonly HeaderNavItem[];
	openDropdownLabel: string | null;
	onToggleDropdown: (label: string) => void;
	onCloseDropdown: () => void;
	renderLink: LinkRenderer;
}

export function HeaderNav({
	items,
	openDropdownLabel,
	onToggleDropdown,
	onCloseDropdown,
	renderLink,
}: HeaderNavProps) {
	return (
		<nav
			aria-label="Main navigation"
			className="flex items-center gap-3 sm:gap-6"
		>
			{items.map((item) => {
				const directLink = resolveDirectLink(item);

				if (directLink) {
					return (
						<UnderlineLink
							key={`${directLink.label}-${directLink.href}`}
							href={directLink.href}
							variant="nav"
							renderLink={renderLink}
						>
							{directLink.label}
						</UnderlineLink>
					);
				}

				if (!item.items || item.items.length <= 1) {
					return null;
				}

				return (
					<HeaderNavDropdown
						key={item.label}
						label={item.label}
						items={item.items}
						isOpen={openDropdownLabel === item.label}
						onToggle={() => onToggleDropdown(item.label)}
						onClose={onCloseDropdown}
						renderLink={renderLink}
					/>
				);
			})}
		</nav>
	);
}
