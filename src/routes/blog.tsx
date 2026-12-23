import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "#/features/blog";

export const Route = createFileRoute("/blog")({
	head: () => ({
		meta: [{ title: "Blog" }],
	}),
	component: BlogPage,
});
