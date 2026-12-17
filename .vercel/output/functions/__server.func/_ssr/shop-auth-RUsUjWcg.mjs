import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-auth-RUsUjWcg.js
var import_jsx_runtime = require_jsx_runtime();
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: "/brand/mark.png",
		alt: "",
		width: 36,
		height: 36,
		decoding: "async",
		className
	});
}
function Wordmark({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-9 w-9 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-display text-lg font-semibold tracking-tight text-navy",
				children: "Nirmata Group"
			}), compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden text-xs font-medium text-muted sm:block",
				children: "Engineers, Contractors & Legal Advisors"
			})]
		})]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function mobile(raw) {
	const digits = raw.replace(/\D/g, "");
	const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
	if (!/^[6-9]\d{9}$/.test(local)) throw new Error("Enter a 10-digit mobile number.");
	return local;
}
var requestShopOtp = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object" || !("phone" in input) || typeof input.phone !== "string") throw new Error("Enter a 10-digit mobile number.");
	return { phone: mobile(input.phone) };
}).handler(createSsrRpc("d8e6a74264ae062d52be52c500ada2d818c494f7a4725776e801393112ff36ce"));
var verifyShopOtp = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object" || !("phone" in input) || !("code" in input)) throw new Error("Enter the 6-digit code.");
	const phone = mobile(String(input.phone ?? ""));
	const code = String(input.code ?? "").replace(/\D/g, "");
	if (!/^\d{6}$/.test(code)) throw new Error("Enter the 6-digit code.");
	return {
		phone,
		code
	};
}).handler(createSsrRpc("675712133d9d1d5254b3d8960ea729b43921d30d81401fcad8ba0a8a527ea15e"));
var getShopSession = createServerFn({ method: "GET" }).handler(createSsrRpc("40bd8e032d1a036f227bac96b5e89b9665e937db7498b7636851cf86e961c04e"));
var signOutShop = createServerFn({ method: "POST" }).handler(createSsrRpc("9869eef60141c663c288401128641c023c060c38e7b58c98cc6742c8a76fb1b5"));
var loadShopData = createServerFn({ method: "GET" }).handler(createSsrRpc("0675ce7e2dab7c1218b210d789f91889fafb3216a879608117d810478fb9b9b4"));
var saveShopData = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object") throw new Error("Nothing to save.");
	const source = input;
	const cart = {};
	if (source.cart && typeof source.cart === "object") for (const [name, qty] of Object.entries(source.cart).slice(0, 40)) {
		const count = typeof qty === "number" ? Math.floor(qty) : 0;
		if (name.trim() && count > 0 && count < 100) cart[name.slice(0, 80)] = count;
	}
	return {
		cart,
		searches: Array.isArray(source.searches) ? source.searches.filter((item) => typeof item === "string").map((item) => item.trim().slice(0, 40)).filter(Boolean).slice(0, 8) : []
	};
}).handler(createSsrRpc("7137111353d3e7f9c98d0520737662337e7670f644d7b4cd86233a8c9596318f"));
//#endregion
export { requestShopOtp as a, verifyShopOtp as c, loadShopData as i, createSsrRpc as n, saveShopData as o, getShopSession as r, signOutShop as s, Wordmark as t };
