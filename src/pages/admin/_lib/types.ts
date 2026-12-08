export type EditableFrontmatter = {
	title?: string;
	date?: string;
	tags?: string[];
	draft?: boolean;
};

export type EditablePost = {
	frontmatter: EditableFrontmatter;
	body: string;
	revision: number;
};
