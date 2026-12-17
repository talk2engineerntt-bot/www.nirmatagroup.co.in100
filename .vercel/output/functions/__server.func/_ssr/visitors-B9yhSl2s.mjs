import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visitors-B9yhSl2s.js
var touchVisitors_createServerFn_handler = createServerRpc({
	id: "d0d9544c5f4cc0e03dca39357b664af6461c0b45e3f153abba41cc7e5e378bbf",
	name: "touchVisitors",
	filename: "src/lib/visitors.ts"
}, (opts) => touchVisitors.__executeServer(opts));
var touchVisitors = createServerFn({ method: "POST" }).validator((input) => {
	return { count: Boolean(input && typeof input === "object" && "count" in input && input.count) };
}).handler(touchVisitors_createServerFn_handler, async ({ data }) => {
	const { getSql } = await import("./db-gm8FVXUM.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	return (data.count ? await sql`
          update site_stats set visitors = visitors + 1 where id = 1 returning visitors
        ` : await sql`select visitors from site_stats where id = 1`)[0]?.visitors ?? 5e3;
});
//#endregion
export { touchVisitors_createServerFn_handler };
