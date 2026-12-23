import type { ReactNode } from "react";

export interface LinkRendererProps {
	href: string;
	className: string;
	children: ReactNode;
	onClick?: () => void;
}

export type LinkRenderer = (props: LinkRendererProps) => ReactNode;
