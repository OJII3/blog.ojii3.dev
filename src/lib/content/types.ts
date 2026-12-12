import type { PostColor } from "../colors";

export type ContentPost = {
	slug: string;
	title: string;
	date: string;
	tags: string[];
	draft: boolean;
	body: string;
	renderedHtml: string;
	revision: number;
};

export type PostSummary = Omit<ContentPost, "body" | "renderedHtml">;

export type PostLink = {
	slug: string;
	title: string;
};

export type SearchResultItem = {
	slug: string;
	title: string;
	excerpt: string;
	date: string;
	color: PostColor;
};

export type RenderContentHtml = (body: string, slug: string) => Promise<string>;

export type UpdatePostInput = Omit<ContentPost, "renderedHtml" | "revision"> & {
	revision: number;
};

export type UpdatePostResult =
	| { kind: "updated"; revision: number }
	| { kind: "conflict" }
	| { kind: "not-found" };

export type CreatePostInput = Omit<
	ContentPost,
	"slug" | "renderedHtml" | "revision"
>;

export type CreatePostResult =
	| { kind: "created"; slug: string; revision: number }
	| { kind: "conflict" };
