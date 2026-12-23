import { useRandomPhrase } from "../../hooks/use-random-phrase.hook";
import { renderAppLink } from "../../lib/link-renderer";
import type { FooterProps } from "../../types/footer-props.types";
import { FooterLinks } from "../molecules/footer-links.component";
import { FooterPhrase } from "../molecules/footer-phrase.component";

export function Footer({ links, phrases }: FooterProps) {
	const phrase = useRandomPhrase(phrases);

	return (
		<footer className="mt-20 border-t border-line px-4 pt-10 pb-14">
			<div className="page-wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
				{phrase ? <FooterPhrase phrase={phrase} /> : null}
				<FooterLinks links={links} renderLink={renderAppLink} />
			</div>
		</footer>
	);
}
