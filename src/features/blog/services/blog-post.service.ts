import { httpClient } from "#/core";
import type { BlogPost, BlogPostDto } from "../types";
import { toBlogPost } from "./blog-post.mapper";

const BLOG_POSTS_PATH = "/blog";

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null;
}

function isBlogPostDto(value: unknown): value is BlogPostDto {
	if (!isRecord(value)) {
		return false;
	}

	return (
		typeof value.id === "string" &&
		typeof value.title === "string" &&
		typeof value.publishedAt === "string"
	);
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
	const payload = await httpClient.get<unknown>(BLOG_POSTS_PATH);

	if (!Array.isArray(payload)) {
		throw new Error("Unexpected blog posts response: expected an array");
	}

	return payload.filter(isBlogPostDto).map(toBlogPost);
}
