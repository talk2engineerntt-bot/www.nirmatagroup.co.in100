import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn } from "./client-IWHfIGH2.mjs";
import { a as requestShopOtp, c as verifyShopOtp, t as Wordmark } from "./shop-auth-RUsUjWcg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BaGXYc1y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const [phone, setPhone] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [gmailError, setGmailError] = (0, import_react.useState)("");
	async function sendCode() {
		setBusy(true);
		setError("");
		try {
			const result = await requestShopOtp({ data: { phone } });
			setReason(result.sent ? "" : result.reason);
			setSent(result.sent ? "sent" : result.code);
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Could not send the code.");
		} finally {
			setBusy(false);
		}
	}
	async function verify() {
		setBusy(true);
		setError("");
		try {
			await verifyShopOtp({ data: {
				phone,
				code
			} });
			window.location.href = "/products";
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Could not sign in.");
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-paper px-4 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-lg border border-line bg-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 font-display text-2xl font-semibold text-navy",
					children: "Sign in with OTP"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: "Use your mobile number. Your product cart and searches stay with this number."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-5 block text-sm font-semibold text-navy",
					htmlFor: "shop-phone",
					children: "Mobile number"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "shop-phone",
					inputMode: "numeric",
					autoComplete: "tel",
					value: phone,
					onChange: (event) => setPhone(event.target.value),
					placeholder: "10-digit mobile",
					className: "mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					onClick: () => void sendCode(),
					className: "mt-3 w-full rounded-md bg-navy px-4 py-3 text-sm font-semibold text-on-navy disabled:opacity-60",
					children: "Send OTP"
				}),
				sent === "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-navy",
					children: "Code sent to your mobile. It expires in 5 minutes."
				}) : sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-navy",
					children: [
						reason ? `${reason} ` : null,
						"Use this code: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: sent
						}),
						". It expires in 5 minutes."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-4 block text-sm font-semibold text-navy",
					htmlFor: "shop-code",
					children: "OTP"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "shop-code",
					inputMode: "numeric",
					autoComplete: "one-time-code",
					value: code,
					onChange: (event) => setCode(event.target.value),
					placeholder: "6-digit code",
					className: "mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy || !sent,
					onClick: () => void verify(),
					className: "mt-3 w-full rounded-md border border-navy px-4 py-3 text-sm font-semibold text-navy disabled:opacity-60",
					children: "Sign in"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-mark",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setGmailError("");
						signIn("grok-google", { callbackURL: "/" }).catch((reason) => {
							setGmailError(reason instanceof Error ? reason.message : "Gmail sign-in could not start.");
						});
					},
					className: "mt-4 w-full text-sm font-semibold text-navy",
					children: "Continue with Gmail for saved files"
				}),
				gmailError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-mark",
					children: gmailError
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/",
					className: "mt-4 inline-block text-sm font-semibold text-navy",
					children: "Back to the site"
				})
			]
		})
	});
}
//#endregion
export { Login as component };
