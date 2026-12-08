import { describe, expect, it } from "bun:test";
import { getPostColor } from "./colors";

describe("getPostColor", () => {
	it("maps the day of the month to the palette", () => {
		expect(getPostColor("2024-01-01")).toBe("orange");
		expect(getPostColor("2024-01-07")).toBe("rose");
		expect(getPostColor("2024-01-08")).toBe("orange");
	});
});
