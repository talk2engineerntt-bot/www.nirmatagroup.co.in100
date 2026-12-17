import { r as createServerFn } from "./ssr.mjs";
import { i as GoogleDriveTools, r as ConnectorType } from "./types-BU_vzhZ-.mjs";
import { r as isLoginRequired, t as isConnectorPending } from "./login-BxQ-E10E.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/drive-H5M7-ADa.js
var MESSAGE_RULES = [
	{
		needles: ["not_connected", "failed_precondition"],
		kind: "not_connected",
		message: "Connect this connector in Grok to load your data."
	},
	{
		needles: ["scope_denied"],
		kind: "scope_denied",
		message: "This view isn't available — the app requested a tool outside its grant."
	},
	{
		needles: ["access_denied"],
		kind: "access_denied",
		message: "You don't have access to this data."
	}
];
function matchMessageRule(raw) {
	return MESSAGE_RULES.find((rule) => rule.needles.some((needle) => raw.includes(needle)));
}
function classifyCallToolError(result) {
	if (result.ok) return null;
	const detail = result.errorMessage || void 0;
	const raw = (result.errorMessage ?? "").toLowerCase();
	if (isConnectorPending(result)) return {
		kind: "pending",
		message: "Connecting to your data…",
		detail
	};
	if (raw.includes("missing_connector_token")) return {
		kind: "error",
		message: "Open this app from Grok to load your data.",
		detail
	};
	if (isLoginRequired(result)) return {
		kind: "login",
		message: "Continue with Grok to load your data.",
		detail
	};
	const rule = matchMessageRule(raw);
	if (rule) return {
		kind: rule.kind,
		message: rule.message,
		detail
	};
	return {
		kind: "error",
		message: detail ?? "Something went wrong. Try again.",
		detail
	};
}
var FOLDER = "Nirmata Group";
async function drive(tool, args) {
	const { callTool } = await import("./client.server-2r0iXDIV.mjs");
	return callTool(tool, args, { connectorType: ConnectorType.GoogleDrive });
}
function itemsFrom(data) {
	const record = data && typeof data === "object" ? data : {};
	return (Array.isArray(data) ? data : Array.isArray(record.files) ? record.files : Array.isArray(record.items) ? record.items : Array.isArray(record.results) ? record.results : []).flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const row = item;
		const id = String(row.file_id ?? row.fileId ?? row.id ?? "");
		const name = String(row.name ?? row.title ?? "");
		if (!id || !name) return [];
		const linkValue = row.web_view_link ?? row.webViewLink;
		return [{
			id,
			name,
			link: typeof linkValue === "string" ? linkValue : null,
			mime: String(row.mime_type ?? row.mimeType ?? "")
		}];
	});
}
function viewFrom(result, files = [], folderId = null) {
	if (result.ok) return {
		state: "ready",
		message: "Google Drive is connected.",
		folderId,
		files
	};
	const classified = classifyCallToolError(result);
	const base = {
		folderId: null,
		files: [],
		detail: classified?.detail,
		loginUrl: result.loginUrl
	};
	if (result.pending || classified?.kind === "pending") return {
		...base,
		state: "pending",
		message: "Connecting to Google Drive…"
	};
	if (result.loginRequired || classified?.kind === "login") return {
		...base,
		state: "login",
		message: "Continue with Grok to use Google Drive."
	};
	if (classified?.kind === "not_connected") return {
		...base,
		state: "not_connected",
		message: "Connect Google Drive and Gmail in Grok, then open this site again."
	};
	if (classified?.kind === "scope_denied") return {
		...base,
		state: "unavailable",
		message: "Google Drive is not available for this app."
	};
	if (classified?.kind === "access_denied") return {
		...base,
		state: "error",
		message: "You don't have access to this Google Drive."
	};
	return {
		...base,
		state: "error",
		message: classified?.message ?? "Google Drive could not be reached."
	};
}
async function findFolder() {
	const found = await drive(GoogleDriveTools.search, {
		query: FOLDER,
		max_results: 20
	});
	if (!found.ok) return {
		found,
		folder: null
	};
	return {
		found,
		folder: itemsFrom(found.data).find((item) => item.name === FOLDER && item.mime?.includes("folder")) ?? itemsFrom(found.data).find((item) => item.name === FOLDER) ?? null
	};
}
async function loadDriveView() {
	const { found, folder } = await findFolder();
	if (!found.ok) return viewFrom(found);
	if (!folder) return {
		state: "ready",
		message: "Google Drive is connected. The Nirmata Group folder will be created when you save.",
		folderId: null,
		files: []
	};
	const listed = await drive(GoogleDriveTools.listFolder, { folder_id: folder.id });
	if (!listed.ok) return viewFrom(listed);
	return {
		state: "ready",
		message: "Google Drive is connected.",
		folderId: folder.id,
		files: itemsFrom(listed.data)
	};
}
async function ensureFolderView() {
	const { found, folder } = await findFolder();
	if (!found.ok) return viewFrom(found);
	if (!folder) {
		const created = await drive(GoogleDriveTools.createFolder, { name: FOLDER });
		if (!created.ok) return viewFrom(created);
	}
	return loadDriveView();
}
var loadDrive_createServerFn_handler = createServerRpc({
	id: "85ede1c892259182a32522525ed9d7993f1bcad58de8df1a1b1b8306a9541614",
	name: "loadDrive",
	filename: "src/lib/drive.ts"
}, (opts) => loadDrive.__executeServer(opts));
var loadDrive = createServerFn({ method: "POST" }).handler(loadDrive_createServerFn_handler, async () => loadDriveView());
var ensureDriveFolder_createServerFn_handler = createServerRpc({
	id: "068e0a5e998cd7bfcf52c98666f73770d5b4df1d1c857a14b28f630a6544f09f",
	name: "ensureDriveFolder",
	filename: "src/lib/drive.ts"
}, (opts) => ensureDriveFolder.__executeServer(opts));
var ensureDriveFolder = createServerFn({ method: "POST" }).handler(ensureDriveFolder_createServerFn_handler, async () => ensureFolderView());
function cleanUpload(input) {
	if (!input || typeof input !== "object") throw new Error("Invalid file");
	const { name, data, mime } = input;
	if (typeof name !== "string" || name.trim().length < 1 || name.length > 180) throw new Error("Invalid name");
	if (typeof data !== "string" || data.length < 1 || data.length > 6e6) throw new Error("File is too large");
	const type = typeof mime === "string" && mime.length < 120 ? mime : "application/octet-stream";
	return {
		name: name.trim(),
		data,
		mime: type
	};
}
var saveToDrive_createServerFn_handler = createServerRpc({
	id: "c213ae4ce3e698d871882c1d3cd3d0e6055c71f7f562cbdd4e2867d80973cea4",
	name: "saveToDrive",
	filename: "src/lib/drive.ts"
}, (opts) => saveToDrive.__executeServer(opts));
var saveToDrive = createServerFn({ method: "POST" }).validator(cleanUpload).handler(saveToDrive_createServerFn_handler, async ({ data }) => {
	const folderView = await ensureFolderView();
	if (folderView.state !== "ready") return folderView;
	return {
		...folderView,
		message: folderView.folderId ? `Google Drive is connected. ${data.name} stays in Saved files — Drive can open the Nirmata Group folder, but it cannot receive an uploaded file from here.` : folderView.message
	};
});
//#endregion
export { ensureDriveFolder_createServerFn_handler, loadDrive_createServerFn_handler, saveToDrive_createServerFn_handler };
