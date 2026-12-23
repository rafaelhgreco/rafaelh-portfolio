import { APP_CONFIG } from "../config/app-config";
import { HttpError } from "../errors/http.error";

export interface HttpRequestOptions extends Omit<RequestInit, "body"> {
	body?: unknown;
}

function resolveUrl(path: string): string {
	if (/^https?:\/\//.test(path)) {
		return path;
	}

	const normalizedPath = path.startsWith("/") ? path : `/${path}`;
	return `${APP_CONFIG.apiBaseUrl}${normalizedPath}`;
}

async function parseResponseBody(response: Response): Promise<unknown> {
	if (response.status === 204) {
		return null;
	}

	const text = await response.text();
	if (text.length === 0) {
		return null;
	}

	const contentType = response.headers.get("content-type") ?? "";
	if (contentType.includes("application/json")) {
		return JSON.parse(text);
	}

	return text;
}

async function request<T>(
	path: string,
	options: HttpRequestOptions = {},
): Promise<T> {
	const { body, headers, ...init } = options;
	const requestHeaders = new Headers(headers);

	if (!requestHeaders.has("Accept")) {
		requestHeaders.set("Accept", "application/json");
	}

	if (body !== undefined && !requestHeaders.has("Content-Type")) {
		requestHeaders.set("Content-Type", "application/json");
	}

	const response = await fetch(resolveUrl(path), {
		...init,
		headers: requestHeaders,
		body: body === undefined ? undefined : JSON.stringify(body),
	});
	const responseBody = await parseResponseBody(response);

	if (!response.ok) {
		throw new HttpError(response.status, response.statusText, responseBody);
	}

	return responseBody as T;
}

export const httpClient = {
	get<T>(path: string, options: HttpRequestOptions = {}): Promise<T> {
		return request<T>(path, { ...options, method: "GET" });
	},
	post<T>(
		path: string,
		body: unknown,
		options: HttpRequestOptions = {},
	): Promise<T> {
		return request<T>(path, { ...options, method: "POST", body });
	},
	put<T>(
		path: string,
		body: unknown,
		options: HttpRequestOptions = {},
	): Promise<T> {
		return request<T>(path, { ...options, method: "PUT", body });
	},
	patch<T>(
		path: string,
		body: unknown,
		options: HttpRequestOptions = {},
	): Promise<T> {
		return request<T>(path, { ...options, method: "PATCH", body });
	},
	delete<T>(path: string, options: HttpRequestOptions = {}): Promise<T> {
		return request<T>(path, { ...options, method: "DELETE" });
	},
};
