export type ToastType = "success" | "error" | "info";

export interface ToastOptions {
	duration?: number;
}

const DEFAULT_DURATION = 3000;
const CONTAINER_CLASS = "toast-container";

const alertClassMap: Record<ToastType, string> = {
	success: "alert-success",
	error: "alert-error",
	info: "alert-info",
};

export const showToast = (
	message: string,
	type: ToastType = "info",
	options: ToastOptions = {},
) => {
	const { duration = DEFAULT_DURATION } = options;

	const existing = document.querySelector(`.${CONTAINER_CLASS}`);
	if (existing) existing.remove();

	const container = document.createElement("div");
	container.className = `${CONTAINER_CLASS} toast toast-top toast-end z-50`;

	const alertClass = alertClassMap[type];
	container.innerHTML = `<div class="alert ${alertClass} shadow-lg"><span>${message}</span></div>`;

	document.body.appendChild(container);

	setTimeout(() => container.remove(), duration);
};

export const showSuccess = (message: string, options?: ToastOptions) =>
	showToast(message, "success", options);

export const showError = (message: string, options?: ToastOptions) =>
	showToast(message, "error", options);

export const showInfo = (message: string, options?: ToastOptions) =>
	showToast(message, "info", options);
