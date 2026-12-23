import type { ReactNode } from "react";
import type { HeaderNavItem } from "./header.types";

export interface HeaderProps {
	title: string;
	navigation: readonly HeaderNavItem[];
	titleHref?: string;
	actions?: ReactNode;
	collapseThreshold?: number;
}

export type { HeaderNavItem, HeaderNavLink } from "./header.types";
