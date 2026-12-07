import type { AuthResult } from "@/lib/result";

export type EditableFrontmatter = {
	title?: string;
	date?: string | Date;
	tags?: string[];
	draft?: boolean;
};

export type EditablePost = {
	frontmatter: EditableFrontmatter;
	body: string;
	revision: number;
};

export type LoadEditablePostResult = AuthResult<EditablePost>;
