import { defineMiddleware } from "astro:middleware";
import { getAdminAuth } from "@/auth";
import { withNoStore, withPublicHtmlCache } from "./cache-control";

const PRIVATE_ROUTES_PREFIX = "/admin";

const shouldCheckAdmin = (pathname: string) => {
	return pathname.startsWith(PRIVATE_ROUTES_PREFIX);
};

export const onRequest = defineMiddleware(async (context, next) => {
	const url = new URL(context.request.url);

	if (!shouldCheckAdmin(url.pathname)) {
		return withPublicHtmlCache(context.request, await next());
	}

	const auth = await getAdminAuth(context.request.headers);
	context.locals.user = auth.user;

	if (auth.required && !auth.user) {
		return withNoStore(
			new Response("Unauthorized", {
				status: 401,
				headers: { "Content-Type": "text/plain; charset=utf-8" },
			}),
		);
	}

	return withNoStore(await next());
});
