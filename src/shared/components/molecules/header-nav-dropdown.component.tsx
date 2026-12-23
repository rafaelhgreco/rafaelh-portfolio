import type { HeaderNavLink } from "../../types/header.types";
import type { LinkRenderer } from "../../types/link.types";
import { UnderlineLink } from "../atoms/underline-link.component";

export interface HeaderNavDropdownProps {
	label: string;
	items: readonly HeaderNavLink[];
	isOpen: boolean;
	onToggle: () => void;
	onClose: () => void;
	renderLink: LinkRenderer;
}

export function HeaderNavDropdown({
	label,
	items,
	isOpen,
	onToggle,
	onClose,
	renderLink,
}: HeaderNavDropdownProps) {
	return (
		<div className="relative">
			<button
				type="button"
				aria-haspopup="true"
				aria-expanded={isOpen}
				onClick={onToggle}
				className="hover-underline inline-flex items-center gap-1 rounded-sm text-[16px] leading-[1.5] font-normal whitespace-nowrap text-header-text hover:text-header-text focus-visible:text-header-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
			>
				{label}
				<svg
					viewBox="0 0 12 12"
					aria-hidden="true"
					width="10"
					height="10"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.6"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
				>
					<path d="M2.5 4.25 6 7.75l3.5-3.5" />
				</svg>
			</button>

			{isOpen ? (
				<ul className="absolute top-full right-0 z-50 m-0 mt-4 flex min-w-44 list-none flex-col items-start gap-3 rounded-xl border border-line bg-box p-4 shadow-lg">
					{items.map((item) => (
						<li key={`${item.label}-${item.href}`}>
							<UnderlineLink
								href={item.href}
								variant="menu"
								onClick={onClose}
								renderLink={renderLink}
							>
								{item.label}
							</UnderlineLink>
						</li>
					))}
				</ul>
			) : null}
		</div>
	);
}
