import { describe, expect, it } from "bun:test";
import {
	PUBLIC_HTML_CACHE_CONTROL,
	withNoStore,
	withPublicHtmlCache,
} from "./cache-control";

describe("withNoStore", () => {
	it("prevents a dynamic response from being cached", async () => {
		const response = withNoStore(
			new Response("private content", {
				status: 302,
				headers: { Location: "/login" },
			}),
		);

		expect(response.status).toBe(302);
		expect(response.headers.get("location")).toBe("/login");
		expect(response.headers.get("cache-control")).toBe("private, no-store");
		expect(await response.text()).toBe("private content");
	});
});

describe("withPublicHtmlCache", () => {
	it("makes a public HTML response reusable by prefetch", async () => {
		const response = withPublicHtmlCache(
			new Request("https://blog.example.com/"),
			new Response("<p>post</p>", {
				headers: { "Content-Type": "text/html; charset=utf-8" },
			}),
		);

		expect(response.status).toBe(200);
		expect(response.headers.get("cache-control")).toBe(
			PUBLIC_HTML_CACHE_CONTROL,
		);
		expect(await response.text()).toBe("<p>post</p>");
	});

	it("leaves non-HTML and error responses untouched", () => {
		const request = new Request("https://blog.example.com/");
		const json = withPublicHtmlCache(
			request,
			new Response("{}", { headers: { "Content-Type": "application/json" } }),
		);
		const notFound = withPublicHtmlCache(
			request,
			new Response("not found", {
				status: 404,
				headers: { "Content-Type": "text/html" },
			}),
		);

		expect(json.headers.get("cache-control")).toBeNull();
		expect(notFound.headers.get("cache-control")).toBeNull();
	});
});
