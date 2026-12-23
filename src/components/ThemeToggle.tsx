import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark" | "auto";

const THEME_STORAGE_KEY = "theme-mode";

function getInitialMode(): ThemeMode {
	if (typeof window === "undefined") {
		return "light";
	}

	const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
	if (stored === "light" || stored === "dark" || stored === "auto") {
		return stored;
	}

	return "light";
}

function applyThemeMode(mode: ThemeMode) {
	const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
	let resolved = prefersDark ? "dark" : "light";
	if (mode !== "auto") {
		resolved = mode;
	}

	document.documentElement.classList.remove("light", "dark");
	document.documentElement.classList.add(resolved);

	if (mode === "auto") {
		document.documentElement.removeAttribute("data-theme");
	} else {
		document.documentElement.setAttribute("data-theme", mode);
	}

	document.documentElement.style.colorScheme = resolved;
}

export default function ThemeToggle() {
	const [mode, setMode] = useState<ThemeMode>("light");

	useEffect(() => {
		const initialMode = getInitialMode();
		setMode(initialMode);
		applyThemeMode(initialMode);
	}, []);

	useEffect(() => {
		if (mode !== "auto") {
			return;
		}

		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => applyThemeMode("auto");

		media.addEventListener("change", onChange);
		return () => {
			media.removeEventListener("change", onChange);
		};
	}, [mode]);

	function toggleMode() {
		let nextMode: ThemeMode = "light";
		if (mode === "light") {
			nextMode = "dark";
		}
		if (mode === "dark") {
			nextMode = "auto";
		}
		setMode(nextMode);
		applyThemeMode(nextMode);
		window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
	}

	let modeLabel = "Light";
	if (mode === "auto") {
		modeLabel = "Auto";
	}
	if (mode === "dark") {
		modeLabel = "Dark";
	}

	const label =
		mode === "auto"
			? "Theme mode: auto (system). Click to switch to light mode."
			: `Theme mode: ${mode}. Click to switch mode.`;

	return (
		<button
			type="button"
			onClick={toggleMode}
			aria-label={label}
			title={label}
			className="rounded-full border border-line bg-box px-3 py-1.5 text-sm font-semibold text-text shadow-sm transition hover:-translate-y-0.5 hover:border-link/40"
		>
			{modeLabel}
		</button>
	);
}
