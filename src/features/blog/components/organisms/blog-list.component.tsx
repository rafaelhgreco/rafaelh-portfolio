import type { BlogPost } from "../../types";
import { BlogPostCard } from "../molecules/blog-post-card.component";

export interface BlogListProps {
	posts: readonly BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
	return (
		<ul className="m-0 flex list-none flex-col gap-8 p-0">
			{posts.map((post) => (
				<li key={post.id}>
					<BlogPostCard post={post} />
				</li>
			))}
		</ul>
	);
}
