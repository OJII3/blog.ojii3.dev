import type { FC } from "react";
import wordmark from "@/assets/wordmark-for-og.svg?inline";
import { POST_COLOR_STYLES, POST_COLORS, type PostColor } from "@/lib/colors";

type Props = {
	title: string;
	color: PostColor;
	wordmarkSrc?: string;
};

export const OGImage: FC<Props> = ({ title, color, wordmarkSrc }) => {
	return (
		<div
			lang="ja-JP"
			style={{
				width: "100%",
				height: "100%",
				color: "#333",
				backgroundColor: "#fff",
				padding: "64px 160px",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				fontFamily: "M PLUS Rounded 1c",
				fontWeight: "bold",
			}}
		>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					gap: "20px",
					overflow: "hidden",
				}}
			>
				<img src={wordmarkSrc ?? wordmark} alt="" width={352} />
				<div
					style={{
						fontSize: "64px",
						WebkitLineClamp: 3,
						textOverflow: "ellipsis",
					}}
				>
					{title}
				</div>
			</div>
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<span style={{ fontSize: "32px", textAlign: "end" }}>by OJII3</span>
				<div style={{ display: "flex", gap: "12px" }}>
					{POST_COLORS.map((postColor) => (
						<div
							key={postColor}
							style={{
								width: "32px",
								height: "32px",
								borderRadius: "50px",
								backgroundColor: POST_COLOR_STYLES[postColor].hex,
								flex: "0 0 32px",
								flexGrow: postColor === color ? 1 : 0,
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
};
