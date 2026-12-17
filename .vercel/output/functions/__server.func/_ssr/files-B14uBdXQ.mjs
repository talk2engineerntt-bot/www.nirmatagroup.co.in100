import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-wa65Wzlh.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/files-B14uBdXQ.js
var MAX_CONTENT = 6e6;
var STORAGE_QUOTA = 209715200;
function fileBytes(data) {
	const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0;
	return Math.max(0, Math.floor(data.length * 3 / 4) - padding);
}
function cleanSave(input) {
	if (!input || typeof input !== "object") throw new Error("Invalid file");
	const { name, kind, data } = input;
	if (typeof name !== "string" || name.trim().length < 1 || name.length > 180) throw new Error("Invalid name");
	if (typeof kind !== "string" || kind.length > 40) throw new Error("Invalid kind");
	if (typeof data !== "string" || data.length < 1 || data.length > MAX_CONTENT) throw new Error("Each file must be under 4.5 MB. The 200 MB limit is the total for this account.");
	return {
		name: name.trim(),
		kind,
		data,
		bytes: fileBytes(data)
	};
}
async function gmailFor(userId) {
	const { getSql } = await import("./db-gm8FVXUM.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const email = (await sql`select email from "user" where id = ${userId}`)[0]?.email?.toLowerCase() ?? "";
	if (!email.endsWith("@gmail.com") && !email.endsWith("@googlemail.com")) throw new Error("Sign in with a Gmail address to save files.");
	return {
		sql,
		email
	};
}
var listSavedFiles_createServerFn_handler = createServerRpc({
	id: "9aabbae4076a016a1e3040af1228645acacc5d98d855c5b954768215f3c2389e",
	name: "listSavedFiles",
	filename: "src/lib/files.ts"
}, (opts) => listSavedFiles.__executeServer(opts));
var listSavedFiles = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listSavedFiles_createServerFn_handler, async ({ context }) => {
	const { sql } = await gmailFor(context.userId);
	const files = await sql`
      select id, name, kind, bytes, created_at::text as created_at
      from user_files
      where user_id = ${context.userId}
      order by created_at desc
      limit 200
    `;
	const totals = await sql`
      select coalesce(sum(bytes), 0)::int as used from user_files where user_id = ${context.userId}
    `;
	return {
		files,
		used: Number(totals[0]?.used ?? 0),
		quota: STORAGE_QUOTA
	};
});
var saveFile_createServerFn_handler = createServerRpc({
	id: "99347eebb5bd18d3b3269588b621336bf4b16d8559cd6f788045a81e8cec947f",
	name: "saveFile",
	filename: "src/lib/files.ts"
}, (opts) => saveFile.__executeServer(opts));
var saveFile = createServerFn({ method: "POST" }).validator(cleanSave).middleware([authMiddleware]).handler(saveFile_createServerFn_handler, async ({ context, data }) => {
	const { sql } = await gmailFor(context.userId);
	const id = crypto.randomUUID();
	if (!(await sql`
      insert into user_files (id, user_id, name, kind, content, bytes)
      select ${id}, ${context.userId}, ${data.name}, ${data.kind}, ${data.data}, ${data.bytes}
      where (
        select coalesce(sum(bytes), 0) from user_files where user_id = ${context.userId}
      ) + ${data.bytes} <= ${STORAGE_QUOTA}
      returning id
    `)[0]) throw new Error("This account has used its 200 MB. Delete a saved file, then try again.");
	return { id };
});
var deleteSavedFile_createServerFn_handler = createServerRpc({
	id: "26c20d54aced7edb0ad3d6bfbd17ec4da089b1e39b79ded3de020cf4be710085",
	name: "deleteSavedFile",
	filename: "src/lib/files.ts"
}, (opts) => deleteSavedFile.__executeServer(opts));
var deleteSavedFile = createServerFn({ method: "POST" }).validator((id) => {
	if (typeof id !== "string" || id.length < 8) throw new Error("Invalid file");
	return id;
}).middleware([authMiddleware]).handler(deleteSavedFile_createServerFn_handler, async ({ context, data }) => {
	const { sql } = await gmailFor(context.userId);
	await sql`delete from user_files where id = ${data} and user_id = ${context.userId}`;
	return { ok: true };
});
var readSavedFile_createServerFn_handler = createServerRpc({
	id: "93b5b938461073365e6c878574e501f812ea5466400e9127dbcb02300524d49b",
	name: "readSavedFile",
	filename: "src/lib/files.ts"
}, (opts) => readSavedFile.__executeServer(opts));
var readSavedFile = createServerFn({ method: "POST" }).validator((id) => {
	if (typeof id !== "string" || id.length < 8) throw new Error("Invalid file");
	return id;
}).middleware([authMiddleware]).handler(readSavedFile_createServerFn_handler, async ({ context, data }) => {
	const { sql } = await gmailFor(context.userId);
	const rows = await sql`
      select name, content from user_files where id = ${data} and user_id = ${context.userId}
    `;
	if (!rows[0]) throw new Error("File not found");
	return rows[0];
});
//#endregion
export { deleteSavedFile_createServerFn_handler, listSavedFiles_createServerFn_handler, readSavedFile_createServerFn_handler, saveFile_createServerFn_handler };
