export interface FooterPhraseProps {
	phrase: string;
}

export function FooterPhrase({ phrase }: FooterPhraseProps) {
	return (
		<p className="m-0 max-w-md text-sm leading-7 text-text-subtle">{phrase}</p>
	);
}
