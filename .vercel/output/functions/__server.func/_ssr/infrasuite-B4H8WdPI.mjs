import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Wordmark } from "./shop-auth-RUsUjWcg.mjs";
import { a as SignedIn, c as touchVisitors, i as ShopAccount, n as InstallApp, o as SiteRadio, r as NAV, s as UserButton } from "./home-RCeNyYxh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/infrasuite-B4H8WdPI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var APP = "https://infrasuite-preview.emergent.host";
function InfraSuitePage() {
	const [visitors, setVisitors] = (0, import_react.useState)(5e3);
	(0, import_react.useEffect)(() => {
		touchVisitors({ data: { count: false } }).then(setVisitors).catch(() => setVisitors(5e3));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-paper text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "shrink-0 border-b border-line/80 bg-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center justify-between gap-3 bg-navy px-4 py-1.5 text-xs text-on-navy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-gold",
							children: visitors.toLocaleString("en-IN")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-on-navy/80",
							children: " visitors"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopAccount, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstallApp, {})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-4 sm:py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						"aria-label": "Nirmata Group home",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteRadio, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#contact",
							className: "hidden rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy transition hover:bg-navy-deep sm:inline-flex",
							children: "Request a proposal"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Service desks",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-6xl overflow-x-auto sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6",
						children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: item.href,
							className: "flex shrink-0 items-center justify-center whitespace-nowrap border-t border-line px-3 py-3 text-center text-xs font-semibold leading-tight text-navy transition hover:bg-paper sm:shrink sm:whitespace-normal sm:px-2 sm:text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sm:hidden",
								children: item.short
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: item.label
							})]
						}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/infrasuite",
							"aria-current": "page",
							className: "flex shrink-0 items-center justify-center whitespace-nowrap border-t border-gold bg-navy px-3 py-3 text-center text-xs font-semibold leading-tight text-on-navy sm:shrink sm:whitespace-normal sm:px-2 sm:text-sm",
							children: "InfraSuite"
						})]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			title: "InfraSuite",
			src: APP,
			className: "min-h-0 w-full flex-1 border-0",
			allow: "camera; microphone; geolocation; clipboard-read; clipboard-write; fullscreen"
		})]
	});
}
//#endregion
export { InfraSuitePage as component };
