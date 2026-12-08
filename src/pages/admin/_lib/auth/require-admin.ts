import { ActionError } from "astro:actions";
import {
	type AccessAuthConfig,
	type AccessIdentity,
	type AdminAuth,
	getAdminAuth,
} from "@/auth";

type GetAdminAuth = (
	headers: Headers,
	config?: AccessAuthConfig,
) => Promise<AdminAuth>;

export async function requireAdmin(
	headers: Headers,
	config?: AccessAuthConfig,
	getAuth: GetAdminAuth = getAdminAuth,
): Promise<AccessIdentity | null> {
	const auth = await getAuth(headers, config);
	if (auth.required && !auth.user) {
		throw new ActionError({ code: "UNAUTHORIZED" });
	}
	return auth.user;
}
