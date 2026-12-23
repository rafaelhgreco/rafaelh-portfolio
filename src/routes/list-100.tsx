import { createFileRoute } from "@tanstack/react-router";
import { List100Page } from "#/features/list-100";

export const Route = createFileRoute("/list-100")({
	head: () => ({
		meta: [{ title: "List 100" }],
	}),
	component: List100Page,
});
