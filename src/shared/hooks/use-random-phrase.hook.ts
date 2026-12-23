import { useEffect, useState } from "react";

export function useRandomPhrase(phrases: readonly string[]): string {
	const [phrase, setPhrase] = useState(() => phrases[0] ?? "");

	useEffect(() => {
		if (phrases.length <= 1) {
			setPhrase(phrases[0] ?? "");
			return;
		}

		const randomIndex = Math.floor(Math.random() * phrases.length);
		setPhrase(phrases[randomIndex] ?? phrases[0] ?? "");
	}, [phrases]);

	return phrase;
}
