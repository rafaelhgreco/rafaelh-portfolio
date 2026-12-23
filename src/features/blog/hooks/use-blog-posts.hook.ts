import { useEffect, useState } from "react";
import { fetchBlogPosts } from "../services/blog-post.service";
import type { BlogPost } from "../types";

export type BlogPostsState =
	| { status: "loading"; posts: readonly BlogPost[] }
	| { status: "success"; posts: readonly BlogPost[] }
	| { status: "error"; posts: readonly BlogPost[] };

export function useBlogPosts(): BlogPostsState {
	const [state, setState] = useState<BlogPostsState>({
		status: "loading",
		posts: [],
	});

	useEffect(() => {
		let isCancelled = false;

		async function loadBlogPosts(): Promise<void> {
			try {
				const posts = await fetchBlogPosts();
				if (!isCancelled) {
					setState({ status: "success", posts });
				}
			} catch {
				if (!isCancelled) {
					setState({ status: "error", posts: [] });
				}
			}
		}

		void loadBlogPosts();

		return () => {
			isCancelled = true;
		};
	}, []);

	return state;
}
