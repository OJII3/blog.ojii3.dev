import { describe, expect, it } from "bun:test";
import type { AccessAuthConfig, AccessIdentity, AdminAuth } from "@/auth";
import { requireAdmin } from "./require-admin";

const requiredConfig: AccessAuthConfig = {
	required: true,
	teamDomain: "https://example.cloudflareaccess.com",
	audience: "test-audience",
};

describe("requireAdmin", () => {
	it("throws UNAUTHORIZED when Access is required and no identity exists", async () => {
		const auth: AdminAuth = { required: true, user: null };

		await expect(
			requireAdmin(new Headers(), requiredConfig, async () => auth),
		).rejects.toMatchObject({ code: "UNAUTHORIZED" });
	});

	it("returns null when Access is not required", async () => {
		const result = await requireAdmin(
			new Headers(),
			{ required: false },
			async () => ({ required: false, user: null }),
		);

		expect(result).toBeNull();
	});

	it("returns the user when Access identity is valid", async () => {
		const user: AccessIdentity = {
			id: "1",
			email: "test@example.com",
			name: "Test",
		};

		const result = await requireAdmin(
			new Headers(),
			requiredConfig,
			async () => ({ required: true, user }),
		);

		expect(result).toEqual(user);
	});
});
