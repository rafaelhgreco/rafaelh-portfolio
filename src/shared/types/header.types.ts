export interface HeaderNavLink {
	label: string;
	href: string;
}

export interface HeaderNavItem {
	label: string;
	href?: string;
	items?: readonly HeaderNavLink[];
}
