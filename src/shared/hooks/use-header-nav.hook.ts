import { useCallback, useEffect, useRef, useState } from "react";

export function useHeaderNav() {
	const [openDropdownLabel, setOpenDropdownLabel] = useState<string | null>(
		null,
	);
	const navigationRef = useRef<HTMLDivElement | null>(null);

	const closeDropdown = useCallback(() => {
		setOpenDropdownLabel(null);
	}, []);

	const toggleDropdown = useCallback((label: string) => {
		setOpenDropdownLabel((current) => (current === label ? null : label));
	}, []);

	useEffect(() => {
		if (!openDropdownLabel) {
			return;
		}

		function handlePointerDown(event: PointerEvent) {
			if (!(event.target instanceof Node)) {
				return;
			}

			if (!navigationRef.current?.contains(event.target)) {
				closeDropdown();
			}
		}

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				closeDropdown();
			}
		}

		document.addEventListener("pointerdown", handlePointerDown);
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("pointerdown", handlePointerDown);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [openDropdownLabel, closeDropdown]);

	return {
		openDropdownLabel,
		toggleDropdown,
		closeDropdown,
		navigationRef,
	};
}
