import { delay, HttpResponse, http } from "msw";
import { APP_CONFIG } from "../config/app-config";

interface MockBlogPost {
	id: string;
	title: string;
	publishedAt: string;
}

const MOCK_BLOG_POSTS: readonly MockBlogPost[] = [
	{
		id: "building-in-msw-mocks",
		title: "Building in MSW mocks",
		publishedAt: "2025-01-16",
	},
	{
		id: "designing-calm-interfaces",
		title: "Designing calm interfaces",
		publishedAt: "2025-01-09",
	},
	{
		id: "accessible-forms-in-practice",
		title: "Accessible forms in practice",
		publishedAt: "2024-12-18",
	},
	{
		id: "thinking-in-design-systems",
		title: "Thinking in design systems",
		publishedAt: "2024-12-04",
	},
	{
		id: "why-i-build-with-typescript",
		title: "Why I build with TypeScript",
		publishedAt: "2024-11-21",
	},
	{
		id: "notes-on-react-server-components",
		title: "Notes on React Server Components",
		publishedAt: "2024-11-07",
	},
];

const MOCK_RESPONSE_DELAY_MS = 150;

export const handlers = [
	http.get(`${APP_CONFIG.apiBaseUrl}/blog`, async () => {
		await delay(MOCK_RESPONSE_DELAY_MS);
		return HttpResponse.json(MOCK_BLOG_POSTS);
	}),
	http.get(`${APP_CONFIG.apiBaseUrl}/blog/:slug`, async ({ params }) => {
		await delay(MOCK_RESPONSE_DELAY_MS);
		const post = MOCK_BLOG_POSTS.find(
			(item) => item.id === String(params.slug),
		);

		if (!post) {
			return new HttpResponse(null, { status: 404 });
		}

		return HttpResponse.json(post);
	}),
];
