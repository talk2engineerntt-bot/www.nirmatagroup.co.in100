import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gst-lookup-B34kZkvO.js
var GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
var CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var STATES = {
	"01": "Jammu and Kashmir",
	"02": "Himachal Pradesh",
	"03": "Punjab",
	"04": "Chandigarh",
	"05": "Uttarakhand",
	"06": "Haryana",
	"07": "Delhi",
	"08": "Rajasthan",
	"09": "Uttar Pradesh",
	"10": "Bihar",
	"11": "Sikkim",
	"12": "Arunachal Pradesh",
	"13": "Nagaland",
	"14": "Manipur",
	"15": "Mizoram",
	"16": "Tripura",
	"17": "Meghalaya",
	"18": "Assam",
	"19": "West Bengal",
	"20": "Jharkhand",
	"21": "Odisha",
	"22": "Chhattisgarh",
	"23": "Madhya Pradesh",
	"24": "Gujarat",
	"26": "Dadra and Nagar Haveli and Daman and Diu",
	"27": "Maharashtra",
	"29": "Karnataka",
	"30": "Goa",
	"31": "Lakshadweep",
	"32": "Kerala",
	"33": "Tamil Nadu",
	"34": "Puducherry",
	"35": "Andaman and Nicobar Islands",
	"36": "Telangana",
	"37": "Andhra Pradesh",
	"38": "Ladakh",
	"97": "Other Territory"
};
var cache = /* @__PURE__ */ new Map();
function validGstin(value) {
	if (!GSTIN_PATTERN.test(value)) return false;
	let sum = 0;
	for (let index = 0; index < 14; index += 1) {
		const product = CHARS.indexOf(value[index]) * (index % 2 === 0 ? 1 : 2);
		sum += Math.floor(product / 36) + product % 36;
	}
	return CHARS[(36 - sum % 36) % 36] === value[14];
}
function titleCase(value) {
	return value.toLowerCase().replace(/\b([a-z])/g, (letter) => letter.toUpperCase()).replace(/\s+/g, " ").trim();
}
function cookiesFrom(response) {
	const list = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
	if (list.length) return list.map((item) => item.split(";")[0]).join("; ");
	return (response.headers.get("set-cookie") ?? "").split(",").map((item) => item.split(";")[0].trim()).filter((item) => item.includes("=")).join("; ");
}
function cell(html, label) {
	return (html.match(new RegExp(`<td>\\s*${label}\\s*</td>\\s*<td>([\\s\\S]*?)</td>`, "i"))?.[1] ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&#x27;/g, "'").replace(/&/g, "&").replace(/\s+/g, " ").trim();
}
async function publicProfile(gstin) {
	const state = STATES[gstin.slice(0, 2)] ?? "";
	const empty = {
		gstin,
		name: "",
		address: "",
		phone: "",
		email: "",
		city: "",
		state
	};
	const cached = cache.get(gstin);
	if (cached) return cached;
	const page = await fetch("https://www.knowyourgst.com/gst-number-search/", {
		headers: { "User-Agent": "Mozilla/5.0" },
		signal: AbortSignal.timeout(12e3)
	});
	if (!page.ok) return empty;
	const token = (await page.text()).match(/name="csrfmiddlewaretoken" value="([^"]+)"/)?.[1];
	if (!token) return empty;
	const result = await fetch("https://www.knowyourgst.com/gst-number-search/", {
		method: "POST",
		headers: {
			"User-Agent": "Mozilla/5.0",
			"Content-Type": "application/x-www-form-urlencoded",
			Referer: "https://www.knowyourgst.com/gst-number-search/",
			Cookie: cookiesFrom(page)
		},
		body: new URLSearchParams({
			gstnum: gstin,
			csrfmiddlewaretoken: token
		}),
		signal: AbortSignal.timeout(12e3)
	});
	if (!result.ok) return empty;
	const body = await result.text();
	const legal = cell(body, "Legal Name");
	const street = cell(body, "Address");
	const city = cell(body, "Department Code and Type").match(/[- ]([A-Z][A-Z ]{2,}?),/)?.[1]?.trim() ?? "";
	const address = /sign up|pro account|not available/i.test(street) ? "" : street;
	const phone = cell(body, "Mobile") || cell(body, "Phone");
	const email = cell(body, "Email");
	const profile = {
		gstin,
		name: legal ? titleCase(legal) : "",
		address,
		phone: /\d{10}/.test(phone) ? phone : "",
		email: /@/.test(email) && !/gst\.gov|knowyourgst|example\.com/i.test(email) ? email : "",
		city: city ? titleCase(city) : "",
		state
	};
	if (profile.name) cache.set(gstin, profile);
	return profile;
}
var lookupGstin_createServerFn_handler = createServerRpc({
	id: "9f5df9d3e47ae79450b8a380c9bc86ba354160e02c89da8e55937d4c3ad0e3d6",
	name: "lookupGstin",
	filename: "src/lib/gst-lookup.ts"
}, (opts) => lookupGstin.__executeServer(opts));
var lookupGstin = createServerFn({ method: "POST" }).validator((input) => {
	const gstin = input && typeof input === "object" && typeof input.gstin === "string" ? input.gstin.trim().toUpperCase() : "";
	if (!validGstin(gstin)) throw new Error("That GSTIN is not valid.");
	return { gstin };
}).handler(lookupGstin_createServerFn_handler, async ({ data }) => publicProfile(data.gstin));
//#endregion
export { lookupGstin_createServerFn_handler };
