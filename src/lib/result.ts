export type Result<T, E = string> =
	| { ok: true; value: T }
	| { ok: false; error: E };

export type AuthResult<T, E = string> =
	| { ok: true; value: T }
	| { ok: false; error: E; unauthorized?: false }
	| { ok: false; error: "UNAUTHORIZED"; unauthorized: true };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });

export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export const unauthorized = (): AuthResult<never, "UNAUTHORIZED"> => ({
	ok: false,
	error: "UNAUTHORIZED",
	unauthorized: true,
});

export const isUnauthorized = <T, E>(
	result: AuthResult<T, E>,
): result is { ok: false; error: "UNAUTHORIZED"; unauthorized: true } =>
	!result.ok && "unauthorized" in result && result.unauthorized === true;

export const map = <T, U, E>(
	result: Result<T, E>,
	fn: (value: T) => U,
): Result<U, E> => (result.ok ? ok(fn(result.value)) : result);

export const mapError = <T, E, F>(
	result: Result<T, E>,
	fn: (error: E) => F,
): Result<T, F> => (result.ok ? result : err(fn(result.error)));

export const fromPromise = async <T>(
	promise: Promise<T>,
): Promise<Result<T, Error>> => {
	try {
		const value = await promise;
		return ok(value);
	} catch (e) {
		return err(e instanceof Error ? e : new Error(String(e)));
	}
};
