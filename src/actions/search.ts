import { z } from "astro/zod";
import { createContentDb, getContentEnv } from "@/db/client";
import { getPostColor } from "@/lib/colors";
import { searchPosts } from "@/lib/content/repository";
import type { ContentPost, SearchResultItem } from "@/lib/content/types";

const MAX_QUERY_LENGTH = 200;
const MAX_TAGS = 10;
const TAG_PATTERN = /^[a-zA-Z0-9_-]+$/;
const MAX_RESULTS = 50;

export const searchPostsInput = z.object({
	query: z.string().optional(),
	tags: z.array(z.string()).optional(),
});

function createExcerpt(body: string, query: string | undefined): string {
	if (!query) {
		return body.slice(0, 100);
	}
	const index = body.toLowerCase().indexOf(query.toLowerCase());
	if (index === -1) {
		return body.slice(0, 100);
	}
	const start = Math.max(0, index - 40);
	const end = Math.min(body.length, index + query.length + 60);
	return body.slice(start, end);
}

type SearchableDb = Parameters<typeof searchPosts>[0];

export async function handleSearchPosts(
	input: z.infer<typeof searchPostsInput>,
	db: SearchableDb,
): Promise<SearchResultItem[]> {
	const rawQuery = input.query?.trim() || undefined;
	const rawTags = input.tags?.length ? input.tags : undefined;

	if (rawQuery && rawQuery.length > MAX_QUERY_LENGTH) {
		return [];
	}

	if (rawTags && rawTags.length > MAX_TAGS) {
		return [];
	}

	if (rawTags && !rawTags.every((t) => TAG_PATTERN.test(t))) {
		return [];
	}

	if (!rawQuery && !rawTags) {
		return [];
	}

	const posts: ContentPost[] = await searchPosts(db, {
		query: rawQuery,
		tags: rawTags,
		limit: MAX_RESULTS,
	});

	return posts.map((post) => ({
		slug: post.slug,
		title: post.title,
		excerpt: createExcerpt(post.body, rawQuery),
		date: post.date,
		color: getPostColor(post.date),
	}));
}

export async function searchPostsAction(
	input: z.infer<typeof searchPostsInput>,
): Promise<SearchResultItem[]> {
	const env = await getContentEnv();
	const db = createContentDb(env);
	return handleSearchPosts(input, db);
}
