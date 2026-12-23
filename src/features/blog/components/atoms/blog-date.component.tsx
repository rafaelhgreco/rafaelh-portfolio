import type { ReactNode } from "react";

export interface BlogDateProps {
	dateTime: string;
	children: ReactNode;
}

export function BlogDate({ dateTime, children }: BlogDateProps) {
	return (
		<time
			dateTime={dateTime}
			className="text-[14px] leading-normal text-text-subtle"
		>
			{children}
		</time>
	);
}
