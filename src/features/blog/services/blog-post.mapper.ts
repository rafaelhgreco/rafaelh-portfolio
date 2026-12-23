import type { BlogPost, BlogPostDto } from "../types";

const PUBLISHED_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

export function toBlogPost(dto: BlogPostDto): BlogPost {
	return {
		id: dto.id,
		title: dto.title,
		subtitle: PUBLISHED_DATE_FORMATTER.format(
			new Date(`${dto.publishedAt}T00:00:00Z`),
		),
		publishedAt: dto.publishedAt,
	};
}
