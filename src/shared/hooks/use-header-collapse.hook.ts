import { useCallback, useEffect, useRef, useState } from "react";

export const DEFAULT_HEADER_COLLAPSE_THRESHOLD = 96;
const SCROLL_DELTA_TOLERANCE = 4;

interface UseHeaderCollapseOptions {
	threshold?: number;
}

export function useHeaderCollapse({
	threshold = DEFAULT_HEADER_COLLAPSE_THRESHOLD,
}: UseHeaderCollapseOptions = {}) {
	const [isCollapsed, setIsCollapsed] = useState(false);
	const lastScrollYRef = useRef(0);

	const expandHeader = useCallback(() => {
		setIsCollapsed(false);
	}, []);

	useEffect(() => {
		if (typeof window === "undefined") {
			return;
		}

		lastScrollYRef.current = window.scrollY;

		function handleScroll() {
			const currentScrollY = window.scrollY;
			const delta = currentScrollY - lastScrollYRef.current;

			if (Math.abs(delta) < SCROLL_DELTA_TOLERANCE) {
				return;
			}

			lastScrollYRef.current = currentScrollY;

			if (delta > 0 && currentScrollY > threshold) {
				setIsCollapsed(true);
				return;
			}

			if (delta < 0) {
				setIsCollapsed(false);
			}
		}

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, [threshold]);

	return { isCollapsed, expandHeader };
}
