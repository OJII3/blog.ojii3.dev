import { listPostSummaries } from "@/lib/content/repository";
import type { ContentPost } from "@/lib/content/types";
import type { Result } from "@/lib/result";
import { err, ok } from "@/lib/result";

export type ContentListing = {
	entries: ContentListingEntry[];
	fetchedAt: string;
};

export type ContentListingEntry = Pick<
	ContentPost,
	"slug" | "title" | "date" | "draft" | "revision"
>;

export type ContentListingResult = Result<ContentListing>;

export const loadContentListing = async (
	db: Parameters<typeof listPostSummaries>[0],
	listPostSummariesFn: typeof listPostSummaries = listPostSummaries,
): Promise<ContentListingResult> => {
	try {
		const posts = await listPostSummariesFn(db, {
			includeDrafts: true,
		});
		const entries = posts.map(({ slug, title, date, draft, revision }) => ({
			slug,
			title,
			date,
			draft,
			revision,
		}));

		return ok({
			entries,
			fetchedAt: new Date().toISOString(),
		});
	} catch (error) {
		const message =
			error instanceof Error ? error.message : "未知のエラーが発生しました。";
		return err(message);
	}
};
