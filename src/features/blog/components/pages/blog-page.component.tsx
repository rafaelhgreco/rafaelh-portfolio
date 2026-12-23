import { useBlogPosts } from "../../hooks/use-blog-posts.hook";
import { BlogList } from "../organisms/blog-list.component";

export function BlogPage() {
	const { status, posts } = useBlogPosts();

	return (
		<main className="page-wrap px-4 py-12 sm:py-16">
			<section aria-labelledby="blog-heading" className="max-w-[65ch]">
				<h1
					id="blog-heading"
					className="display-title m-0 mb-8 text-[26px] leading-[54px] font-normal text-text"
				>
					Blog
				</h1>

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
