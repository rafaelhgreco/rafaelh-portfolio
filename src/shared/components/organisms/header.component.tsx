import { useEffect } from "react";
import { useHeaderCollapse } from "../../hooks/use-header-collapse.hook";
import { useHeaderNav } from "../../hooks/use-header-nav.hook";
import { renderAppLink } from "../../lib/link-renderer";
import type { HeaderProps } from "../../types/header-props.types";
import { UnderlineLink } from "../atoms/underline-link.component";
import { CollapsedHeaderButton } from "../molecules/collapsed-header-button.component";
import { HeaderNav } from "../molecules/header-nav.component";

export function Header({
	title,
	navigation,
	titleHref = "/",
	actions,
	collapseThreshold,
}: HeaderProps) {
	const { isCollapsed, expandHeader } = useHeaderCollapse({
		threshold: collapseThreshold,
	});
	const { openDropdownLabel, toggleDropdown, closeDropdown, navigationRef } =
		useHeaderNav();

	useEffect(() => {
		if (isCollapsed) {
			closeDropdown();
		}
	}, [isCollapsed, closeDropdown]);

	return (
		<>
			<div aria-hidden="true" className="h-[var(--header-height)]" />

			<header
				aria-hidden={isCollapsed}
				inert={isCollapsed ? true : undefined}
				className={`fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b border-line bg-header-bg backdrop-blur-lg transition-transform duration-300 ease-out ${
					isCollapsed
						? "pointer-events-none -translate-y-full"
						: "translate-y-0"
				}`}
			>
				<div className="page-wrap flex h-full items-center justify-between gap-3 px-4 sm:gap-4">
					<UnderlineLink
						href={titleHref}
						variant="title"
						renderLink={renderAppLink}
					>
						{title}
					</UnderlineLink>

					<div
						ref={navigationRef}
						className="flex min-w-0 items-center gap-2 sm:gap-4"
					>
						<HeaderNav
							items={navigation}
							openDropdownLabel={openDropdownLabel}
							onToggleDropdown={toggleDropdown}
							onCloseDropdown={closeDropdown}
							renderLink={renderAppLink}
						/>
						{actions}
					</div>
				</div>
			</header>

			{isCollapsed ? (
				<div className="fixed top-3 right-4 z-[60]">
					<CollapsedHeaderButton onClick={expandHeader} />
				</div>
			) : null}
		</>
	);
}
