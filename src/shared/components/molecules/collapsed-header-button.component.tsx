export interface CollapsedHeaderButtonProps {
	onClick: () => void;
	label?: string;
}

export function CollapsedHeaderButton({
	onClick,
	label = "Open header",
}: CollapsedHeaderButtonProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={label}
			title={label}
			className="inline-flex items-center gap-2 rounded-full border border-line bg-box px-3 py-2 text-sm font-semibold text-text shadow-sm transition hover:-translate-y-0.5 hover:border-link/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
		>
			<svg
				viewBox="0 0 20 20"
				aria-hidden="true"
				width="18"
				height="18"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
			>
				<path d="M3 5h14M3 10h14M3 15h14" />
			</svg>
			<span>Menu</span>
		</button>
	);
}
