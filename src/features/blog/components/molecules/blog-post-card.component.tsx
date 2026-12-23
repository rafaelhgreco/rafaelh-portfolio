import { renderAppLink } from "#/shared";
import type { BlogPost } from "../../types";
import { BlogDate } from "../atoms/blog-date.component";

export interface BlogPostCardProps {
	post: BlogPost;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
	return (
		<article>
			{renderAppLink({
				href: `/blog/${post.id}`,
				className:
					"group flex flex-col gap-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link",
				children: (
					<>
						<BlogDate dateTime={post.publishedAt}>{post.subtitle}</BlogDate>
						<h2 className="m-0 text-[24px] leading-tight font-normal text-text group-hover:underline group-hover:decoration-text/40 group-hover:underline-offset-4">
							{post.title}
						</h2>
					</>
				),
			})}
		</article>
	);
}
