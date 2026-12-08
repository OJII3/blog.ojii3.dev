export const POST_COLORS = [
	"rose",
	"orange",
	"yellow",
	"lime",
	"emerald",
	"indigo",
	"purple",
] as const;

export type PostColor = (typeof POST_COLORS)[number];

export type PostColorStyle = {
	hex: string;
	text: string;
	border: string;
	background: string;
	proseH2Border: string;
};

export const POST_COLOR_STYLES: Record<PostColor, PostColorStyle> = {
	rose: {
		hex: "#FF2056",
		text: "text-rose-500",
		border: "border-rose-500",
		background: "bg-rose-500",
		proseH2Border: "prose-h2:border-rose-500",
	},
	orange: {
		hex: "#FF6900",
		text: "text-orange-500",
		border: "border-orange-500",
		background: "bg-orange-500",
		proseH2Border: "prose-h2:border-orange-500",
	},
	yellow: {
		hex: "#FFBC00",
		text: "text-yellow-500",
		border: "border-yellow-500",
		background: "bg-yellow-500",
		proseH2Border: "prose-h2:border-yellow-500",
	},
	lime: {
		hex: "#7CCF00",
		text: "text-lime-500",
		border: "border-lime-500",
		background: "bg-lime-500",
		proseH2Border: "prose-h2:border-lime-500",
	},
	emerald: {
		hex: "#00BC7D",
		text: "text-emerald-500",
		border: "border-emerald-500",
		background: "bg-emerald-500",
		proseH2Border: "prose-h2:border-emerald-500",
	},
	indigo: {
		hex: "#615FFF",
		text: "text-indigo-500",
		border: "border-indigo-500",
		background: "bg-indigo-500",
		proseH2Border: "prose-h2:border-indigo-500",
	},
	purple: {
		hex: "#AD46FF",
		text: "text-purple-500",
		border: "border-purple-500",
		background: "bg-purple-500",
		proseH2Border: "prose-h2:border-purple-500",
	},
};

export const getPostColor = (date: string): PostColor => {
	const day = Number(date.slice(8, 10));
	return POST_COLORS[day % POST_COLORS.length] ?? POST_COLORS[0];
};
