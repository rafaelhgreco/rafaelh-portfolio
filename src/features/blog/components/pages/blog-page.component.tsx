import { useBlogPosts } from "../../hooks/use-blog-posts.hook";
import { BlogList } from "../organisms/blog-list.component";

export function BlogPage() {
	const { status, posts } = useBlogPosts();

	return (
		<main className="page-wrap px-4 py-12 sm:py-16">
			<section aria-labelledby="blog-heading" className="max-w-[65ch]">
				{status === "loading" ? (
					<output className="block text-sm text-text-subtle">
						Loading posts...
					</output>
				) : null}

				{status === "error" ? (
					<p role="alert" className="m-0 text-sm text-warning">
						Could not load blog posts.
					</p>
				) : null}

				{status === "success" ? <BlogList posts={posts} /> : null}
			</section>
		</main>
	);
}
