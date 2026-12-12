export const PUBLIC_HTML_CACHE_CONTROL =
	"public, max-age=30, stale-while-revalidate=300";

export const withNoStore = (response: Response) => {
	const headers = new Headers(response.headers);
	headers.set("Cache-Control", "private, no-store");

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
};

export const withPublicHtmlCache = (request: Request, response: Response) => {
	const contentType = response.headers.get("Content-Type") ?? "";
	const isCacheable =
		(request.method === "GET" || request.method === "HEAD") &&
		response.status === 200 &&
		contentType.startsWith("text/html");

	if (!isCacheable) {
		return response;
	}

	const headers = new Headers(response.headers);
	headers.set("Cache-Control", PUBLIC_HTML_CACHE_CONTROL);

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
};
