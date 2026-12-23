import type { FooterLinkItem } from "./footer.types";

export interface FooterProps {
	links: readonly FooterLinkItem[];
	phrases: readonly string[];
}

export type { FooterLinkItem } from "./footer.types";
