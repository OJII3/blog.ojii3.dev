import { getPost } from "@/lib/content/repository";
import type { EditablePost } from "./types";

export const loadEditablePost = async (
	db: Parameters<typeof getPost>[0],
	slug: string,
): Promise<EditablePost | null> => {
	const post = await getPost(db, slug);
	if (!post) return null;

	return {
		frontmatter: {
			title: post.title,
			date: post.date,
			tags: post.tags,
			draft: post.draft,
		},
		body: post.body,
		revision: post.revision,
	};
};
