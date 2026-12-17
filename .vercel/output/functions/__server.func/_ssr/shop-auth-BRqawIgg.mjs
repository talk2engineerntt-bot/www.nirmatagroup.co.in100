import { l as setCookie$1, o as deleteCookie$1, r as createServerFn, s as getCookie } from "./ssr.mjs";
import { t as env } from "./env.server-wS9zOhV6.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-auth-BRqawIgg.js
var COOKIE = "nirmata_shop";
function mobile(raw) {
	const digits = raw.replace(/\D/g, "");
	const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
	if (!/^[6-9]\d{9}$/.test(local)) throw new Error("Enter a 10-digit mobile number.");
	return local;
}
function smsError(payload) {
	const message = payload?.message;
	if (Array.isArray(message)) return message.map(String).join(" ");
	if (typeof message === "string" && message.trim()) return message;
	return "The SMS provider did not send the code.";
}
async function sendSms(phone, code) {
	const { fast2smsKey } = await import("./sms.server-7YGFRu2S.mjs");
	const fast2 = env("FAST2SMS_API_KEY") || fast2smsKey;
	if (fast2) {
		const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
			method: "POST",
			headers: {
				authorization: fast2,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				route: "otp",
				variables_values: code,
				flash: 0,
				numbers: phone
			})
		});
		const payload = await response.json().catch(() => null);
		if (!response.ok || payload?.return === false) throw new Error(smsError(payload));
		return true;
	}
	const msg91 = env("MSG91_AUTHKEY");
	const template = env("MSG91_TEMPLATE_ID");
	if (msg91 && template) {
		const url = new URL("https://control.msg91.com/api/v5/otp");
		url.searchParams.set("template_id", template);
		url.searchParams.set("mobile", `91${phone}`);
		url.searchParams.set("otp", code);
		if (!(await fetch(url, { headers: { authkey: msg91 } })).ok) throw new Error("The SMS provider did not send the code.");
		return true;
	}
	return false;
}
function hashCode(phone, code) {
	return createHash("sha256").update(`${phone}:${code}`).digest("hex");
}
async function db() {
	const { getSql } = await import("./db-gm8FVXUM.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await sql.query(`create table if not exists shop_otp (
    phone text primary key,
    code_hash text not null,
    expires_at timestamptz not null
  )`);
	await sql.query(`create table if not exists shop_sessions (
    token text primary key,
    phone text not null,
    created_at timestamptz not null default now()
  )`);
	await sql.query(`create table if not exists shop_data (
    phone text primary key,
    cart text not null default '{}',
    searches text not null default '[]'
  )`);
	return sql;
}
async function phoneFromCookie() {
	const token = getCookie(COOKIE);
	if (!token) return null;
	return (await (await db())`select phone from shop_sessions where token = ${token}`)[0]?.phone ?? null;
}
var requestShopOtp_createServerFn_handler = createServerRpc({
	id: "d8e6a74264ae062d52be52c500ada2d818c494f7a4725776e801393112ff36ce",
	name: "requestShopOtp",
	filename: "src/lib/shop-auth.ts"
}, (opts) => requestShopOtp.__executeServer(opts));
var requestShopOtp = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object" || !("phone" in input) || typeof input.phone !== "string") throw new Error("Enter a 10-digit mobile number.");
	return { phone: mobile(input.phone) };
}).handler(requestShopOtp_createServerFn_handler, async ({ data }) => {
	const code = String(Math.floor(1e5 + Math.random() * 9e5));
	await (await db())`
      insert into shop_otp (phone, code_hash, expires_at)
      values (${data.phone}, ${hashCode(data.phone, code)}, now() + interval '5 minutes')
      on conflict (phone) do update set code_hash = excluded.code_hash, expires_at = excluded.expires_at
    `;
	let reason = "";
	try {
		if (await sendSms(data.phone, code)) return {
			ok: true,
			sent: true
		};
	} catch (error) {
		reason = error instanceof Error ? error.message : "The SMS provider did not send the code.";
	}
	return {
		ok: true,
		sent: false,
		code,
		reason
	};
});
var verifyShopOtp_createServerFn_handler = createServerRpc({
	id: "675712133d9d1d5254b3d8960ea729b43921d30d81401fcad8ba0a8a527ea15e",
	name: "verifyShopOtp",
	filename: "src/lib/shop-auth.ts"
}, (opts) => verifyShopOtp.__executeServer(opts));
var verifyShopOtp = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object" || !("phone" in input) || !("code" in input)) throw new Error("Enter the 6-digit code.");
	const phone = mobile(String(input.phone ?? ""));
	const code = String(input.code ?? "").replace(/\D/g, "");
	if (!/^\d{6}$/.test(code)) throw new Error("Enter the 6-digit code.");
	return {
		phone,
		code
	};
}).handler(verifyShopOtp_createServerFn_handler, async ({ data }) => {
	const sql = await db();
	const row = (await sql`
      select code_hash, expires_at from shop_otp where phone = ${data.phone}
    `)[0];
	const expires = row ? new Date(row.expires_at).getTime() : 0;
	const expected = Buffer.from(row?.code_hash ?? "");
	const actual = Buffer.from(hashCode(data.phone, data.code));
	const match = expected.length === actual.length && timingSafeEqual(expected, actual);
	if (!row || expires < Date.now() || !match) throw new Error("That code is wrong or has expired.");
	const token = randomBytes(24).toString("hex");
	await sql`delete from shop_otp where phone = ${data.phone}`;
	await sql`insert into shop_sessions (token, phone) values (${token}, ${data.phone})`;
	await sql`
      insert into shop_data (phone, cart, searches) values (${data.phone}, '{}', '[]')
      on conflict (phone) do nothing
    `;
	setCookie$1(COOKIE, token, {
		httpOnly: true,
		path: "/",
		sameSite: "lax",
		maxAge: 2592e3
	});
	return {
		ok: true,
		phone: data.phone
	};
});
var getShopSession_createServerFn_handler = createServerRpc({
	id: "40bd8e032d1a036f227bac96b5e89b9665e937db7498b7636851cf86e961c04e",
	name: "getShopSession",
	filename: "src/lib/shop-auth.ts"
}, (opts) => getShopSession.__executeServer(opts));
var getShopSession = createServerFn({ method: "GET" }).handler(getShopSession_createServerFn_handler, async () => {
	return { phone: await phoneFromCookie() };
});
var signOutShop_createServerFn_handler = createServerRpc({
	id: "9869eef60141c663c288401128641c023c060c38e7b58c98cc6742c8a76fb1b5",
	name: "signOutShop",
	filename: "src/lib/shop-auth.ts"
}, (opts) => signOutShop.__executeServer(opts));
var signOutShop = createServerFn({ method: "POST" }).handler(signOutShop_createServerFn_handler, async () => {
	const token = getCookie(COOKIE);
	if (token) await (await db())`delete from shop_sessions where token = ${token}`;
	deleteCookie$1(COOKIE, { path: "/" });
	return { ok: true };
});
function readJson(value, fallback) {
	if (typeof value !== "string") return fallback;
	try {
		return JSON.parse(value);
	} catch {
		return fallback;
	}
}
var loadShopData_createServerFn_handler = createServerRpc({
	id: "0675ce7e2dab7c1218b210d789f91889fafb3216a879608117d810478fb9b9b4",
	name: "loadShopData",
	filename: "src/lib/shop-auth.ts"
}, (opts) => loadShopData.__executeServer(opts));
var loadShopData = createServerFn({ method: "GET" }).handler(loadShopData_createServerFn_handler, async () => {
	const phone = await phoneFromCookie();
	if (!phone) return {
		phone: null,
		cart: {},
		searches: []
	};
	const rows = await (await db())`select cart, searches from shop_data where phone = ${phone}`;
	return {
		phone,
		cart: readJson(rows[0]?.cart, {}),
		searches: readJson(rows[0]?.searches, []).filter((item) => typeof item === "string").slice(0, 8)
	};
});
var saveShopData_createServerFn_handler = createServerRpc({
	id: "7137111353d3e7f9c98d0520737662337e7670f644d7b4cd86233a8c9596318f",
	name: "saveShopData",
	filename: "src/lib/shop-auth.ts"
}, (opts) => saveShopData.__executeServer(opts));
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
}).handler(saveShopData_createServerFn_handler, async ({ data }) => {
	const phone = await phoneFromCookie();
	if (!phone) return { ok: false };
	await (await db())`
      insert into shop_data (phone, cart, searches)
      values (${phone}, ${JSON.stringify(data.cart)}, ${JSON.stringify(data.searches)})
      on conflict (phone) do update set cart = excluded.cart, searches = excluded.searches
    `;
	return { ok: true };
});
//#endregion
export { getShopSession_createServerFn_handler, loadShopData_createServerFn_handler, requestShopOtp_createServerFn_handler, saveShopData_createServerFn_handler, signOutShop_createServerFn_handler, verifyShopOtp_createServerFn_handler };
