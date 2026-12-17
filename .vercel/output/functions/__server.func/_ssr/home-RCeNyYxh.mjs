import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as signOut, r as signIn, t as authClient } from "./client-IWHfIGH2.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { n as CONNECTOR_TOKEN_READY_EVENT } from "./types-BU_vzhZ-.mjs";
import { i as redirectToLoginIfRequired, n as isFramed } from "./login-BxQ-E10E.mjs";
import { i as hasGateSessionMarker } from "./server-BIu3uRuf.mjs";
import { t as authMiddleware } from "./middleware-wa65Wzlh.mjs";
import { i as loadShopData, n as createSsrRpc, o as saveShopData, r as getShopSession, s as signOutShop, t as Wordmark } from "./shop-auth-RUsUjWcg.mjs";
import { A as Factory, C as HardHat, D as FileOutput, E as FileText, F as CalendarRange, I as Calculator, L as Building2, M as Droplets, N as Cloud, O as FileInput, P as Check, R as ArrowRight, S as Images, T as FolderOpen, _ as MapPin, b as Landmark, c as Target, d as Ruler, f as Route, g as Map$1, h as PenLine, i as Truck, j as Eye, k as Fence, l as Stamp, m as PenTool, n as Waves, o as Trees, p as Receipt, r as Users, s as TestTubeDiagonal, t as Zap, u as Scale, v as Mail, w as Gavel, x as KeyRound, y as Layers } from "../_libs/lucide-react.mjs";
import { t as Hls } from "../_libs/hls.js.mjs";
import { a as Paragraph, i as Packer, n as Header, o as TextRun, r as ImageRun, t as File } from "../_libs/docx.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { t as require_lib } from "../_libs/mammoth+xmlbuilder.mjs";
import { n as getDocument, t as GlobalWorkerOptions } from "../_libs/pdfjs-dist.mjs";
import { t as require_lib$1 } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/home-RCeNyYxh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_jspdf_node_min = require_jspdf_node_min();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
var import_lib$1 = /* @__PURE__ */ __toESM(require_lib$1());
var pdf_worker_min_default = "/assets/pdf.worker.min-CIqJB0yW.mjs";
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/** Render children only when a user is present (real session, or the disabled-auth dev user). */
function SignedIn({ children }) {
	const { user } = useCurrentUserState();
	return user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }) : null;
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var MAX_CONTENT = 6e6;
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
var listSavedFiles = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("9aabbae4076a016a1e3040af1228645acacc5d98d855c5b954768215f3c2389e"));
var saveFile = createServerFn({ method: "POST" }).validator(cleanSave).middleware([authMiddleware]).handler(createSsrRpc("99347eebb5bd18d3b3269588b621336bf4b16d8559cd6f788045a81e8cec947f"));
var deleteSavedFile = createServerFn({ method: "POST" }).validator((id) => {
	if (typeof id !== "string" || id.length < 8) throw new Error("Invalid file");
	return id;
}).middleware([authMiddleware]).handler(createSsrRpc("26c20d54aced7edb0ad3d6bfbd17ec4da089b1e39b79ded3de020cf4be710085"));
var readSavedFile = createServerFn({ method: "POST" }).validator((id) => {
	if (typeof id !== "string" || id.length < 8) throw new Error("Invalid file");
	return id;
}).middleware([authMiddleware]).handler(createSsrRpc("93b5b938461073365e6c878574e501f812ea5466400e9127dbcb02300524d49b"));
var loadDrive = createServerFn({ method: "POST" }).handler(createSsrRpc("85ede1c892259182a32522525ed9d7993f1bcad58de8df1a1b1b8306a9541614"));
createServerFn({ method: "POST" }).handler(createSsrRpc("068e0a5e998cd7bfcf52c98666f73770d5b4df1d1c857a14b28f630a6544f09f"));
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
var saveToDrive = createServerFn({ method: "POST" }).validator(cleanUpload).handler(createSsrRpc("c213ae4ce3e698d871882c1d3cd3d0e6055c71f7f562cbdd4e2867d80973cea4"));
var getConnectorReadiness = createServerFn({ method: "POST" }).handler(createSsrRpc("ac303419f3bd6f94ee837f95e91005a600278deed4876cb96a25aa0d69185951"));
var READINESS_PROBE_DELAYS_MS = [
	1e3,
	2e3,
	3e3,
	5e3
];
var READINESS_PROBE_MAX_TOTAL_MS = 18e4;
function readinessProbeDelayMs(attempt) {
	return READINESS_PROBE_DELAYS_MS[Math.min(Math.max(attempt, 0), READINESS_PROBE_DELAYS_MS.length - 1)];
}
function readinessProbeExhausted(startedAtMs, nowMs) {
	return nowMs - startedAtMs >= READINESS_PROBE_MAX_TOTAL_MS;
}
var READINESS_PROBE_TIMEOUT_MS = 1e4;
function withTimeout(promise, ms) {
	return new Promise((resolve) => {
		const timer = setTimeout(() => resolve(null), ms);
		const settle = (value) => {
			clearTimeout(timer);
			resolve(value);
		};
		promise.then(settle, () => settle(null));
	});
}
async function isConnectorReady() {
	return (await withTimeout(getConnectorReadiness(), READINESS_PROBE_TIMEOUT_MS))?.ready === true;
}
/**
* While `waiting` is true (a connector call returned `pending`), probes the
* server for the connector token and calls `refetch` once it is present. The
* probe is a header check on the app's own server — it never reaches the gate.
* A `connector-token-ready` bridge event from the Grok preview chrome triggers
* `refetch` immediately. A top-level page (download/export, local dev, the
* sandbox's own `npm run preview`) is not framed by any preview, so no token
* can ever arrive: the hook reports `not_embedded` without probing. Any framed
* page probes, even when the parent origin cannot be resolved (empty referrer,
* no `ancestorOrigins`): the token comes through the preview proxy, and the
* bridge event is only the faster signal.
*/
function useRefetchWhenConnectorReady(waiting, refetch) {
	const refetchRef = (0, import_react.useRef)(refetch);
	const [timedOut, setTimedOut] = (0, import_react.useState)(false);
	const [notEmbedded, setNotEmbedded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		refetchRef.current = refetch;
	}, [refetch]);
	(0, import_react.useEffect)(() => {
		if (!waiting) return;
		if (!isFramed()) {
			setNotEmbedded(true);
			return () => setNotEmbedded(false);
		}
		let cancelled = false;
		let refetching = false;
		let attempt = 0;
		let timer;
		const startedAt = Date.now();
		const runRefetch = async () => {
			if (refetching) return;
			refetching = true;
			try {
				await refetchRef.current();
			} catch {} finally {
				refetching = false;
			}
		};
		const schedule = () => {
			timer = setTimeout(probe, readinessProbeDelayMs(attempt));
			attempt += 1;
		};
		const probe = async () => {
			if (cancelled || readinessProbeExhausted(startedAt, Date.now())) return;
			const ready = await isConnectorReady();
			if (cancelled) return;
			if (ready) await runRefetch();
			if (!cancelled) schedule();
		};
		const onTokenReady = () => {
			runRefetch();
		};
		const deadline = setTimeout(() => {
			if (!cancelled) setTimedOut(true);
		}, READINESS_PROBE_MAX_TOTAL_MS);
		window.addEventListener(CONNECTOR_TOKEN_READY_EVENT, onTokenReady);
		schedule();
		return () => {
			cancelled = true;
			clearTimeout(deadline);
			if (timer !== void 0) clearTimeout(timer);
			window.removeEventListener(CONNECTOR_TOKEN_READY_EVENT, onTokenReady);
			setTimedOut(false);
		};
	}, [waiting]);
	if (!waiting) return "idle";
	if (notEmbedded) return "not_embedded";
	return timedOut ? "timed_out" : "waiting";
}
var PHONE_LINES = [
	{
		title: "Construction related queries",
		prompt: "Hello Nirmata Group, I have a construction related query.",
		phones: [{
			display: "+91 78920 20583",
			tel: "+917892020583"
		}, {
			display: "+91 91643 47403",
			tel: "+919164347403"
		}]
	},
	{
		title: "Legal consultancy services",
		prompt: "Hello Nirmata Group, I wish to consult the legal desk.",
		phones: [{
			display: "+91 91642 14944",
			tel: "+919164214944"
		}, {
			display: "+91 96111 57730",
			tel: "+919611157730"
		}]
	},
	{
		title: "INCHARA Home Products",
		prompt: "Hello Nirmata Group, I would like the price of an INCHARA Home Product.",
		phones: [{
			display: "+91 91875 96374",
			tel: "+919187596374"
		}, {
			display: "+91 97400 81540",
			tel: "+919740081540"
		}]
	}
];
var ADDRESS = "Sy. No. 283/2, Ground Floor, H. No. 1328, Sambra Airport Main Road, Mutaga Post, Belagavi – 590016.";
var EMAIL = "groupnirmata@gmail.com";
var WEB = "www.nirmatagroup.co.in";
var WEB_HREF = "https://www.nirmatagroup.co.in";
var GST = "29AVMPN5153E1ZB";
var ABOUT_PARAS = [
	"We are a collaborative practice of engineers, contractors and legal advisors, bringing every aspect of a project together under one roof. From land surveying, planning and design to execution, contracts, documentation and legal matters, we ensure that every stage is connected and coordinated within a single professional team — rather than being fragmented across different offices.",
	"Headquartered in Belagavi, we are actively undertaking government, institutional and private-sector projects across various cities and regions of Karnataka. Our work spans projects of different scales and complexities, supported by a multidisciplinary team that understands the complete picture.",
	"With the people who plan, design, execute and safeguard the legal and contractual aspects working together, our clients benefit from continuity, accountability and a shared understanding of every project."
];
var ABOUT_CLOSE = "One team. Multiple disciplines. Across Karnataka. One unified approach to getting things done.";
var HISTORY = [
	{
		title: "A Belagavi practice",
		text: "Nirmata Group works from Belagavi, on Sambra Airport Main Road, Mutaga. The practice brings engineers, contractors and legal advisors into one office, so a project is not split across different firms."
	},
	{
		title: "Works across Karnataka",
		text: "The team takes up government, institutional and private projects in Belagavi and in other cities of Karnataka. Clients include PWD, BUDA, the City Corporation, the Tourism Department, smart-city programmes and private developers."
	},
	{
		title: "From the drawing to the court file",
		text: "The work began with surveying, design, estimation and site execution. Legal work sits with the same team: construction contracts, arbitration, documents and personal court matters, so the people who build also keep the record."
	},
	{
		title: "Inchara, with the women's groups",
		text: "Alongside the construction practice, Nirmata Group supports Inchara Organic Home Products. Women's self-help groups in Belagavi and nearby districts prepare spices, millets, oil, personal care, home care and pooja items in small batches."
	}
];
var ABOUT_ROLES = [
	{
		title: "Engineers",
		text: "Surveying, soil tests, planning, detailed project reports, architectural and structural design, estimation, costing and consultation.",
		image: "/photos/display/team-engineer-11.webp",
		alt: "Two Nirmata Group engineers in formals, reviewing a drawing on site"
	},
	{
		title: "Contractors",
		text: "Sub contract, item rate and back-to-back execution, with manpower and machinery for buildings, roads, drainage and allied works.",
		image: "/photos/display/team-contractor-4.webp",
		alt: "Two contractors, one in a green helmet and one in a white helmet, standing and directing labourers on site"
	},
	{
		title: "Legal advisors",
		text: "Construction-related legal services, arbitration, documentation, and personal court matters.",
		image: "/photos/display/team-advocates-4.webp",
		alt: "Two legal advisors standing and facing the camera, with the third seated in front"
	}
];
var VISION = "To be a preferred and trusted infrastructure partner, known for engineering excellence, quality execution and long-term value creation.";
var MISSION = "To deliver sustainable, safe and cost-effective construction and consultancy solutions through innovation, professionalism and client commitment.";
var MODELS = [
	{
		title: "Turnkey Projects (Design to Handover)",
		image: "/photos/works/turnkey.webp"
	},
	{
		title: "Item Rate Contracting (IRC)",
		image: "/photos/works/item-rate-2.webp"
	},
	{
		title: "Sq.Ft. Rate Contracting (Turnkey / Package)",
		image: "/photos/works/sqft.webp"
	},
	{
		title: "Sub Contracting",
		image: "/photos/works/subcontract-2.webp"
	},
	{
		title: "Back to Back Contracting (Principal Agency to Principal Agency)",
		image: "/photos/works/back-to-back.webp"
	},
	{
		title: "Manpower Supply",
		image: "/photos/works/manpower-2.webp"
	},
	{
		title: "Machinery Supply & Deployment",
		image: "/photos/works/machinery.webp"
	}
];
var DEPARTMENTS = [
	{
		title: "Smart City Projects",
		note: "Urban infrastructure programmes"
	},
	{
		title: "BUDA",
		note: "Belagavi Urban Development Authority"
	},
	{
		title: "PWD",
		note: "Public Works Department"
	},
	{
		title: "Tourism Department",
		note: "Tourism works and facilities"
	},
	{
		title: "City Corporation",
		note: "Municipal Corporation"
	},
	{
		title: "Private Sector",
		note: "Developers and institutions"
	}
];
var REASONS = [
	{
		title: "Experienced & Multidisciplinary Team",
		icon: Users
	},
	{
		title: "End-to-End Solutions",
		icon: KeyRound
	},
	{
		title: "Quality, Safety & Compliance",
		icon: Scale
	},
	{
		title: "Timely Execution",
		icon: CalendarRange
	},
	{
		title: "Cost-Effective & Reliable",
		icon: Calculator
	},
	{
		title: "Strong Coordination & Approvals",
		icon: Stamp
	}
];
var GALLERY = [
	{
		src: "/photos/display/building.webp",
		label: "Institutional buildings"
	},
	{
		src: "/photos/display/bitumen.webp",
		label: "Bitumen roads"
	},
	{
		src: "/photos/display/landscape.webp",
		label: "Landscaping"
	},
	{
		src: "/photos/display/lake.webp",
		label: "Lake redevelopment"
	},
	{
		src: "/photos/display/steel.webp",
		label: "Framed fabrication"
	}
];
var NAV = [
	{
		id: "engineering",
		href: "/engineering",
		label: "Engineering Services",
		short: "Engineering"
	},
	{
		id: "construction",
		href: "/construction",
		label: "Construction Services",
		short: "Construction"
	},
	{
		id: "legal",
		href: "/legal",
		label: "Legal Services",
		short: "Legal"
	},
	{
		id: "tools",
		href: "/tools",
		label: "Engineering Tools",
		short: "Tools"
	},
	{
		id: "products",
		href: "/products",
		label: "Products",
		short: "Products"
	}
];
var DESKS = [
	{
		id: "engineering",
		label: "Engineering Services",
		short: "Engineering",
		lead: "The engineering sequence, from the first line estimate through testing.",
		items: [
			{
				title: "Line Estimate",
				summary: "A first cost line, prepared before the detailed work is taken up.",
				icon: Calculator,
				image: "/photos/works/line-estimate-2.webp"
			},
			{
				title: "Surveying",
				summary: "Land and site survey, mapping and setting out.",
				icon: Map$1,
				image: "/photos/works/surveying-2.webp"
			},
			{
				title: "Soil Test",
				summary: "Soil investigation for the foundation and the structural design.",
				icon: TestTubeDiagonal,
				image: "/photos/works/soil-test-2.webp"
			},
			{
				title: "DPR",
				summary: "Detailed Project Report for sanction and execution.",
				icon: FileText,
				image: "/photos/works/dpr.webp"
			},
			{
				title: "Planning",
				summary: "Programme and sequence of the works, from brief to site.",
				icon: CalendarRange,
				image: "/photos/works/planning-2.webp"
			},
			{
				title: "Design",
				summary: "Architectural and structural design for the project.",
				icon: Landmark,
				image: "/photos/works/design-2.webp"
			},
			{
				title: "Drawing and Detailed Estimate",
				summary: "Working drawings with the detailed estimate and bill of quantities.",
				icon: Ruler,
				image: "/photos/works/drawing-estimate.webp"
			},
			{
				title: "Consultation",
				summary: "Engineering advice through planning, design and execution.",
				icon: PenTool,
				image: "/photos/works/consultation-2.webp"
			},
			{
				title: "PMC",
				summary: "Project management consultancy, checking progress against the drawings.",
				icon: HardHat,
				image: "/photos/works/pmc-2.webp"
			},
			{
				title: "Material Testing",
				summary: "Testing of concrete, steel and other materials used in the works.",
				icon: Layers,
				image: "/photos/works/material-testing.webp"
			},
			{
				title: "Lab Testing",
				summary: "Laboratory tests, including compressive strength, with certificates.",
				icon: TestTubeDiagonal,
				image: "/photos/works/lab-testing-2.webp"
			}
		]
	},
	{
		id: "construction",
		label: "Construction Services",
		short: "Construction",
		lead: "The works, in the order they are taken up on site.",
		items: [
			{
				title: "Site Enabling",
				summary: "Clearing, access and temporary arrangements before the permanent works.",
				icon: Truck,
				image: "/photos/works/site-enabling-2.webp"
			},
			{
				title: "Setting Out",
				summary: "Marking the works on the ground from the drawings.",
				icon: Map$1,
				image: "/photos/works/setting-out-2.webp"
			},
			{
				title: "Foundation",
				summary: "Excavation, reinforcement and the foundation.",
				icon: Layers,
				image: "/photos/works/foundation-2.webp"
			},
			{
				title: "Building Construction",
				summary: "Institutional, commercial, industrial and residential buildings.",
				icon: Building2,
				image: "/photos/display/building.webp"
			},
			{
				title: "Framed Fabrication",
				summary: "Steel structures and industrial sheds, fabricated and erected.",
				icon: Factory,
				image: "/photos/display/steel.webp"
			},
			{
				title: "Bitumen Road",
				summary: "Subgrade, base and wearing course for bituminous roads.",
				icon: Route,
				image: "/photos/display/bitumen.webp"
			},
			{
				title: "CC Road",
				summary: "Rigid concrete roads.",
				icon: Fence,
				image: "/photos/display/cc-road.webp"
			},
			{
				title: "SWD Drain",
				summary: "Storm water drains, culverts and allied works.",
				icon: Waves,
				image: "/photos/display/drain.webp"
			},
			{
				title: "UGD",
				summary: "Underground drainage, sewer lines and manholes.",
				icon: Droplets,
				image: "/photos/display/ugd.webp"
			},
			{
				title: "Plumbing Works",
				summary: "Water supply, sanitary lines and pumping.",
				icon: Droplets,
				image: "/photos/display/plumbing.webp"
			},
			{
				title: "Electrical Works",
				summary: "Internal and external electrification, LT and HT, and street lighting.",
				icon: Zap,
				image: "/photos/display/electrical.webp"
			},
			{
				title: "Landscaping",
				summary: "Horticulture, hardscape and finishing of the open areas.",
				icon: Trees,
				image: "/photos/display/landscape.webp"
			}
		]
	},
	{
		id: "legal",
		label: "Legal Services",
		short: "Legal",
		lead: "Construction-related legal work, arbitration, documents, and personal court matters.",
		items: [
			{
				title: "Construction Related Legal Services",
				summary: "Legal services for construction contracts, claims and project works.",
				icon: HardHat,
				image: "/photos/works/chamber.webp"
			},
			{
				title: "Arbitration",
				summary: "Arbitration of disputes arising from contracts and project works.",
				icon: Gavel,
				image: "/photos/works/arbitration-sitting.webp"
			},
			{
				title: "Documentation Maintaining",
				summary: "Maintaining project and legal documents through the matter.",
				icon: FolderOpen,
				image: "/photos/works/women-documents.webp"
			},
			{
				title: "Personal Court Matters",
				summary: "Personal court matters, taken up on instruction and conducted through the court.",
				icon: Scale,
				image: "/photos/works/court-hearing.webp"
			}
		]
	}
];
var PRODUCT_RANGE = {
	title: "INCHARA Products",
	brand: "Nirmata Groups",
	background: [
		"Nirmata Groups presents INCHARA Home Products. The range is prepared with women's self-help groups in Belagavi and the districts around it, in small batches and by local methods.",
		"INCHARA Products is a master catalogue in four groups: food, chemical-free personal care, organic home care and pooja.",
		"The making stays with the women. Nirmata Groups helps with coordination, packing and reaching homes and institutions that want these goods from a known source in this region."
	],
	groups: [
		{
			title: "INCHARA Food Products",
			note: "INCHARA Spices for the daily pot, millets for batter and malt, and groundnut and sesame oil. Ground and packed in small batches.",
			items: [
				{
					name: "Turmeric Powder",
					note: "INCHARA Spices",
					image: "/photos/products/turmeric.webp"
				},
				{
					name: "Red Chilli Powder",
					note: "INCHARA Spices",
					image: "/photos/products/chilli.webp"
				},
				{
					name: "Coriander Powder",
					note: "INCHARA Spices",
					image: "/photos/products/coriander.webp"
				},
				{
					name: "Garam Masala",
					note: "INCHARA Spices",
					image: "/photos/products/garam-masala.webp"
				},
				{
					name: "Sambar Powder",
					note: "INCHARA Spices",
					image: "/photos/products/sambar-powder.webp"
				},
				{
					name: "Rasam Powder",
					note: "INCHARA Spices",
					image: "/photos/products/rasam-powder.webp"
				},
				{
					name: "Biryani Masala",
					note: "INCHARA Spices",
					image: "/photos/products/biryani-masala.webp"
				},
				{
					name: "Cumin Powder",
					note: "INCHARA Spices",
					image: "/photos/products/cumin.webp"
				},
				{
					name: "Coconut Powder",
					note: "INCHARA Spices",
					image: "/photos/products/coconut.webp"
				},
				{
					name: "Millet Mix",
					note: "Millets",
					image: "/photos/products/millet-mix.webp"
				},
				{
					name: "Ragi",
					note: "Millets",
					image: "/photos/products/ragi.webp"
				},
				{
					name: "Ragi Malt",
					note: "Millets",
					image: "/photos/products/ragi-malt.webp"
				},
				{
					name: "Groundnut Oil",
					note: "Oil",
					image: "/photos/products/groundnut-oil.webp"
				},
				{
					name: "Sesame Oil",
					note: "Oil",
					image: "/photos/products/sesame-oil.webp"
				}
			]
		},
		{
			title: "INCHARA Chemical Free Personal Care",
			note: "Bath and hair care made with herbs, without added chemicals. Soap, shampoo, oil and wash for everyday use.",
			items: [
				{
					name: "Herbal Bathing Soap",
					note: "Herbal Bathing Soap",
					image: "/photos/products/soap.webp"
				},
				{
					name: "Ayurvedic Shampoo",
					note: "Ayurvedic Shampoo",
					image: "/photos/products/shampoo.webp"
				},
				{
					name: "Hair Conditioner",
					note: "Hair Conditioner",
					image: "/photos/products/conditioner.webp"
				},
				{
					name: "Moisturising Lotion",
					note: "Moisturising Lotion",
					image: "/photos/products/lotion.webp"
				},
				{
					name: "Herbal Hair Oil",
					note: "Herbal Hair Oil",
					image: "/photos/products/hair-oil.webp"
				},
				{
					name: "Face Wash",
					note: "Face Wash",
					image: "/photos/products/face-wash.webp"
				},
				{
					name: "Handwash",
					note: "Handwash",
					image: "/photos/products/handwash.webp"
				},
				{
					name: "Body Wash",
					note: "Body Wash",
					image: "/photos/products/body-wash.webp"
				},
				{
					name: "Aloe Vera Gel",
					note: "Aloe Vera Gel",
					image: "/photos/products/aloe-gel.webp"
				},
				{
					name: "Perfume / Body Spray",
					note: "Perfume / Body Spray",
					image: "/photos/products/perfume.webp"
				}
			]
		},
		{
			title: "INCHARA Organic Home Care",
			note: "Floor, toilet, glass, dishwash and laundry care for the house, made for regular use.",
			items: [
				{
					name: "White Phenyl",
					note: "White Phenyl",
					image: "/photos/products/phenyle.webp"
				},
				{
					name: "Black Phenyl",
					note: "Black Phenyl",
					image: "/photos/products/black-phenyl.webp"
				},
				{
					name: "Floor Cleaner",
					note: "Floor Cleaner",
					image: "/photos/products/floor-cleaner.webp"
				},
				{
					name: "Toilet Cleaner",
					note: "Toilet Cleaner",
					image: "/photos/products/toilet-cleaner.webp"
				},
				{
					name: "Glass Cleaner",
					note: "Glass Cleaner",
					image: "/photos/products/glass-cleaner.webp"
				},
				{
					name: "Liquid Detergent",
					note: "Liquid Detergent",
					image: "/photos/products/liquid-detergent.webp"
				},
				{
					name: "Washing Powder",
					note: "Washing Powder",
					image: "/photos/products/washing-powder.webp"
				},
				{
					name: "Dishwash Liquid",
					note: "Dishwash Liquid",
					image: "/photos/products/dishwash-liquid.webp"
				},
				{
					name: "Dishwash Bar",
					note: "Dishwash Bar",
					image: "/photos/products/dishwash-bar.webp"
				},
				{
					name: "Room Freshener",
					note: "Room Freshener",
					image: "/photos/products/freshener.webp"
				}
			]
		},
		{
			title: "INCHARA Pooja Products",
			note: "Wicks, agarbatti, dhoop, camphor, kumkum, oil and havan items for the lamp and the altar.",
			items: [
				{
					name: "Cotton Wicks (Pooja Batti)",
					note: "Cotton Wicks (Pooja Batti)",
					image: "/photos/products/wicks.webp"
				},
				{
					name: "Agarbatti (Incense Sticks)",
					note: "Agarbatti (Incense Sticks)",
					image: "/photos/products/agarbatti.webp"
				},
				{
					name: "Dhoop Sticks",
					note: "Dhoop Sticks",
					image: "/photos/products/dhoop.webp"
				},
				{
					name: "Camphor (Kapoor)",
					note: "Camphor (Kapoor)",
					image: "/photos/products/kapoor.webp"
				},
				{
					name: "Haldi Powder",
					note: "Haldi Powder",
					image: "/photos/products/haldi.webp"
				},
				{
					name: "Kumkum",
					note: "Kumkum",
					image: "/photos/products/kumkum.webp"
				},
				{
					name: "Pooja Oil",
					note: "Pooja Oil",
					image: "/photos/products/pooja-oil.webp"
				},
				{
					name: "Ghee Wicks",
					note: "Ghee Wicks",
					image: "/photos/products/ghee-wicks.webp"
				},
				{
					name: "Sambrani Cups",
					note: "Sambrani Cups",
					image: "/photos/products/sambrani.webp"
				},
				{
					name: "Havan Samagri",
					note: "Havan Samagri",
					image: "/photos/products/havan.webp"
				}
			]
		}
	]
};
var GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
var CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function validGstin(value) {
	if (!GSTIN_PATTERN.test(value)) return false;
	let sum = 0;
	for (let index = 0; index < 14; index += 1) {
		const product = CHARS.indexOf(value[index]) * (index % 2 === 0 ? 1 : 2);
		sum += Math.floor(product / 36) + product % 36;
	}
	return CHARS[(36 - sum % 36) % 36] === value[14];
}
var lookupGstin = createServerFn({ method: "POST" }).validator((input) => {
	const gstin = input && typeof input === "object" && typeof input.gstin === "string" ? input.gstin.trim().toUpperCase() : "";
	if (!validGstin(gstin)) throw new Error("That GSTIN is not valid.");
	return { gstin };
}).handler(createSsrRpc("9f5df9d3e47ae79450b8a380c9bc86ba354160e02c89da8e55937d4c3ad0e3d6"));
var SELLER_LINES = [
	"Sy. No. 283/2, Ground Floor, H. No. 1328,",
	"Sambra Airport Main Road, Mutaga Post,",
	"Belagavi – 590016."
];
var SIGNATORY = "Nandan Talwar";
function round2$2(value) {
	return Math.round(value * 100) / 100;
}
function plusDays$1(iso, days) {
	const [year, month, day] = iso.split("-").map(Number);
	if (!year || !month || !day) return "";
	const date = new Date(year, month - 1, day);
	date.setDate(date.getDate() + days);
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function lineAmount$1(line) {
	const qty = Number(line.qty);
	const rate = Number(line.rate);
	if (!line.description.trim() || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(rate) || rate < 0) return null;
	return round2$2(qty * rate);
}
function totals$1(invoice) {
	const included = invoice.gstMode === "included";
	const rows = invoice.lines.map((line) => ({
		line,
		gross: lineAmount$1(line)
	})).filter((row) => row.gross !== null).map((row) => {
		if (included) {
			const taxable = round2$2(row.gross / (1 + invoice.rate / 100));
			const tax = round2$2(row.gross - taxable);
			return {
				line: row.line,
				amount: taxable,
				tax,
				total: row.gross
			};
		}
		const tax = round2$2(row.gross * invoice.rate / 100);
		return {
			line: row.line,
			amount: row.gross,
			tax,
			total: round2$2(row.gross + tax)
		};
	});
	return {
		rows,
		taxable: round2$2(rows.reduce((sum, row) => sum + row.amount, 0)),
		tax: round2$2(rows.reduce((sum, row) => sum + row.tax, 0)),
		total: round2$2(rows.reduce((sum, row) => sum + row.total, 0))
	};
}
var BELOW_TWENTY = [
	"",
	"One",
	"Two",
	"Three",
	"Four",
	"Five",
	"Six",
	"Seven",
	"Eight",
	"Nine",
	"Ten",
	"Eleven",
	"Twelve",
	"Thirteen",
	"Fourteen",
	"Fifteen",
	"Sixteen",
	"Seventeen",
	"Eighteen",
	"Nineteen"
];
var TENS = [
	"",
	"",
	"Twenty",
	"Thirty",
	"Forty",
	"Fifty",
	"Sixty",
	"Seventy",
	"Eighty",
	"Ninety"
];
function words(value) {
	if (value < 20) return BELOW_TWENTY[value];
	if (value < 100) {
		const one = value % 10;
		return one ? `${TENS[Math.floor(value / 10)]} ${BELOW_TWENTY[one]}` : TENS[Math.floor(value / 10)];
	}
	if (value < 1e3) {
		const rest = value % 100;
		return rest ? `${BELOW_TWENTY[Math.floor(value / 100)]} Hundred ${words(rest)}` : `${BELOW_TWENTY[Math.floor(value / 100)]} Hundred`;
	}
	const crore = Math.floor(value / 1e7);
	const lakh = Math.floor(value % 1e7 / 1e5);
	const thousand = Math.floor(value % 1e5 / 1e3);
	const rest = value % 1e3;
	return [
		crore ? `${words(crore)} Crore` : "",
		lakh ? `${words(lakh)} Lakh` : "",
		thousand ? `${words(thousand)} Thousand` : "",
		rest ? words(rest) : ""
	].filter(Boolean).join(" ");
}
var SLATE = [
	100,
	116,
	139
];
var HAIR = [
	203,
	213,
	225
];
var SOFT = [
	241,
	245,
	249
];
var BLUE = [
	29,
	78,
	216
];
var L = 12;
var W = 186;
var R = 198;
var MM = .352778;
function rs(value) {
	return `Rs. ${value.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	})}`;
}
function dmy(iso) {
	const [year, month, day] = iso.split("-");
	if (!year || !month || !day) return iso || "—";
	return `${day}-${month}-${year}`;
}
function inrWords(value) {
	const rupee = Math.floor(value + 1e-6);
	const paise = Math.round((value - rupee) * 100);
	return `INR ${paise ? `${words(rupee)} and ${words(paise)} Paise` : words(rupee)} Rupees Only`;
}
async function imageData(path) {
	try {
		const response = await fetch(path);
		if (!response.ok) return "";
		const bytes = new Uint8Array(await response.arrayBuffer());
		let binary = "";
		for (const byte of bytes) binary += String.fromCharCode(byte);
		return `data:image/${path.endsWith(".png") ? "png" : "jpeg"};base64,${btoa(binary)}`;
	} catch {
		return "";
	}
}
async function buildInvoicePdf(invoice) {
	const pdf = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4"
	});
	const math = totals$1(invoice);
	const intra = invoice.supply === "intra";
	const cgst = Math.round(math.tax / 2 * 100) / 100;
	const sgst = Math.round((math.tax - cgst) * 100) / 100;
	const due = invoice.dueDate || plusDays$1(invoice.date, 15);
	const [header, sign] = await Promise.all([imageData("/brand/header.png"), imageData("/brand/sign.jpg")]);
	const tdsAmount = round2$2(math.taxable * Math.min(Math.max(Number(invoice.tds) || 0, 0), 100) / 100);
	const retentionAmount = round2$2(math.taxable * Math.min(Math.max(Number(invoice.retention) || 0, 0), 100) / 100);
	const net = round2$2(Math.max(0, math.total - tdsAmount - retentionAmount));
	const qr = invoice.upi.includes("@") ? await import_lib$1.toDataURL(`upi://pay?${new URLSearchParams({
		pa: invoice.upi.trim(),
		pn: "Nirmata Group",
		am: net.toFixed(2),
		cu: "INR",
		tn: invoice.number || "Invoice"
	}).toString()}`, {
		margin: 1,
		width: 220,
		errorCorrectionLevel: "M"
	}) : "";
	const stroke = () => {
		pdf.setDrawColor(SLATE[0], SLATE[1], SLATE[2]);
		pdf.setLineWidth(.25);
	};
	const hair = () => {
		pdf.setDrawColor(HAIR[0], HAIR[1], HAIR[2]);
		pdf.setLineWidth(.14);
	};
	const wrap = (text, width, size = 8, bold = false) => {
		pdf.setFont("helvetica", bold ? "bold" : "normal");
		pdf.setFontSize(size);
		return pdf.splitTextToSize(text || "—", width);
	};
	let y = 8;
	if (header) {
		const headerH = W * (130 / 2132);
		pdf.addImage(header, "PNG", L, y, W, headerH);
		y += 13.341463414634147;
	}
	const titleH = 28.35 * MM;
	const mid = 122.00006095799999;
	stroke();
	pdf.rect(L, y, W, titleH);
	pdf.line(mid, y, mid, y + titleH);
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(14);
	pdf.setTextColor(BLUE[0], BLUE[1], BLUE[2]);
	pdf.text("TAX INVOICE", 67.000030479, y + 6.6, { align: "center" });
	pdf.setTextColor(0, 0, 0);
	pdf.setFont("helvetica", "normal");
	pdf.setFontSize(8);
	pdf.text("ORIGINAL FOR RECIPIENT", 160.000030479, y + 6.2, { align: "center" });
	y += titleH;
	const metaH = 14;
	pdf.setFillColor(SOFT[0], SOFT[1], SOFT[2]);
	pdf.rect(L, y, W, metaH, "F");
	stroke();
	pdf.rect(L, y, W, metaH);
	const metaCols = [
		L,
		58,
		104,
		150,
		R
	];
	[
		["Invoice #", invoice.number || "—"],
		["Invoice Date", dmy(invoice.date)],
		["Place of Supply", invoice.place || "—"],
		["Due Date", due ? dmy(due) : "—"]
	].forEach((cell, index) => {
		if (index > 0) pdf.line(metaCols[index], y, metaCols[index], y + metaH);
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(7);
		pdf.text(cell[0], metaCols[index] + 2, y + 5);
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(8);
		pdf.text(cell[1], metaCols[index] + 2, y + 10);
	});
	y += metaH;
	const addressLines = wrap(invoice.address || "—", 96, 8);
	const placeLine = invoice.place || "";
	const custCount = 4 + addressLines.length + (placeLine ? 1 : 0);
	const custH = Math.max(32, 8 + custCount * 3.9);
	stroke();
	pdf.rect(L, y, W, custH);
	pdf.line(mid, y, mid, y + custH);
	let cy = y + 5.5;
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(8);
	pdf.text("Customer Details", 14, cy);
	cy += 4.2;
	wrap(invoice.client || "—", 100, 8, true).forEach((line) => {
		pdf.setFont("helvetica", "bold");
		pdf.text(line, 14, cy);
		cy += 3.9;
	});
	pdf.setFont("helvetica", "bold");
	pdf.text("GSTIN:", 14, cy);
	pdf.setFont("helvetica", "normal");
	pdf.text(` ${invoice.gstin || "—"}`, 14 + pdf.getTextWidth("GSTIN:"), cy);
	cy += 3.9;
	pdf.setFont("helvetica", "bold");
	pdf.text("Billing Address:", 14, cy);
	cy += 3.9;
	pdf.setFont("helvetica", "normal");
	addressLines.forEach((line) => {
		pdf.text(line, 14, cy);
		cy += 3.9;
	});
	if (placeLine) pdf.text(placeLine, 14, cy);
	let dy = y + 5.5;
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(8);
	pdf.text("Dispatch From", 124.00006095799999, dy);
	dy += 4.2;
	pdf.setFont("helvetica", "normal");
	["Nirmata Group", ...SELLER_LINES].forEach((line) => {
		pdf.text(line, 124.00006095799999, dy);
		dy += 3.9;
	});
	y += custH;
	const edges = [
		0,
		7,
		47,
		63,
		86,
		99,
		122,
		133,
		156,
		186
	].map((value) => L + value);
	const heads = [
		"#",
		"Item",
		"HSN/SAC",
		"Rate / Item",
		"Qty",
		"Taxable Value",
		"Tax (%)",
		"Tax Amount",
		"Amount"
	];
	const headH = 8.5;
	pdf.setFillColor(SOFT[0], SOFT[1], SOFT[2]);
	pdf.rect(L, y, W, headH, "F");
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(7);
	pdf.setTextColor(0, 0, 0);
	heads.forEach((label, index) => pdf.text(label, edges[index] + 1.2, y + 5.2));
	y += headH;
	math.rows.forEach((row, index) => {
		const nameWidth = edges[2] - edges[1] - 2.4;
		const name = wrap(row.line.description, nameWidth, 8, true);
		const extra = invoice.gstMode === "included" ? 3.2 : 0;
		const rowH = Math.max(10, 4 + name.length * 3.6 + extra);
		if (y + rowH > 270) {
			pdf.addPage();
			y = 12;
		}
		stroke();
		pdf.rect(L, y, W, rowH);
		edges.slice(1, -1).forEach((edge) => pdf.line(edge, y, edge, y + rowH));
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(8);
		pdf.text(String(index + 1), edges[0] + 1.4, y + 5);
		pdf.setFont("helvetica", "bold");
		name.forEach((line, lineIndex) => pdf.text(line, edges[1] + 1.2, y + 4.6 + lineIndex * 3.6));
		if (invoice.gstMode === "included") {
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(6.5);
			pdf.setTextColor(SLATE[0], SLATE[1], SLATE[2]);
			pdf.text("(incl. GST)", edges[1] + 1.2, y + 4.6 + name.length * 3.6);
			pdf.setTextColor(0, 0, 0);
		}
		const cells = [
			row.line.hsn || "—",
			rs(Number(row.line.rate) || 0),
			`${row.line.qty} ${row.line.unit}`.trim(),
			rs(row.amount),
			`${invoice.rate}%`,
			rs(row.tax),
			rs(row.total)
		];
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(7.5);
		cells.forEach((value, cell) => {
			const left = edges[cell + 2] + 1;
			const width = edges[cell + 3] - edges[cell + 2] - 2;
			pdf.text(value, cell === 0 || cell === 2 || cell === 4 ? left : left + width, y + rowH / 2 + 1, { align: cell === 0 || cell === 2 || cell === 4 ? "left" : "right" });
		});
		y += rowH;
	});
	stroke();
	pdf.line(L, y, R, y);
	const summary = intra ? [
		["Taxable Amount", rs(math.taxable)],
		[`CGST (${invoice.rate / 2}%)`, rs(cgst)],
		[`SGST (${invoice.rate / 2}%)`, rs(sgst)],
		["TOTAL", rs(math.total)],
		...tdsAmount > 0 ? [[`Less TDS (${invoice.tds}%)`, rs(tdsAmount)]] : [],
		...retentionAmount > 0 ? [[`Less Retention (${invoice.retention}%)`, rs(retentionAmount)]] : [],
		...net !== math.total ? [["Net payable", rs(net)]] : []
	] : [
		["Taxable Amount", rs(math.taxable)],
		[`IGST (${invoice.rate}%)`, rs(math.tax)],
		["TOTAL", rs(math.total)],
		...tdsAmount > 0 ? [[`Less TDS (${invoice.tds}%)`, rs(tdsAmount)]] : [],
		...retentionAmount > 0 ? [[`Less Retention (${invoice.retention}%)`, rs(retentionAmount)]] : [],
		...net !== math.total ? [["Net payable", rs(net)]] : []
	];
	const sumH = 7 * summary.length + 6;
	const split = 128;
	stroke();
	pdf.rect(L, y, W, sumH);
	pdf.line(split, y, split, y + sumH);
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(8);
	pdf.text(net === math.total ? "Amount in words:" : "Net payable in words:", 14, y + 6);
	pdf.setFont("helvetica", "normal");
	wrap(inrWords(net), 108, 8).forEach((line, index) => pdf.text(line, 14, y + 11 + index * 3.8));
	summary.forEach((row, index) => {
		const line = y + 6 + index * 7;
		const last = index === summary.length - 1;
		if (last) {
			pdf.setFillColor(SOFT[0], SOFT[1], SOFT[2]);
			pdf.rect(128.2, line - 4.2, 69.6, 7.4, "F");
		}
		hair();
		if (index > 0) pdf.line(split, line - 4.6, R, line - 4.6);
		pdf.setFont("helvetica", last ? "bold" : "normal");
		pdf.setFontSize(8);
		pdf.text(row[0], split + (last ? 22 : 12), line);
		pdf.text(row[1], 196, line, { align: "right" });
	});
	y += sumH;
	const taxHeads = [
		"HSN/SAC",
		"Taxable Value",
		"CGST Rate",
		"CGST Amt",
		"SGST Rate",
		"SGST Amt",
		"IGST Rate",
		"IGST Amt",
		"Total Tax"
	];
	const taxEdges = [
		0,
		22,
		50,
		68,
		90,
		108,
		130,
		148,
		170,
		186
	].map((value) => L + value);
	const grouped = /* @__PURE__ */ new Map();
	math.rows.forEach((row) => {
		const key = row.line.hsn || "—";
		const current = grouped.get(key) ?? {
			hsn: key,
			taxable: 0,
			tax: 0
		};
		current.taxable += row.amount;
		current.tax += row.tax;
		grouped.set(key, current);
	});
	const taxRows = grouped.size ? [...grouped.values()] : [{
		hsn: "—",
		taxable: 0,
		tax: 0
	}];
	const taxHeadH = 7;
	const taxRowH = 7;
	const taxH = taxHeadH + taxRows.length * taxRowH;
	pdf.setFillColor(SOFT[0], SOFT[1], SOFT[2]);
	pdf.rect(L, y, W, taxHeadH, "F");
	stroke();
	pdf.rect(L, y, W, taxH);
	hair();
	pdf.line(L, y + taxHeadH, R, y + taxHeadH);
	taxEdges.slice(1, -1).forEach((edge) => pdf.line(edge, y, edge, y + taxH));
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(6.5);
	taxHeads.forEach((label, index) => pdf.text(label, taxEdges[index] + 1, y + 4.6));
	taxRows.forEach((row, index) => {
		const half = Math.round(row.tax / 2 * 100) / 100;
		const values = intra ? [
			row.hsn,
			rs(row.taxable),
			`${invoice.rate / 2}%`,
			rs(half),
			`${invoice.rate / 2}%`,
			rs(Math.round((row.tax - half) * 100) / 100),
			"—",
			rs(0),
			rs(row.tax)
		] : [
			row.hsn,
			rs(row.taxable),
			"—",
			rs(0),
			"—",
			rs(0),
			`${invoice.rate}%`,
			rs(row.tax),
			rs(row.tax)
		];
		const line = y + taxHeadH + index * taxRowH + 4.6;
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(6.5);
		values.forEach((value, cell) => pdf.text(value, taxEdges[cell] + 1, line));
	});
	y += taxH;
	const bankH = 36;
	stroke();
	pdf.rect(L, y, W, bankH);
	const bankA = 100;
	const bankB = 144;
	pdf.line(bankA, y, bankA, y + bankH);
	pdf.line(bankB, y, bankB, y + bankH);
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(8);
	pdf.text("Bank Details", 14, y + 6);
	[
		["Bank: ", invoice.bankName || "—"],
		["Account #: ", invoice.account || "—"],
		["IFSC: ", invoice.ifsc || "—"],
		["Branch: ", invoice.branch || "—"]
	].forEach((row, index) => {
		const line = y + 12 + index * 4.4;
		pdf.setFont("helvetica", "normal");
		pdf.text(row[0], 14, line);
		const labelWidth = pdf.getTextWidth(row[0]);
		pdf.setFont("helvetica", "bold");
		pdf.text(row[1], 14 + labelWidth, line);
	});
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(8);
	pdf.text("Pay using UPI", 122, y + 6, { align: "center" });
	if (qr) pdf.addImage(qr, "PNG", 108, y + 8, 22, 22);
	pdf.text("For Nirmata Group", 147, y + 6);
	if (sign) pdf.addImage(sign, "JPEG", 152, y + 8, 28, 18);
	pdf.setFont("helvetica", "normal");
	pdf.text(SIGNATORY, 147, y + 32);
	y += bankH;
	const termLines = (invoice.notes || "").split("\n").map((part) => part.trim()).filter(Boolean).flatMap((part) => wrap(part, 70, 7.5));
	const noteH = Math.max(28, 10 + termLines.length * 3.5);
	if (y + noteH > 280) {
		pdf.addPage();
		y = 12;
	}
	stroke();
	pdf.rect(L, y, W, noteH);
	pdf.line(mid, y, mid, y + noteH);
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(7.5);
	pdf.text("Notes", 14, y + 5);
	pdf.setFont("helvetica", "normal");
	pdf.text("Thank you for your business!", 14, y + 10);
	pdf.setFont("helvetica", "bold");
	pdf.text("Terms and Conditions", 124.00006095799999, y + 5);
	pdf.setFont("helvetica", "normal");
	termLines.forEach((line, index) => pdf.text(line, 124.00006095799999, y + 10 + index * 3.5));
	y += noteH;
	const signH = 12;
	stroke();
	pdf.rect(L, y, W, signH);
	pdf.setFont("helvetica", "normal");
	pdf.setFontSize(8);
	pdf.text("Receiver's Signature", 14, y + 9);
	return pdf.output("blob");
}
var STORE$1 = "nirmata-gst-invoices";
var BANK_STORE = "nirmata-gst-bank";
var PARTY_STORE = "nirmata-gst-parties";
var RATES$1 = [
	0,
	5,
	18,
	40
];
var GST_STATES = {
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
	"38": "Ladakh"
};
function loadBank() {
	try {
		const raw = localStorage.getItem(BANK_STORE);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function saveBank(bank) {
	localStorage.setItem(BANK_STORE, JSON.stringify(bank));
}
function supplyFromGstin(value) {
	const code = value.trim().toUpperCase().slice(0, 2);
	const place = GST_STATES[code];
	if (!place) return null;
	return {
		place,
		supply: code === "29" ? "intra" : "inter"
	};
}
function loadParties() {
	try {
		const raw = localStorage.getItem(PARTY_STORE);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function rememberParty(party) {
	if (!party.gstin) return;
	const next = [party, ...loadParties().filter((item) => item.gstin !== party.gstin)].slice(0, 80);
	localStorage.setItem(PARTY_STORE, JSON.stringify(next));
}
var fieldClass$2 = "w-full rounded-md border border-line bg-card px-3 py-2.5 text-base text-ink outline-none focus:border-navy";
var PREVIOUS_TERMS = "Subject to Belagavi jurisdiction. Payment is due as agreed. Responsibility for the billed work ends on completion and handover.";
var PREVIOUS_TERMS_LONG = [
	"1. Payment is due within 7 days of the invoice date. After that, interest at the prevailing rate shall apply until the amount is received.",
	"2. This invoice is valid for one month from the invoice date.",
	"3. Subject to the jurisdiction of the courts at Belagavi.",
	"4. Any discrepancy must be notified in writing within 7 days of receipt, failing which the invoice shall be treated as accepted.",
	"5. The bill covers only the work described. Extra items, variations and delays are charged separately.",
	"6. Responsibility for the billed work ends on completion and handover.",
	"7. GST is charged as shown. If TDS is deducted, the certificate shall be sent to us.",
	"8. Cheque return or failed transfer charges are payable by the client."
].join("\n");
var DEFAULT_TERMS = [
	"1. Payment is due within 15 days of the invoice date.",
	"2. Late payments may incur a fee of 1.5% per month.",
	"3. All disputes must be reported within 3 days of the invoice date.",
	"4. Please reference the invoice number in all communications.",
	"5. Goods and services will remain the property of the seller until payment is received in full."
].join("\n");
function termsText(notes) {
	const text = notes.trim();
	if (!text || text === PREVIOUS_TERMS || text === PREVIOUS_TERMS_LONG) return DEFAULT_TERMS;
	return text;
}
var emptyLine = () => ({
	description: "",
	hsn: "",
	qty: "1",
	unit: "Nos",
	rate: ""
});
function today() {
	const now = /* @__PURE__ */ new Date();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
}
function plusDays(iso, days) {
	const [year, month, day] = iso.split("-").map(Number);
	if (!year || !month || !day) return today();
	const date = new Date(year, month - 1, day);
	date.setDate(date.getDate() + days);
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function fyLabel(date) {
	const [yearText, monthText] = date.split("-");
	const year = Number(yearText);
	const start = Number(monthText) >= 4 ? year : year - 1;
	return `${start}-${String(start + 1).slice(2)}`;
}
function nextNumber(records, date) {
	const prefix = `NG/${fyLabel(date)}/`;
	const seq = records.reduce((max, record) => {
		if (!record.number.startsWith(prefix)) return max;
		const value = Number(record.number.slice(prefix.length));
		return Number.isFinite(value) ? Math.max(max, value) : max;
	}, 0);
	return `${prefix}${String(seq + 1).padStart(3, "0")}`;
}
function rupees$1(value) {
	return value.toLocaleString("en-IN", {
		style: "currency",
		currency: "INR",
		minimumFractionDigits: 2
	});
}
function round2$1(value) {
	return Math.round(value * 100) / 100;
}
function lineAmount(line) {
	const qty = Number(line.qty);
	const rate = Number(line.rate);
	if (!line.description.trim()) return null;
	if (!Number.isFinite(qty) || qty <= 0 || !Number.isFinite(rate) || rate < 0) return null;
	return round2$1(qty * rate);
}
function totals(invoice) {
	const included = invoice.gstMode === "included";
	const rows = invoice.lines.map((line) => ({
		line,
		gross: lineAmount(line)
	})).filter((row) => row.gross !== null).map((row) => {
		if (included) {
			const taxable = round2$1(row.gross / (1 + invoice.rate / 100));
			const tax = round2$1(row.gross - taxable);
			return {
				line: row.line,
				amount: taxable,
				tax,
				total: row.gross
			};
		}
		const tax = round2$1(row.gross * invoice.rate / 100);
		return {
			line: row.line,
			amount: row.gross,
			tax,
			total: round2$1(row.gross + tax)
		};
	});
	const taxable = round2$1(rows.reduce((sum, row) => sum + row.amount, 0));
	const tax = round2$1(rows.reduce((sum, row) => sum + row.tax, 0));
	const total = round2$1(rows.reduce((sum, row) => sum + row.total, 0));
	return {
		rows,
		taxable,
		tax,
		half: round2$1(tax / 2),
		total
	};
}
function percentAmount(base, percent) {
	const pct = Number(percent) || 0;
	if (pct <= 0) return 0;
	return round2$1(base * Math.min(pct, 100) / 100);
}
function payable(invoice) {
	const math = totals(invoice);
	const tdsAmount = percentAmount(math.taxable, invoice.tds);
	const retentionAmount = percentAmount(math.taxable, invoice.retention);
	const net = round2$1(Math.max(0, math.total - tdsAmount - retentionAmount));
	return {
		...math,
		tdsAmount,
		retentionAmount,
		net
	};
}
function download$2(blob, name) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	URL.revokeObjectURL(url);
}
function blobToBase64$1(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? "").split(",")[1] ?? "");
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read the invoice."));
		reader.readAsDataURL(blob);
	});
}
var STYLE_STORE = "nirmata-gst-layout";
function loadRecords() {
	try {
		const raw = localStorage.getItem(STORE$1);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function GstInvoices({ onReady }) {
	const [records, setRecords] = (0, import_react.useState)([]);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [number, setNumber] = (0, import_react.useState)("");
	const [date, setDate] = (0, import_react.useState)(today);
	const [dueDate, setDueDate] = (0, import_react.useState)(plusDays(today(), 15));
	const [client, setClient] = (0, import_react.useState)("");
	const [gstin, setGstin] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [place, setPlace] = (0, import_react.useState)("Karnataka");
	const [supply, setSupply] = (0, import_react.useState)("intra");
	const [gstMode, setGstMode] = (0, import_react.useState)("excluded");
	const [rate, setRate] = (0, import_react.useState)(18);
	const [tds, setTds] = (0, import_react.useState)("");
	const [retention, setRetention] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)(DEFAULT_TERMS);
	const [status, setStatus] = (0, import_react.useState)("unpaid");
	const [challan, setChallan] = (0, import_react.useState)("");
	const [challanDate, setChallanDate] = (0, import_react.useState)("");
	const [eway, setEway] = (0, import_react.useState)("");
	const [transport, setTransport] = (0, import_react.useState)("");
	const [transportId, setTransportId] = (0, import_react.useState)("");
	const [bankName, setBankName] = (0, import_react.useState)("");
	const [branch, setBranch] = (0, import_react.useState)("");
	const [account, setAccount] = (0, import_react.useState)("");
	const [ifsc, setIfsc] = (0, import_react.useState)("");
	const [upi, setUpi] = (0, import_react.useState)("");
	const [lines, setLines] = (0, import_react.useState)([emptyLine()]);
	const [query, setQuery] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [gstHint, setGstHint] = (0, import_react.useState)("");
	const [layout, setLayout] = (0, import_react.useState)("navy");
	const [loaded, setLoaded] = (0, import_react.useState)(false);
	const lookupToken = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		const stored = loadRecords();
		const bank = loadBank();
		setRecords(stored);
		setNumber(nextNumber(stored, today()));
		if (bank) {
			setBankName(bank.bankName);
			setBranch(bank.branch);
			setAccount(bank.account);
			setIfsc(bank.ifsc);
			setUpi(bank.upi);
		}
		const savedLayout = localStorage.getItem(STYLE_STORE);
		if (savedLayout === "navy" || savedLayout === "ink" || savedLayout === "ledger") setLayout(savedLayout);
		setLoaded(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!loaded) return;
		localStorage.setItem(STORE$1, JSON.stringify(records));
	}, [loaded, records]);
	const preview = (0, import_react.useMemo)(() => payable({
		lines,
		rate,
		supply,
		gstMode,
		tds: Number(tds) || 0,
		retention: Number(retention) || 0
	}), [
		lines,
		rate,
		supply,
		gstMode,
		tds,
		retention
	]);
	function updateLine(index, patch) {
		setLines((current) => current.map((line, i) => i === index ? {
			...line,
			...patch
		} : line));
	}
	function loadInvoice(invoice) {
		setEditing(invoice.id);
		setNumber(invoice.number);
		setDate(invoice.date);
		setDueDate(invoice.dueDate || plusDays(invoice.date, 15));
		setClient(invoice.client);
		setGstin(invoice.gstin);
		setAddress(invoice.address);
		setPhone(invoice.phone ?? "");
		setEmail(invoice.email ?? "");
		setPlace(invoice.place);
		setSupply(invoice.supply);
		setGstMode(invoice.gstMode === "included" ? "included" : "excluded");
		setRate(invoice.rate);
		setTds(invoice.tds ? String(invoice.tds) : "");
		setRetention(invoice.retention ? String(invoice.retention) : "");
		setNotes(termsText(invoice.notes));
		setStatus(invoice.status);
		setChallan(invoice.challan ?? "");
		setChallanDate(invoice.challanDate ?? "");
		setEway(invoice.eway ?? "");
		setTransport(invoice.transport ?? "");
		setTransportId(invoice.transportId ?? "");
		setBankName(invoice.bankName ?? "");
		setBranch(invoice.branch ?? "");
		setAccount(invoice.account ?? "");
		setIfsc(invoice.ifsc ?? "");
		setUpi(invoice.upi ?? "");
		setLines(invoice.lines.length ? invoice.lines : [emptyLine()]);
		setNotice("");
	}
	function clearForm() {
		setEditing(null);
		setDate(today());
		setDueDate(plusDays(today(), 15));
		setClient("");
		setGstin("");
		setAddress("");
		setPhone("");
		setEmail("");
		setPlace("Karnataka");
		setSupply("intra");
		setGstMode("excluded");
		setRate(18);
		setTds("");
		setRetention("");
		setNotes(DEFAULT_TERMS);
		setStatus("unpaid");
		setChallan("");
		setChallanDate("");
		setEway("");
		setTransport("");
		setTransportId("");
		setBankName("");
		setBranch("");
		setAccount("");
		setIfsc("");
		setUpi("");
		setLines([emptyLine()]);
		setNumber(nextNumber(records, today()));
		const bank = loadBank();
		if (bank) {
			setBankName(bank.bankName);
			setBranch(bank.branch);
			setAccount(bank.account);
			setIfsc(bank.ifsc);
			setUpi(bank.upi);
		}
		setNotice("");
	}
	function fillParty(invoice) {
		setEditing(null);
		setClient(invoice.client);
		setGstin(invoice.gstin ?? "");
		setAddress(invoice.address ?? "");
		setPhone(invoice.phone ?? "");
		setEmail(invoice.email ?? "");
		setPlace(invoice.place || "Karnataka");
		setSupply(invoice.supply);
		setNumber(nextNumber(records, date || today()));
		setNotice(`${invoice.client} is filled in. Add the items and issue the invoice.`);
	}
	function applyGstin(raw) {
		const next = raw.toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 15);
		setGstin(next);
		const detected = supplyFromGstin(next);
		if (detected) {
			setPlace(detected.place);
			setSupply(detected.supply);
		}
		if (next.length !== 15) {
			setGstHint("");
			return;
		}
		const stateName = detected?.place ?? "";
		const saved = loadParties().find((party) => party.gstin === next) ?? records.filter((record) => (record.gstin ?? "").toUpperCase() === next).map((record) => ({
			gstin: next,
			client: record.client,
			address: record.address ?? "",
			phone: record.phone ?? "",
			email: record.email ?? ""
		}))[0];
		if (saved?.client) setClient(saved.client);
		if (saved?.address) setAddress(saved.address);
		if (saved?.phone) setPhone(saved.phone);
		if (saved?.email) setEmail(saved.email);
		lookupToken.current = next;
		setGstHint("Looking up this GSTIN…");
		lookupGstin({ data: { gstin: next } }).then((profile) => {
			if (lookupToken.current !== next) return;
			if (profile.name) setClient(profile.name);
			if (profile.city) setPlace(profile.city);
			const lookedUpAddress = profile.address || (profile.city ? `${profile.city}, ${profile.state || stateName}` : "");
			if (lookedUpAddress && !saved?.address) setAddress(lookedUpAddress);
			if (profile.phone && !saved?.phone) setPhone(profile.phone);
			if (profile.email && !saved?.email) setEmail(profile.email);
			if (profile.name) {
				const contact = Boolean(saved?.phone || saved?.email || profile.phone || profile.email);
				setGstHint(contact ? `${profile.name} filled from this GSTIN.` : `${profile.name} filled. The GST portal does not publish phone or email, so those stay from your last bill for this number.`);
			} else if (saved?.client) setGstHint(`${saved.client} filled from an earlier bill with this GSTIN.`);
			else setGstHint("No public GST record for that number. Check the digits.");
		}).catch(() => {
			if (lookupToken.current !== next) return;
			setGstHint(saved?.client ? `${saved.client} filled from an earlier bill. The GST register could not be reached.` : "Could not reach the GST register. The state is set from the number.");
		});
	}
	function repeatLast() {
		const last = records[0];
		if (!last) return;
		loadInvoice(last);
		setEditing(null);
		setNumber(nextNumber(records, today()));
		setDate(today());
		setDueDate(plusDays(today(), 15));
		setStatus("unpaid");
		setChallan("");
		setChallanDate("");
		setEway("");
		setNotice("Last invoice copied with a new number and today’s date.");
	}
	async function issue() {
		if (!client.trim()) {
			setNotice("Enter the client name.");
			return;
		}
		if (preview.rows.length === 0) {
			setNotice("Add at least one item with a description, quantity and rate.");
			return;
		}
		const invoice = {
			id: editing ?? crypto.randomUUID(),
			number: number.trim() || nextNumber(records, date),
			date,
			dueDate,
			client: client.trim(),
			gstin: gstin.trim().toUpperCase(),
			address: address.trim(),
			phone: phone.trim(),
			email: email.trim(),
			place: place.trim(),
			supply,
			gstMode,
			rate,
			tds: Number(tds) || 0,
			retention: Number(retention) || 0,
			notes: notes.trim(),
			status,
			challan: challan.trim(),
			challanDate,
			eway: eway.trim(),
			transport: transport.trim(),
			transportId: transportId.trim(),
			bankName: bankName.trim(),
			branch: branch.trim(),
			account: account.trim(),
			ifsc: ifsc.trim().toUpperCase(),
			upi: upi.trim(),
			lines: preview.rows.map((row) => row.line)
		};
		if (invoice.bankName || invoice.account || invoice.ifsc || invoice.upi) saveBank({
			bankName: invoice.bankName,
			branch: invoice.branch,
			account: invoice.account,
			ifsc: invoice.ifsc,
			upi: invoice.upi
		});
		if (invoice.gstin) rememberParty({
			gstin: invoice.gstin,
			client: invoice.client,
			address: invoice.address,
			phone: invoice.phone,
			email: invoice.email
		});
		const next = [invoice, ...records.filter((record) => record.id !== invoice.id)];
		setRecords(next);
		setEditing(invoice.id);
		setNumber(invoice.number);
		const blob = await buildInvoicePdf({
			...invoice,
			notes: termsText(invoice.notes)
		});
		const fileName = `${invoice.number.replaceAll("/", "-")}.pdf`;
		download$2(blob, fileName);
		onReady({
			name: fileName,
			kind: "GST invoice",
			data: await blobToBase64$1(blob)
		});
		setNotice(`${invoice.number} saved in the register and downloaded.`);
	}
	const shown = records.filter((record) => {
		return `${record.number} ${record.client} ${record.gstin}`.toLowerCase().includes(query.trim().toLowerCase());
	});
	const outstanding = records.filter((record) => record.status === "unpaid").reduce((sum, record) => sum + payable(record).net, 0);
	const clients = records.filter((record, index) => {
		const name = record.client.trim().toLowerCase();
		return name && records.findIndex((item) => item.client.trim().toLowerCase() === name) === index;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-lg border border-line bg-paper p-5 lg:col-span-2",
		"aria-labelledby": "gst-invoice-heading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				id: "gst-invoice-heading",
				className: "font-display text-2xl font-semibold text-navy",
				children: "GST invoice"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "Pick a saved client or repeat the last invoice. A GSTIN sets the state and whether the tax is CGST + SGST or IGST. The number, date and total are filled in for you."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-end gap-3",
				children: [clients.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block min-w-56 flex-1 text-sm font-semibold text-navy",
					children: ["Saved client", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${fieldClass$2} mt-1.5`,
						value: "",
						onChange: (event) => {
							const chosen = records.find((record) => record.id === event.target.value);
							if (chosen) fillParty(chosen);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Choose a client"
						}), clients.map((record) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: record.id,
							children: record.client
						}, record.id))]
					})]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: records.length === 0,
					onClick: repeatLast,
					className: "rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy disabled:opacity-40",
					children: "Repeat last invoice"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Invoice no.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: number,
							onChange: (event) => setNumber(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Date", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							type: "date",
							value: date,
							onChange: (event) => {
								setDate(event.target.value);
								setDueDate(plusDays(event.target.value, 15));
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Due date", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							type: "date",
							value: dueDate,
							onChange: (event) => setDueDate(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Client", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: client,
							onChange: (event) => setClient(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-semibold text-navy",
							children: ["Client GSTIN", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1.5 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass$2,
									value: gstin,
									placeholder: "15-character GSTIN",
									onChange: (event) => applyGstin(event.target.value),
									onBlur: () => {
										if (gstin.trim().length === 15) applyGstin(gstin);
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "shrink-0 rounded-md bg-navy px-3 text-sm font-semibold text-on-navy",
									onClick: () => applyGstin(gstin),
									children: "Fill"
								})]
							})]
						}), gstHint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs text-navy",
							children: gstHint
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy sm:col-span-2",
						children: ["Client address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: address,
							onChange: (event) => setAddress(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Place of supply", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: place,
							onChange: (event) => setPlace(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Supply", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${fieldClass$2} mt-1.5`,
							value: supply,
							onChange: (event) => setSupply(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "intra",
								children: "Karnataka — CGST + SGST"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "inter",
								children: "Other state — IGST"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Client phone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: phone,
							onChange: (event) => setPhone(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Client email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: email,
							onChange: (event) => setEmail(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Challan no.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: challan,
							onChange: (event) => setChallan(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Challan date", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							type: "date",
							value: challanDate,
							onChange: (event) => setChallanDate(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["E-way bill no.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: eway,
							onChange: (event) => setEway(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Transport", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: transport,
							onChange: (event) => setTransport(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Transport ID", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: transportId,
							onChange: (event) => setTransportId(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Bank name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: bankName,
							onChange: (event) => setBankName(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Branch", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: branch,
							onChange: (event) => setBranch(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Account number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: account,
							onChange: (event) => setAccount(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["IFSC", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: ifsc,
							onChange: (event) => setIfsc(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["UPI ID", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass$2} mt-1.5`,
							value: upi,
							onChange: (event) => setUpi(event.target.value),
							placeholder: "name@bank"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy sm:col-span-2",
						children: ["Terms and conditions", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$2} mt-1.5 min-h-40`,
							value: notes,
							onChange: (event) => setNotes(event.target.value)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-navy",
						children: "GST rate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1.5 flex flex-wrap gap-2",
						children: RATES$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": rate === item,
							onClick: () => setRate(item),
							className: `rounded-full px-3 py-2 text-sm font-semibold ${rate === item ? "bg-navy text-on-navy" : "bg-card text-navy ring-1 ring-line"}`,
							children: [item, "%"]
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": gstMode === "excluded",
							onClick: () => setGstMode("excluded"),
							className: `rounded-full px-3 py-2 text-sm font-semibold ${gstMode === "excluded" ? "bg-navy text-on-navy" : "bg-card text-navy ring-1 ring-line"}`,
							children: "GST excluded"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": gstMode === "included",
							onClick: () => setGstMode("included"),
							className: `rounded-full px-3 py-2 text-sm font-semibold ${gstMode === "included" ? "bg-navy text-on-navy" : "bg-card text-navy ring-1 ring-line"}`,
							children: "GST included"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: gstMode === "included" ? "The rate already includes GST." : "GST is added on top of the rate."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-semibold text-navy",
							children: ["TDS %", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass$2} mt-1.5`,
								inputMode: "decimal",
								value: tds,
								placeholder: "0",
								onChange: (event) => setTds(event.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-semibold text-navy",
							children: ["Retention %", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass$2} mt-1.5`,
								inputMode: "decimal",
								value: retention,
								placeholder: "0",
								onChange: (event) => setRetention(event.target.value)
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: "Taken off the taxable value. GST stays as billed, and the final amount is what remains payable."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-3",
				children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 rounded-md border border-line bg-card p-3 sm:grid-cols-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-semibold text-navy sm:col-span-2",
							children: ["Description", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass$2} mt-1`,
								value: line.description,
								onChange: (event) => updateLine(index, { description: event.target.value })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-semibold text-navy",
							children: ["HSN/SAC", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass$2} mt-1`,
								value: line.hsn,
								onChange: (event) => updateLine(index, { hsn: event.target.value })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-semibold text-navy",
							children: ["Qty", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass$2} mt-1`,
								inputMode: "decimal",
								value: line.qty,
								onChange: (event) => updateLine(index, { qty: event.target.value })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-semibold text-navy",
							children: ["Unit", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass$2} mt-1`,
								value: line.unit,
								onChange: (event) => updateLine(index, { unit: event.target.value })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-semibold text-navy",
							children: [
								"Rate (",
								gstMode === "included" ? "incl. GST" : "excl. GST",
								")",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: `${fieldClass$2} mt-1`,
									inputMode: "decimal",
									value: line.rate,
									onChange: (event) => updateLine(index, { rate: event.target.value })
								})
							]
						})
					]
				}, index))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 text-sm font-semibold text-navy",
				onClick: () => setLines((current) => [...current, emptyLine()]),
				children: "Add item"
			}),
			preview.rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-card p-3 ring-1 ring-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Taxable"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-semibold text-navy",
							children: rupees$1(preview.taxable)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-card p-3 ring-1 ring-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: supply === "intra" ? "CGST + SGST" : "IGST"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-semibold text-navy",
							children: rupees$1(preview.tax)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-md bg-card p-3 ring-1 ring-line ${preview.net === preview.total ? "col-span-2 bg-navy text-on-navy" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: preview.net === preview.total ? "text-on-navy/80" : "text-muted",
							children: "Invoice total"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: `mt-1 font-semibold ${preview.net === preview.total ? "font-display text-2xl" : "text-navy"}`,
							children: rupees$1(preview.total)
						})]
					}),
					preview.tdsAmount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-card p-3 ring-1 ring-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
							className: "text-muted",
							children: [
								"TDS ",
								tds,
								"%"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "mt-1 font-semibold text-navy",
							children: ["− ", rupees$1(preview.tdsAmount)]
						})]
					}) : null,
					preview.retentionAmount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-card p-3 ring-1 ring-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
							className: "text-muted",
							children: [
								"Retention ",
								retention,
								"%"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "mt-1 font-semibold text-navy",
							children: ["− ", rupees$1(preview.retentionAmount)]
						})]
					}) : null,
					preview.net !== preview.total ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 rounded-md bg-navy p-3 text-on-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-on-navy/80",
							children: "Final amount"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-2xl font-semibold",
							children: rupees$1(preview.net)
						})]
					}) : null
				]
			}) : null,
			upi.includes("@") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayQr, {
				upi,
				amount: preview.net,
				note: number || "Nirmata Group"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Record status", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: `${fieldClass$2} ml-2 inline-block w-auto`,
							value: status,
							onChange: (event) => setStatus(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "unpaid",
								children: "Unpaid"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "paid",
								children: "Paid"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void issue(),
						className: "rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy",
						children: editing ? "Update invoice" : "Issue GST invoice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: clearForm,
						className: "rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy",
						children: "New invoice"
					})
				]
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-navy",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 border-t border-line pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-xl font-semibold text-navy",
						children: "Invoice register"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: ["Outstanding ", rupees$1(outstanding)]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${fieldClass$2} max-w-xs`,
						placeholder: "Search client or invoice no.",
						value: query,
						onChange: (event) => setQuery(event.target.value),
						"aria-label": "Search invoices"
					})]
				}), shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "No invoices in this register yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-2",
					children: shown.map((record) => {
						const math = totals(record);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-col gap-2 rounded-md border border-line bg-card px-3 py-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-semibold text-navy",
								children: [
									record.number,
									" · ",
									record.client
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									record.date.split("-").reverse().join("-"),
									" · ",
									rupees$1(math.total),
									" · ",
									record.status === "paid" ? "Paid" : "Unpaid"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-3 text-sm font-semibold text-navy",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => loadInvoice(record),
										children: "Open"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											buildInvoicePdf({
												...record,
												notes: termsText(record.notes)
											}).then((blob) => download$2(blob, `${record.number.replaceAll("/", "-")}.pdf`));
										},
										children: "PDF"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setRecords((current) => current.map((item) => item.id === record.id ? {
											...item,
											status: item.status === "paid" ? "unpaid" : "paid"
										} : item)),
										children: record.status === "paid" ? "Mark unpaid" : "Mark paid"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setRecords((current) => current.filter((item) => item.id !== record.id)),
										children: "Delete"
									})
								]
							})]
						}, record.id);
					})
				})]
			})
		]
	});
}
function PayQr({ upi, amount, note }) {
	const [src, setSrc] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const params = new URLSearchParams({
			pa: upi.trim(),
			pn: "Nirmata Group",
			am: (Number.isFinite(amount) ? amount : 0).toFixed(2),
			cu: "INR",
			tn: note
		});
		import_lib$1.toDataURL(`upi://pay?${params.toString()}`, {
			margin: 1,
			width: 220,
			errorCorrectionLevel: "M"
		}).then(setSrc).catch(() => setSrc(""));
	}, [
		upi,
		amount,
		note
	]);
	if (!src) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "UPI payment QR",
			className: "h-28 w-28 rounded-md border border-line bg-white"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-navy",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold",
				children: "Pay using UPI"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mt-1 block text-muted",
				children: [
					"Printed on the invoice for ",
					upi.trim(),
					"."
				]
			})]
		})]
	});
}
function clean(input) {
	if (!input || typeof input !== "object") throw new Error("Describe the letter first.");
	const { prompt, examples, today } = input;
	if (typeof prompt !== "string" || prompt.trim().length < 8 || prompt.length > 12e3) throw new Error("Describe the letter in a few lines.");
	const prior = Array.isArray(examples) ? examples.filter((item) => typeof item === "string").slice(0, 3).map((item) => item.slice(0, 600)) : [];
	const day = typeof today === "string" && today.trim().length < 40 ? today.trim() : "";
	return {
		prompt: prompt.trim(),
		examples: prior,
		today: day
	};
}
var draftLetter = createServerFn({ method: "POST" }).validator(clean).handler(createSsrRpc("cfae08d20ec8864c689f868a7ee5a93d7a98a62d1ab1c9391199f7bd9ab3ddfe"));
var STORE = "nirmata.letters.v1";
var OFFICES = ["Head Office: #551, 1st Floor, 7th Main Road, Rajiv Gandhi Nagar, 2nd Phase, NTI Layout, Vidyaranyapura Post, Bengaluru – 560097.", "Branch Office: Sy. No. 283/2, Ground Floor, H. No. 1328, Sambra Airport Main Road, Mutaga Post, Belagavi – 590016."];
var RULE = "#9bbb59";
var emptyLetter = () => ({
	reference: "",
	date: "",
	to: "",
	subject: "",
	references: "",
	salutation: "Respected Sir,",
	body: "",
	closing: "Thanking you,\nYours faithfully,",
	firm: "For VISTAR AEC CONSULTANTS LLP",
	signatory: "Authorized Signatory",
	designation: "",
	enclosures: "",
	copies: ""
});
function completeLetter(value) {
	return {
		...emptyLetter(),
		...value ?? {}
	};
}
function loadBook() {
	try {
		const raw = localStorage.getItem(STORE);
		if (!raw) return {
			header: null,
			offices: OFFICES,
			records: []
		};
		const parsed = JSON.parse(raw);
		return {
			header: parsed.header?.dataUrl ? parsed.header : null,
			offices: parsed.offices?.length === 2 ? parsed.offices : OFFICES,
			records: Array.isArray(parsed.records) ? parsed.records.slice(0, 40).map((record) => ({
				...record,
				letter: completeLetter(record.letter)
			})) : []
		};
	} catch {
		return {
			header: null,
			offices: OFFICES,
			records: []
		};
	}
}
function saveBook(book) {
	const slim = {
		...book,
		records: book.records.slice(0, 40)
	};
	localStorage.setItem(STORE, JSON.stringify(slim));
}
async function fitImage(file) {
	const bitmap = await createImageBitmap(file);
	const width = Math.min(1400, bitmap.width);
	const height = Math.round(bitmap.height * (width / bitmap.width));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext("2d");
	if (!context) throw new Error("Could not read that image.");
	context.fillStyle = "#ffffff";
	context.fillRect(0, 0, width, height);
	context.drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	let quality = .86;
	let dataUrl = canvas.toDataURL("image/jpeg", quality);
	while (dataUrl.length > 7e5 && quality > .5) {
		quality -= .12;
		dataUrl = canvas.toDataURL("image/jpeg", quality);
	}
	return {
		dataUrl,
		width,
		height
	};
}
function dataBytes(dataUrl) {
	const binary = atob(dataUrl.split(",")[1] ?? "");
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
	return bytes;
}
function download$1(blob, name) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	URL.revokeObjectURL(url);
}
function fileName(letter, ext) {
	return `${(letter.subject || "letter").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "letter"}.${ext}`;
}
var fontsReady = null;
function ensureFonts() {
	fontsReady ??= (async () => {
		const regular = new FontFace("OfficeLetter", "url(/fonts/NotoSansKannada-Regular.ttf)", { weight: "400" });
		const bold = new FontFace("OfficeLetter", "url(/fonts/NotoSansKannada-Bold.ttf)", { weight: "700" });
		(await Promise.all([regular.load(), bold.load()])).forEach((face) => document.fonts.add(face));
	})();
	return fontsReady;
}
function loadMark(src) {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.onload = () => resolve(image);
		image.onerror = () => reject(/* @__PURE__ */ new Error("Could not load the letterhead."));
		image.src = src;
	});
}
function plain(value, label) {
	return value.replace(new RegExp(`^${label}\\.?\\s*`, "i"), "").trim();
}
async function buildPdf(letter, logo, offices) {
	await ensureFonts();
	const [seal, sign, fallbackLogo] = await Promise.all([
		loadMark("/brand/vistar-seal.png"),
		loadMark("/brand/vistar-sign.png"),
		logo ? Promise.resolve(null) : loadMark("/brand/vistar-logo.png")
	]);
	const logoImage = logo ? await loadMark(logo.dataUrl) : fallbackLogo;
	const W = 1240;
	const H = 1754;
	const mm = (value) => value / 210 * W;
	const left = mm(16);
	const right = W - mm(16);
	const width = right - left;
	const footerTop = H - mm(42);
	const font = (size, bold = false) => `${bold ? 700 : 400} ${size}px OfficeLetter`;
	const bodySize = mm(3.7);
	const lead = mm(5.15);
	const items = [];
	const measure = document.createElement("canvas").getContext("2d");
	if (!measure) throw new Error("Could not prepare the letter.");
	function wrap(text, max, size, bold = false) {
		measure.font = font(size, bold);
		const words = text.split(/\s+/).filter(Boolean);
		const lines = [];
		let line = "";
		words.forEach((word) => {
			const next = line ? `${line} ${word}` : word;
			if (measure.measureText(next).width > max && line) {
				lines.push(line);
				line = word;
			} else line = next;
		});
		if (line) lines.push(line);
		return lines.length ? lines : [""];
	}
	function block(lines, size, bold, gapAfter = mm(1.4), indent = 0) {
		return {
			h: lines.length * lead + gapAfter,
			draw(ctx, y) {
				ctx.fillStyle = "#1a1a1a";
				ctx.font = font(size, bold);
				ctx.textBaseline = "top";
				lines.forEach((line, index) => ctx.fillText(line, left + (index ? indent : 0), y + index * lead));
			}
		};
	}
	function paragraph(text, size = bodySize, bold = false, gapAfter = mm(2.2)) {
		text.split(/\n/).forEach((raw) => {
			const line = raw.trim();
			if (!line) {
				items.push({
					h: mm(1.6),
					draw() {}
				});
				return;
			}
			const numbered = line.match(/^(\d+)\.\s+(.*)$/);
			if (numbered) {
				const label = `${numbered[1]}.`;
				measure.font = font(size, bold);
				const labelWidth = Math.max(mm(7), measure.measureText(`${label} `).width);
				const lines = wrap(numbered[2], width - labelWidth, size, bold);
				items.push({
					h: lines.length * lead + mm(.8),
					draw(ctx, y) {
						ctx.fillStyle = "#1a1a1a";
						ctx.font = font(size, bold);
						ctx.textBaseline = "top";
						ctx.fillText(label, left, y);
						lines.forEach((row, index) => ctx.fillText(row, left + labelWidth, y + index * lead));
					}
				});
				return;
			}
			items.push(block(wrap(line, width, size, bold), size, bold, gapAfter));
		});
	}
	const ref = plain(letter.reference, "Ref\\. No");
	const date = plain(letter.date, "Date");
	items.push({
		h: lead + mm(3),
		draw(ctx, y) {
			ctx.fillStyle = "#1a1a1a";
			ctx.textBaseline = "top";
			ctx.font = font(bodySize, true);
			const refLabel = "Ref. No.: ";
			ctx.fillText(refLabel, left, y);
			ctx.font = font(bodySize);
			ctx.fillText(ref, left + ctx.measureText(refLabel).width, y);
			const dateLabel = "Date: ";
			ctx.font = font(bodySize, true);
			const dateValueWidth = (() => {
				ctx.font = font(bodySize);
				return ctx.measureText(date).width;
			})();
			ctx.font = font(bodySize, true);
			const dateLabelWidth = ctx.measureText(dateLabel).width;
			const dateX = right - dateLabelWidth - dateValueWidth;
			ctx.fillText(dateLabel, dateX, y);
			ctx.font = font(bodySize);
			ctx.fillText(date, dateX + dateLabelWidth, y);
		}
	});
	items.push(block(["To,"], bodySize, true, mm(.4)));
	if (letter.to.trim()) paragraph(letter.to, bodySize, false, mm(2.6));
	if (letter.subject.trim()) {
		const label = "Subject: ";
		measure.font = font(bodySize, true);
		const labelWidth = measure.measureText(label).width;
		const lines = wrap(letter.subject.trim(), width - labelWidth, bodySize, true);
		items.push({
			h: lines.length * lead + mm(2.4),
			draw(ctx, y) {
				ctx.fillStyle = "#1a1a1a";
				ctx.font = font(bodySize, true);
				ctx.textBaseline = "top";
				ctx.fillText(label, left, y);
				lines.forEach((row, index) => ctx.fillText(row, left + (index ? 0 : labelWidth), y + index * lead));
			}
		});
	}
	if (letter.references.trim()) {
		items.push(block(["References:"], bodySize, true, mm(.6)));
		paragraph(letter.references, bodySize, false, mm(2.2));
	}
	if (letter.salutation.trim()) paragraph(letter.salutation, bodySize, true, mm(2));
	if (letter.body.trim()) paragraph(letter.body, bodySize, false, mm(2.2));
	if (letter.closing.trim()) paragraph(letter.closing, bodySize, false, mm(2.4));
	if (letter.firm.trim()) paragraph(letter.firm, bodySize, true, mm(1.2));
	const sealH = mm(24);
	const sealW = sealH * (seal.width / seal.height);
	const signH = mm(16);
	const signW = signH * (sign.width / sign.height);
	items.push({
		h: sealH + mm(2),
		draw(ctx, y) {
			ctx.drawImage(seal, left, y, sealW, sealH);
			ctx.drawImage(sign, left + sealW * .45, y + mm(4), signW, signH);
		}
	});
	if (letter.signatory.trim()) paragraph(letter.signatory, bodySize, true, mm(.4));
	if (letter.designation.trim()) paragraph(letter.designation, bodySize, false, mm(2.4));
	if (letter.enclosures.trim()) {
		items.push(block(["Enclosures:"], bodySize, true, mm(.4)));
		paragraph(letter.enclosures, bodySize, false, mm(2));
	}
	if (letter.copies.trim()) {
		items.push(block(["Copy to:"], bodySize, true, mm(.4)));
		paragraph(letter.copies, bodySize, false, mm(1));
	}
	const contentTop = mm(38);
	const pageHeight = footerTop - contentTop;
	const pages = [];
	let used = 0;
	let current = [];
	items.forEach((item) => {
		if (current.length && used + item.h > pageHeight) {
			pages.push(current);
			current = [];
			used = 0;
		}
		current.push(item);
		used += item.h;
	});
	if (current.length) pages.push(current);
	function paintHeader(ctx) {
		if (logoImage) {
			const height = mm(16);
			const logoWidth = height * (logoImage.width / logoImage.height);
			ctx.drawImage(logoImage, right - logoWidth, mm(8), logoWidth, height);
		}
		ctx.strokeStyle = RULE;
		ctx.lineWidth = mm(.7);
		ctx.beginPath();
		ctx.moveTo(left, mm(28));
		ctx.lineTo(right, mm(28));
		ctx.stroke();
	}
	function paintFooter(ctx, page, total) {
		const y = H - mm(36);
		ctx.strokeStyle = RULE;
		ctx.lineWidth = mm(.7);
		ctx.beginPath();
		ctx.moveTo(left, y);
		ctx.lineTo(right, y);
		ctx.stroke();
		ctx.fillStyle = "#1a1a1a";
		ctx.textBaseline = "top";
		let lineY = y + mm(2.2);
		offices.forEach((office, index) => {
			ctx.font = font(mm(2.65));
			wrap(`${index + 1}. ${office}`, width, mm(2.65)).forEach((line) => {
				ctx.fillText(line, left, lineY);
				lineY += mm(4.2);
			});
		});
		ctx.font = font(mm(2.65), true);
		ctx.fillText(`Page ${page} of ${total}`, left, lineY + mm(1.6));
	}
	const pdf = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4",
		compress: true
	});
	pages.forEach((pageItems, index) => {
		const canvas = document.createElement("canvas");
		canvas.width = W;
		canvas.height = H;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, W, H);
		paintHeader(ctx);
		let y = contentTop;
		pageItems.forEach((item) => {
			item.draw(ctx, y);
			y += item.h;
		});
		paintFooter(ctx, index + 1, pages.length);
		if (index) pdf.addPage();
		pdf.addImage(canvas.toDataURL("image/jpeg", .92), "JPEG", 0, 0, 210, 297);
	});
	return pdf.output("blob");
}
async function buildWord(letter, logo) {
	const line = (text, bold = false) => new Paragraph({
		spacing: { after: 120 },
		children: [new TextRun({
			text,
			bold,
			font: "Calibri",
			size: 22
		})]
	});
	const rows = (text) => text.split("\n").filter((row) => row.trim()).map((row) => line(row.trim()));
	const doc = new File({ sections: [{
		headers: logo ? { default: new Header({ children: [new Paragraph({ children: [new ImageRun({
			type: "jpg",
			data: dataBytes(logo.dataUrl),
			transformation: {
				width: 180,
				height: Math.round(180 * (logo.height / logo.width))
			}
		})] })] }) } : void 0,
		children: [
			line(`Ref. No.: ${plain(letter.reference, "Ref\\. No")}          Date: ${plain(letter.date, "Date")}`),
			line("To,", true),
			...rows(letter.to),
			line(`Subject: ${letter.subject}`, true),
			letter.references.trim() ? line("References:", true) : line(""),
			...rows(letter.references),
			line(letter.salutation, true),
			...rows(letter.body),
			...rows(letter.closing),
			line(letter.firm, true),
			line(letter.signatory, true),
			...rows(letter.designation),
			letter.enclosures.trim() ? line("Enclosures:", true) : line(""),
			...rows(letter.enclosures),
			letter.copies.trim() ? line("Copy to:", true) : line(""),
			...rows(letter.copies)
		]
	}] });
	return Packer.toBlob(doc);
}
var fieldClass$1 = "mt-1.5 w-full rounded-md border border-line bg-card px-3 py-2.5 text-sm text-ink outline-none focus:border-navy";
function LetterWriter() {
	const [book, setBook] = (0, import_react.useState)({
		header: null,
		offices: OFFICES,
		records: []
	});
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [letter, setLetter] = (0, import_react.useState)(emptyLetter);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setBook(loadBook());
	}, []);
	function persist(next) {
		setBook(next);
		saveBook(next);
	}
	async function onPlate(file) {
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setNote("Use a PNG or JPG for the logo.");
			return;
		}
		const plate = await fitImage(file);
		persist({
			...book,
			header: plate
		});
		setNote("Logo saved. It will appear at the top right of the next letters.");
	}
	async function write() {
		setBusy(true);
		setNote("");
		try {
			const examples = book.records.slice(0, 3).map((record) => `${record.letter.subject}. Request: ${record.prompt}`);
			const result = await draftLetter({ data: {
				prompt,
				examples,
				today: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
					day: "numeric",
					month: "long",
					year: "numeric"
				})
			} });
			if (!result.ok) {
				setNote(result.error);
				return;
			}
			const record = {
				id: crypto.randomUUID(),
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				prompt,
				letter: result.letter
			};
			persist({
				...book,
				records: [record, ...book.records].slice(0, 40)
			});
			setLetter(completeLetter(result.letter));
			setActiveId(record.id);
			setNote("Letter drafted and kept in your records.");
		} catch (error) {
			setNote(error instanceof Error ? error.message : "Could not draft the letter.");
		} finally {
			setBusy(false);
		}
	}
	function update(patch) {
		const next = {
			...letter,
			...patch
		};
		setLetter(next);
		if (!activeId) return;
		setBook((current) => {
			const updated = {
				...current,
				records: current.records.map((record) => record.id === activeId ? {
					...record,
					letter: next
				} : record)
			};
			saveBook(updated);
			return updated;
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: "The PDF follows the office letter: logo at the top right, reference and date, subject, references, signature and the two office addresses. Upload a logo only if you want to replace the one already used."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlateField, {
						label: "Logo",
						plate: book.header,
						onFile: (file) => void onPlate(file)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy",
						children: ["Head office line", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-16`,
							value: book.offices[0],
							onChange: (event) => persist({
								...book,
								offices: [event.target.value, book.offices[1]]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold text-navy sm:col-span-2",
						children: ["Branch office line", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-16`,
							value: book.offices[1],
							onChange: (event) => persist({
								...book,
								offices: [book.offices[0], event.target.value]
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm font-semibold text-navy",
				children: ["What should this letter say?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: `${fieldClass$1} min-h-28`,
					value: prompt,
					placeholder: "Example: Write to the Executive Engineer, PWD Belagavi, submitting the weekly progress of the Savadatti temple work and asking for the next site inspection.",
					onChange: (event) => setPrompt(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy || prompt.trim().length < 8,
				onClick: () => void write(),
				className: "w-fit rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy disabled:opacity-50",
				children: busy ? "Writing…" : "Write letter"
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-navy",
				children: note
			}) : null,
			letter.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 rounded-md border border-line bg-card p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm font-semibold text-navy",
							children: ["Reference", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass$1,
								value: letter.reference,
								onChange: (event) => update({ reference: event.target.value })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm font-semibold text-navy",
							children: ["Date", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass$1,
								value: letter.date,
								onChange: (event) => update({ date: event.target.value })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["To", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-20`,
							value: letter.to,
							onChange: (event) => update({ to: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Subject", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-16`,
							value: letter.subject,
							onChange: (event) => update({ subject: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["References", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-20`,
							value: letter.references,
							onChange: (event) => update({ references: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Salutation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass$1,
							value: letter.salutation,
							onChange: (event) => update({ salutation: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Letter", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-48`,
							value: letter.body,
							onChange: (event) => update({ body: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm font-semibold text-navy",
							children: ["Closing", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${fieldClass$1} min-h-16`,
								value: letter.closing,
								onChange: (event) => update({ closing: event.target.value })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm font-semibold text-navy",
							children: ["Firm", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass$1,
								value: letter.firm,
								onChange: (event) => update({ firm: event.target.value })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Below the signature", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-16`,
							value: [letter.signatory, letter.designation].filter(Boolean).join("\n"),
							onChange: (event) => {
								const [signatory, ...rest] = event.target.value.split("\n");
								update({
									signatory,
									designation: rest.join("\n")
								});
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Enclosures", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-14`,
							value: letter.enclosures,
							onChange: (event) => update({ enclosures: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-semibold text-navy",
						children: ["Copy to", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass$1} min-h-20`,
							value: letter.copies,
							onChange: (event) => update({ copies: event.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy",
							onClick: () => void buildPdf(letter, book.header, book.offices).then((blob) => download$1(blob, fileName(letter, "pdf"))),
							children: "Download PDF"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy",
							onClick: () => void buildWord(letter, book.header).then((blob) => download$1(blob, fileName(letter, "docx"))),
							children: "Download Word"
						})]
					})
				]
			}) : null,
			book.records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-sm font-semibold text-navy",
				children: "Earlier letters"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 grid gap-2",
				children: book.records.map((record) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setActiveId(record.id);
						setPrompt(record.prompt);
						setLetter(completeLetter(record.letter));
						setNote("Opened an earlier letter. Change the note and write again, or download this one.");
					},
					className: "w-full rounded-md border border-line bg-card px-3 py-2 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-semibold text-navy",
						children: record.letter.subject || "Untitled letter"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-xs text-muted",
						children: record.prompt
					})]
				}) }, record.id))
			})] }) : null
		]
	});
}
function PlateField({ label, plate, onFile }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm font-semibold text-navy",
		children: [
			label,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "image/png,image/jpeg,.png,.jpg,.jpeg",
				className: "mt-1.5 block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-navy file:px-3 file:py-2 file:text-sm file:font-semibold file:text-on-navy",
				onChange: (event) => onFile(event.target.files?.[0])
			}),
			plate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: plate.dataUrl,
				alt: "",
				className: "mt-2 max-h-16 w-full rounded-md border border-line object-contain bg-white"
			}) : null
		]
	});
}
GlobalWorkerOptions.workerSrc = pdf_worker_min_default;
var RATES = [
	5,
	18,
	40
];
function rupees(value) {
	return value.toLocaleString("en-IN", {
		style: "currency",
		currency: "INR",
		minimumFractionDigits: 2
	});
}
function round2(value) {
	return Math.round(value * 100) / 100;
}
function download(blob, name) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	URL.revokeObjectURL(url);
}
function baseName(name) {
	return name.replace(/\.[^.]+$/, "") || "document";
}
async function wordToPdf(file) {
	let text = "";
	try {
		text = (await import_lib.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value.trim();
	} catch {
		throw new Error("That file is not a readable Word document.");
	}
	if (!text) throw new Error("That Word file has no text to convert.");
	const pdf = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4"
	});
	const lines = pdf.splitTextToSize(text, 180);
	let y = 20;
	pdf.setFont("times", "normal");
	pdf.setFontSize(12);
	for (const line of lines) {
		if (y > 285) {
			pdf.addPage();
			y = 20;
		}
		pdf.text(line, 15, y);
		y += 6;
	}
	return {
		blob: pdf.output("blob"),
		name: `${baseName(file.name)}.pdf`
	};
}
async function pdfToWord(file) {
	const pdf = await getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
	const children = [];
	for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
		const content = await (await pdf.getPage(pageNo)).getTextContent();
		const rows = /* @__PURE__ */ new Map();
		for (const item of content.items) {
			if (!("str" in item) || !item.str.trim()) continue;
			const y = item.transform[5];
			const key = [...rows.keys()].find((row) => Math.abs(row - y) < 2) ?? y;
			const line = rows.get(key) ?? [];
			line.push({
				x: item.transform[4],
				str: item.str
			});
			rows.set(key, line);
		}
		const ordered = [...rows.entries()].sort((a, b) => b[0] - a[0]);
		for (const [, parts] of ordered) {
			const line = parts.sort((a, b) => a.x - b.x).map((part) => part.str).join(" ").replace(/\s+/g, " ").trim();
			if (line) children.push(new Paragraph({ children: [new TextRun(line)] }));
		}
		if (pageNo < pdf.numPages) children.push(new Paragraph(""));
	}
	if (children.length === 0) throw new Error("No text found. A scanned PDF cannot be turned into a Word file.");
	const doc = new File({ sections: [{ children }] });
	return {
		blob: await Packer.toBlob(doc),
		name: `${baseName(file.name)}.docx`
	};
}
function loadImage(src) {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.onload = () => resolve(image);
		image.onerror = () => reject(/* @__PURE__ */ new Error("That image could not be read."));
		image.src = src;
	});
}
async function imagesToPdf(files) {
	const pdf = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4"
	});
	for (let index = 0; index < files.length; index += 1) {
		if (index > 0) pdf.addPage();
		const image = await loadImage(URL.createObjectURL(files[index]));
		const canvas = document.createElement("canvas");
		canvas.width = image.width;
		canvas.height = image.height;
		const context = canvas.getContext("2d");
		if (!context) throw new Error("Could not prepare the image.");
		context.drawImage(image, 0, 0);
		const data = canvas.toDataURL("image/jpeg", .92);
		const scale = Math.min(190 / image.width, 277 / image.height);
		const width = image.width * scale;
		const height = image.height * scale;
		pdf.addImage(data, "JPEG", (210 - width) / 2, (297 - height) / 2, width, height);
		URL.revokeObjectURL(image.src);
	}
	const name = files.length === 1 ? `${baseName(files[0].name)}.pdf` : "images.pdf";
	return {
		blob: pdf.output("blob"),
		name
	};
}
function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? "").split(",")[1] ?? "");
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read the file."));
		reader.readAsDataURL(blob);
	});
}
function isGmail(email) {
	const value = email?.toLowerCase() ?? "";
	return value.endsWith("@gmail.com") || value.endsWith("@googlemail.com");
}
function textBase64(text) {
	const bytes = new TextEncoder().encode(text);
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}
function fileAllowed(file, accept) {
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return accept.split(",").some((rule) => {
		const token = rule.trim().toLowerCase();
		if (!token) return false;
		if (token.startsWith(".")) return name.endsWith(token);
		if (token.endsWith("/*")) return type.startsWith(token.slice(0, -1));
		return type === token;
	});
}
var fieldClass = "w-full rounded-md border border-line bg-card px-3 py-2.5 text-base text-ink outline-none focus:border-navy";
var FILE_DROP = {
	word: { accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
	pdf: { accept: "application/pdf,.pdf" },
	image: {
		accept: "image/jpeg,image/png,.jpg,.jpeg,.png",
		multiple: true
	}
};
var TOOLS = [
	{
		id: "invoice",
		label: "GST invoice",
		detail: "Raise a tax invoice and keep the register",
		icon: Receipt
	},
	{
		id: "letter",
		label: "A4 letter",
		detail: "Header, footer, prompt, PDF and Word",
		icon: PenLine
	},
	{
		id: "gst",
		label: "GST calculator",
		detail: "Add or remove GST",
		icon: Calculator
	},
	{
		id: "word",
		label: "Word to PDF",
		detail: "Drop a .docx file, or open and choose one",
		icon: FileInput
	},
	{
		id: "pdf",
		label: "PDF to Word",
		detail: "Drop a PDF, or open and choose one",
		icon: FileOutput
	},
	{
		id: "image",
		label: "Image to PDF",
		detail: "Drop JPG or PNG images",
		icon: Images
	},
	{
		id: "files",
		label: "Saved files",
		detail: "Files kept on your Gmail account",
		icon: FolderOpen
	},
	{
		id: "drive",
		label: "Google Drive",
		detail: "Save into the Nirmata Group folder",
		icon: Cloud
	}
];
function EngineeringTools() {
	const [amount, setAmount] = (0, import_react.useState)("100000");
	const [rate, setRate] = (0, import_react.useState)(18);
	const [custom, setCustom] = (0, import_react.useState)(false);
	const [customRate, setCustomRate] = (0, import_react.useState)("12");
	const [mode, setMode] = (0, import_react.useState)("add");
	const [supply, setSupply] = (0, import_react.useState)("intra");
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)("");
	const [ready, setReady] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(null);
	const [dropId, setDropId] = (0, import_react.useState)(null);
	const close = (0, import_react.useCallback)(() => setOpen(null), []);
	const gst = (0, import_react.useMemo)(() => {
		const value = Number(amount);
		const percent = custom ? Number(customRate) : rate;
		if (!Number.isFinite(value) || value < 0 || !Number.isFinite(percent) || percent < 0 || percent > 100) return null;
		const taxable = mode === "add" ? value : value / (1 + percent / 100);
		const tax = mode === "add" ? value * percent / 100 : value - taxable;
		const total = taxable + tax;
		const half = tax / 2;
		return {
			taxable: round2(taxable),
			tax: round2(tax),
			half: round2(half),
			total: round2(total)
		};
	}, [
		amount,
		custom,
		customRate,
		mode,
		rate
	]);
	async function run(id, kind, task) {
		setBusy(id);
		setMessage("");
		try {
			const result = await task();
			download(result.blob, result.name);
			setReady({
				name: result.name,
				kind,
				data: await blobToBase64(result.blob)
			});
			setMessage("Downloaded. Sign in with Gmail to keep a copy in your account.");
		} catch (error) {
			setMessage(error instanceof Error ? error.message : "Could not convert that file.");
		} finally {
			setBusy(null);
		}
	}
	function dropOn(id, list) {
		const spec = FILE_DROP[id];
		if (!spec) return;
		const allowed = list.filter((file) => fileAllowed(file, spec.accept));
		if (allowed.length === 0) return;
		setOpen(id);
		if (id === "word") run("word", "Word to PDF", () => wordToPdf(allowed[0]));
		else if (id === "pdf") run("pdf", "PDF to Word", () => pdfToWord(allowed[0]));
		else if (id === "image") run("image", "Image to PDF", () => imagesToPdf(allowed));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
			children: TOOLS.map((tool) => {
				const drop = FILE_DROP[tool.id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOpen(tool.id),
					onDragEnter: drop ? (event) => {
						event.preventDefault();
						setDropId(tool.id);
					} : void 0,
					onDragOver: drop ? (event) => {
						event.preventDefault();
						event.dataTransfer.dropEffect = "copy";
						setDropId(tool.id);
					} : void 0,
					onDragLeave: drop ? (event) => {
						if (event.currentTarget.contains(event.relatedTarget)) return;
						setDropId((current) => current === tool.id ? null : current);
					} : void 0,
					onDrop: drop ? (event) => {
						event.preventDefault();
						setDropId(null);
						dropOn(tool.id, [...event.dataTransfer.files]);
					} : void 0,
					className: `flex h-full w-full flex-col items-center gap-2 rounded-lg border bg-paper px-3 py-5 text-center ${dropId === tool.id ? "border-navy bg-navy/5" : "border-line hover:border-navy"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tool.icon, {
								className: "h-7 w-7",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold text-navy",
							children: tool.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs leading-snug text-muted",
							children: dropId === tool.id ? "Drop to convert" : tool.detail
						})
					]
				}) }, tool.id);
			})
		}),
		open === "invoice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolWindow, {
			title: "GST invoice",
			onClose: close,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GstInvoices, { onReady: setReady })
		}) : null,
		open === "letter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolWindow, {
			title: "A4 letter",
			onClose: close,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterWriter, {})
		}) : null,
		open === "gst" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToolWindow, {
			title: "GST calculator",
			onClose: close,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: "Add or remove GST. Same-state supply is split into CGST and SGST. Current main rates are 5%, 18% and 40%."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-semibold text-navy",
							children: ["Amount (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass} mt-1.5`,
								inputMode: "decimal",
								value: amount,
								onChange: (event) => setAmount(event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-navy",
								children: "GST rate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex flex-wrap gap-2",
								children: [RATES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": !custom && rate === item,
									onClick: () => {
										setCustom(false);
										setRate(item);
									},
									className: `rounded-full px-3 py-2 text-sm font-semibold ${!custom && rate === item ? "bg-navy text-on-navy" : "bg-card text-navy ring-1 ring-line"}`,
									children: [item, "%"]
								}, item)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": custom,
									onClick: () => setCustom(true),
									className: `rounded-full px-3 py-2 text-sm font-semibold ${custom ? "bg-navy text-on-navy" : "bg-card text-navy ring-1 ring-line"}`,
									children: "Other"
								})]
							}),
							custom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass} mt-2`,
								inputMode: "decimal",
								"aria-label": "Custom GST rate",
								value: customRate,
								onChange: (event) => setCustomRate(event.target.value)
							}) : null
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-navy",
								children: ["Calculation", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: `${fieldClass} mt-1.5`,
									value: mode,
									onChange: (event) => setMode(event.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "add",
										children: "Add GST"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "remove",
										children: "GST included"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-navy",
								children: ["Supply", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: `${fieldClass} mt-1.5`,
									value: supply,
									onChange: (event) => setSupply(event.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "intra",
										children: "Same state (CGST + SGST)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "inter",
										children: "Other state (IGST)"
									})]
								})]
							})]
						})
					]
				}),
				gst ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-5 grid grid-cols-2 gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-card p-3 ring-1 ring-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Taxable value"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-semibold text-navy",
								children: rupees(gst.taxable)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-card p-3 ring-1 ring-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "GST"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-semibold text-navy",
								children: rupees(gst.tax)
							})]
						}),
						supply === "intra" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-card p-3 ring-1 ring-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "CGST"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-semibold text-navy",
								children: rupees(gst.half)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-card p-3 ring-1 ring-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "SGST"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-semibold text-navy",
								children: rupees(gst.half)
							})]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 rounded-md bg-card p-3 ring-1 ring-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "IGST"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-semibold text-navy",
								children: rupees(gst.tax)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 rounded-md bg-navy p-3 text-on-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-navy/80",
								children: "Total"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-display text-2xl font-semibold",
								children: rupees(gst.total)
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-sm text-mark",
					children: "Enter an amount and a rate between 0 and 100."
				}),
				gst ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy",
					onClick: () => {
						const percent = custom ? customRate : String(rate);
						const text = [
							"Nirmata Group GST estimate",
							`Amount: ${amount}`,
							`Rate: ${percent}%`,
							`Mode: ${mode === "add" ? "Add GST" : "GST included"}`,
							`Supply: ${supply === "intra" ? "CGST + SGST" : "IGST"}`,
							`Taxable: ${gst.taxable}`,
							`GST: ${gst.tax}`,
							`Total: ${gst.total}`
						].join("\n");
						setReady({
							name: `gst-${amount}.txt`,
							kind: "GST estimate",
							data: textBase64(text)
						});
						setMessage("Estimate is ready. Sign in with Gmail to save it.");
					},
					children: "Save this estimate"
				}) : null,
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-navy",
					children: message
				}) : null
			]
		}) : null,
		open === "word" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToolWindow, {
			title: "Word to PDF",
			onClose: close,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Converter, {
				title: "Word to PDF",
				detail: "Drop a .docx file here, or choose one. Nothing is uploaded.",
				accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
				busy: busy === "word",
				onFile: (file) => run("word", "Word to PDF", () => wordToPdf(file))
			}), message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-navy",
				children: message
			}) : null]
		}) : null,
		open === "pdf" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToolWindow, {
			title: "PDF to Word",
			onClose: close,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Converter, {
				title: "PDF to Word",
				detail: "Drop a PDF here, or choose one. A scanned PDF has no text to extract.",
				accept: "application/pdf,.pdf",
				busy: busy === "pdf",
				onFile: (file) => run("pdf", "PDF to Word", () => pdfToWord(file))
			}), message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-navy",
				children: message
			}) : null]
		}) : null,
		open === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToolWindow, {
			title: "Image to PDF",
			onClose: close,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Converter, {
				title: "Image to PDF",
				detail: "Drop one or more JPG or PNG images here.",
				accept: "image/jpeg,image/png,.jpg,.jpeg,.png",
				multiple: true,
				busy: busy === "image",
				onFiles: (files) => run("image", "Image to PDF", () => imagesToPdf(files))
			}), message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-navy",
				children: message
			}) : null]
		}) : null,
		open === "files" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolWindow, {
			title: "Saved files",
			onClose: close,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountFiles, { file: ready })
		}) : null,
		open === "drive" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolWindow, {
			title: "Google Drive",
			onClose: close,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrivePanel, { file: ready })
		}) : null
	] });
}
function ToolWindow({ title, onClose, children }) {
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKey);
			document.body.style.overflow = previous;
		};
	}, [onClose]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-end bg-navy/50 p-2 sm:place-items-center sm:p-6",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			className: "flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-paper shadow-2xl ring-1 ring-line",
			onClick: (event) => event.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3 bg-navy px-4 py-3 text-on-navy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "rounded-md px-3 py-1 text-sm font-semibold text-gold",
					children: "Close"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-y-auto p-4 sm:p-5",
				children
			})]
		})
	});
}
function Converter({ title, detail, accept, busy, multiple, onFile, onFiles }) {
	const [over, setOver] = (0, import_react.useState)(false);
	const [hint, setHint] = (0, import_react.useState)("");
	function take(list) {
		const allowed = list.filter((file) => fileAllowed(file, accept));
		if (allowed.length === 0) {
			setHint("That file is not the right type for this tool.");
			return;
		}
		setHint("");
		if (onFiles) onFiles(multiple ? allowed : allowed.slice(0, 1));
		else if (onFile) onFile(allowed[0]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onDragEnter: (event) => {
			event.preventDefault();
			setOver(true);
		},
		onDragOver: (event) => {
			event.preventDefault();
			event.dataTransfer.dropEffect = "copy";
			setOver(true);
		},
		onDragLeave: (event) => {
			if (event.currentTarget.contains(event.relatedTarget)) return;
			setOver(false);
		},
		onDrop: (event) => {
			event.preventDefault();
			setOver(false);
			if (busy) return;
			take([...event.dataTransfer.files]);
		},
		className: `rounded-md border-2 border-dashed p-6 text-center ${over ? "border-navy bg-navy/5" : "border-line bg-card"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "font-semibold text-navy",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: detail
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm font-semibold text-navy",
				children: over ? "Drop to convert" : "Drop the file here"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 inline-flex cursor-pointer items-center justify-center rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy",
				children: [busy ? "Converting…" : multiple ? "Choose files" : "Choose file", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "file",
					accept,
					multiple,
					disabled: busy,
					className: "sr-only",
					onChange: (event) => {
						take([...event.target.files ?? []]);
						event.target.value = "";
					}
				})]
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-mark",
				children: hint
			}) : null
		]
	});
}
function formatMb(bytes) {
	return `${(bytes / 1048576).toLocaleString("en-IN", { maximumFractionDigits: 1 })} MB`;
}
function AccountFiles({ file }) {
	const { user, isPending } = useCurrentUserState();
	const gmail = isGmail(user?.primaryEmail);
	const [saved, setSaved] = (0, import_react.useState)({
		files: [],
		used: 0,
		quota: 209715200
	});
	const [status, setStatus] = (0, import_react.useState)("");
	const userId = user?.id;
	const skip = !userId || user?.isDevFallback || !gmail;
	function refresh() {
		return listSavedFiles().then(setSaved);
	}
	(0, import_react.useEffect)(() => {
		if (skip || !userId) return;
		refresh().catch(() => setSaved((current) => ({
			...current,
			files: []
		})));
	}, [skip, userId]);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "h-28 animate-pulse rounded-lg bg-card" });
	const usedShare = Math.min(100, saved.quota ? saved.used / saved.quota * 100 : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "account-files",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			id: "account-files",
			className: "font-display text-2xl font-semibold text-navy",
			children: "Saved files"
		}), !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "The calculator and conversions work without an account. Saving an estimate or a converted file needs your Gmail. Google asks for the password on its own page."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					setStatus("");
					signIn("grok-google", { callbackURL: "/" }).catch((error) => {
						setStatus(error instanceof Error ? error.message : "Sign-in could not start. Allow pop-ups and try again.");
					});
				},
				className: "mt-4 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy",
				children: "Continue with Gmail"
			}),
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-navy",
				children: status
			}) : null
		] }) : !gmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-muted",
			children: [
				"Signed in as ",
				user.primaryEmail,
				". Saving is limited to a @gmail.com address."
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Saved for ",
						user.primaryEmail,
						". ",
						formatMb(saved.used),
						" of ",
						formatMb(saved.quota),
						" used. Each file can be up to 4.5 MB."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 h-1.5 overflow-hidden rounded-full bg-line",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-navy",
					style: { width: `${usedShare}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !file,
				onClick: () => {
					if (!file) return;
					setStatus("Saving…");
					saveFile({ data: file }).then(() => refresh()).then(() => setStatus(`Saved ${file.name}.`)).catch((error) => {
						setStatus(error instanceof Error ? error.message : "Could not save.");
					});
				},
				className: "mt-4 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy disabled:opacity-50",
				children: file ? `Save ${file.name}` : "Convert a file or prepare an estimate first"
			}),
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-navy",
				children: status
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-2",
				children: saved.files.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 rounded-md border border-line bg-card px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-semibold text-navy",
						children: item.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted",
						children: [item.kind, item.bytes ? ` · ${formatMb(item.bytes)}` : ""]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sm font-semibold text-navy",
							onClick: () => {
								readSavedFile({ data: item.id }).then((fileRow) => {
									const binary = atob(fileRow.content);
									const bytes = new Uint8Array(binary.length);
									for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
									download(new Blob([bytes]), fileRow.name);
								}).catch(() => setStatus("Could not download that file."));
							},
							children: "Download"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sm font-semibold text-muted",
							onClick: () => {
								deleteSavedFile({ data: item.id }).then(() => refresh()).then(() => setStatus(`Deleted ${item.name}.`)).catch(() => setStatus("Could not delete that file."));
							},
							children: "Delete"
						})]
					})]
				}, item.id))
			})
		] })]
	});
}
function mimeFor(name) {
	if (name.endsWith(".pdf")) return "application/pdf";
	if (name.endsWith(".docx")) return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
	if (name.endsWith(".png")) return "image/png";
	if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
	return "text/plain";
}
function DrivePanel({ file }) {
	const [view, setView] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const pending = view?.state === "pending";
	const wait = useRefetchWhenConnectorReady(pending, refresh);
	function refresh() {
		return loadDrive().then(setView).catch(() => setView({
			state: "error",
			message: "Google Drive could not be reached.",
			folderId: null,
			files: []
		}));
	}
	(0, import_react.useEffect)(() => {
		refresh();
	}, []);
	const message = wait === "not_embedded" ? "Open this site from Grok to connect Google Drive and Gmail." : wait === "timed_out" ? "Still connecting. Allow Google Drive for this app in the Grok preview, then try again." : view?.message ?? "Connecting to Google Drive…";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "drive-heading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				id: "drive-heading",
				className: "font-display text-2xl font-semibold text-navy",
				children: "Google Drive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: message
			}),
			view?.detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted",
				children: view.detail
			}) : null,
			view?.state === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy",
				onClick: () => {
					redirectToLoginIfRequired({
						ok: false,
						data: null,
						loginRequired: true,
						loginUrl: view.loginUrl
					});
				},
				children: "Continue with Grok"
			}) : null,
			view?.state === "error" || wait === "timed_out" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 rounded-md border border-line bg-card px-4 py-2.5 text-sm font-semibold text-navy",
				onClick: () => {
					setNote("");
					refresh();
				},
				children: "Try again"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !file || pending || busy || view?.state !== "ready",
				onClick: () => {
					if (!file) return;
					setBusy(true);
					setNote("Connecting the Nirmata Group folder…");
					saveToDrive({ data: {
						name: file.name,
						data: file.data,
						mime: mimeFor(file.name)
					} }).then((next) => {
						setView(next);
						setNote(next.message);
					}).catch((error) => setNote(error instanceof Error ? error.message : "Could not connect Google Drive.")).finally(() => setBusy(false));
				},
				className: "mt-4 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy disabled:opacity-50",
				children: busy ? "Connecting…" : file ? `Save ${file.name} to Drive` : "Prepare a file, then connect Drive"
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-navy",
				children: note
			}) : null,
			view && view.files.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-2",
				children: view.files.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-md border border-line bg-card px-3 py-2 text-sm",
					children: item.link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.link,
						className: "font-semibold text-navy",
						target: "_blank",
						rel: "noreferrer",
						children: item.name
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-navy",
						children: item.name
					})
				}, item.id))
			}) : null
		]
	});
}
var DETAILS = {
	"Turmeric Powder": "Ground turmeric for the daily pot.",
	"Red Chilli Powder": "Dried red chilli, ground for cooking.",
	"Coriander Powder": "Coriander seed, ground fine.",
	"Garam Masala": "A warm spice blend for curries and rice.",
	"Sambar Powder": "Lentil-stew masala for sambar.",
	"Rasam Powder": "Spice mix for rasam.",
	"Biryani Masala": "Whole-spice blend for biryani and pulao.",
	"Cumin Powder": "Jeera, ground for tempering and gravies.",
	"Coconut Powder": "Dried coconut, ground for chutney and curry.",
	"Millet Mix": "A mix of millets for porridge and batter.",
	"Ragi": "Finger millet, for mudde, dosa and malt.",
	"Ragi Malt": "Ragi flour ready to mix as a drink.",
	"Groundnut Oil": "Pressed groundnut oil for cooking.",
	"Sesame Oil": "Pressed sesame oil for cooking and tempering.",
	"Herbal Bathing Soap": "A bathing bar made with herbs.",
	"Ayurvedic Shampoo": "Hair wash made with herbs, not added chemicals.",
	"Hair Conditioner": "A light rinse after the herbal shampoo.",
	"Moisturising Lotion": "A simple lotion for dry skin.",
	"Herbal Hair Oil": "Oil for the scalp, made with herbs.",
	"Face Wash": "A mild wash for the face.",
	"Handwash": "Hand wash for the basin.",
	"Body Wash": "A daily body wash without added chemicals.",
	"Aloe Vera Gel": "Aloe gel for the skin.",
	"Perfume / Body Spray": "A light body spray.",
	"White Phenyl": "A white phenyl for floors.",
	"Black Phenyl": "A stronger phenyl for floors and drains.",
	"Floor Cleaner": "Liquid cleaner for tiled and stone floors.",
	"Toilet Cleaner": "Cleaner for the toilet bowl.",
	"Glass Cleaner": "Cleaner for windows and glass.",
	"Liquid Detergent": "Liquid for clothes, by hand or machine.",
	"Washing Powder": "Powder for a regular clothes wash.",
	"Dishwash Liquid": "Liquid for vessels and the sink.",
	"Dishwash Bar": "A bar for scrubbing vessels.",
	"Room Freshener": "A light freshener for the room.",
	"Cotton Wicks (Pooja Batti)": "Cotton wicks for the lamp.",
	"Agarbatti (Incense Sticks)": "Incense sticks for the daily pooja.",
	"Dhoop Sticks": "Dhoop for the evening lamp.",
	"Camphor (Kapoor)": "Camphor tablets for aarti.",
	"Haldi Powder": "Turmeric for kumkum and the pooja plate.",
	"Kumkum": "Kumkum for the forehead and the altar.",
	"Pooja Oil": "Oil for the lamp.",
	"Ghee Wicks": "Wicks prepared with ghee.",
	"Sambrani Cups": "Sambrani cups for the dhoop stand.",
	"Havan Samagri": "A mix of offerings for havan."
};
var productLine = PHONE_LINES.find((line) => line.title.startsWith("INCHARA"));
var CART_KEY = "sakhi-cart";
function orderText(lines) {
	return [
		"Hello Nirmata Group,",
		"",
		"I would like to order your INCHARA Home products.",
		"",
		lines.map((line, index) => `${index + 1}. ${line.name} — Qty ${line.qty}`).join("\n"),
		"",
		"Thank you."
	].join("\n");
}
function whatsappHref$1(tel, text) {
	return `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
function ProductsPanel() {
	const phones = productLine?.phones ?? [];
	const [cart, setCart] = (0, import_react.useState)({});
	const [ready, setReady] = (0, import_react.useState)(false);
	const [phone, setPhone] = (0, import_react.useState)(null);
	const [searches, setSearches] = (0, import_react.useState)([]);
	const [query, setQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let local = {};
		try {
			const saved = sessionStorage.getItem(CART_KEY);
			if (saved) local = JSON.parse(saved);
		} catch {}
		loadShopData().then((data) => {
			const accountCart = data.cart ?? {};
			const next = data.phone && Object.keys(accountCart).length ? accountCart : local;
			setPhone(data.phone);
			setSearches(data.searches ?? []);
			setCart(next);
			if (data.phone && !Object.keys(accountCart).length && Object.keys(local).length) saveShopData({ data: {
				cart: local,
				searches: data.searches ?? []
			} });
		}).catch(() => setCart(local)).finally(() => setReady(true));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
		if (phone) saveShopData({ data: {
			cart,
			searches
		} });
	}, [
		cart,
		searches,
		ready,
		phone
	]);
	function setQty(name, qty) {
		setCart((current) => {
			const next = { ...current };
			if (qty < 1) delete next[name];
			else next[name] = qty;
			return next;
		});
	}
	function rememberSearch(value) {
		const term = value.trim();
		if (!phone || term.length < 2) return;
		setSearches((current) => [term, ...current.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 8));
	}
	const needle = query.trim().toLowerCase();
	const groups = PRODUCT_RANGE.groups.map((group) => ({
		...group,
		items: needle ? group.items.filter((item) => item.name.toLowerCase().includes(needle)) : group.items
	})).filter((group) => group.items.length > 0);
	const lines = Object.entries(cart).map(([name, qty]) => ({
		name,
		qty
	}));
	const count = lines.reduce((sum, line) => sum + line.qty, 0);
	const message = orderText(lines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 grid gap-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/photos/products/inchara-home-2.webp",
				alt: "Nirmata Groups, INCHARA Home Products, with the women who make them",
				width: 1100,
				height: 619,
				loading: "lazy",
				decoding: "async",
				className: "-mx-4 w-[calc(100%+2rem)] max-w-none border-y border-line sm:mx-0 sm:w-full sm:rounded-lg sm:border"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					PRODUCT_RANGE.background.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-muted first:mt-0",
						children: paragraph
					}, paragraph.slice(0, 24))),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-navy",
						children: "Add items and a quantity, then send the list on WhatsApp. Price is confirmed on that chat."
					}),
					phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Signed in as +91 ",
							phone,
							". Cart and searches are saved to this number."
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/login",
								className: "font-semibold text-navy",
								children: "Sign in with OTP"
							}),
							" ",
							"to keep your cart and search history."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "max-w-xl",
				onSubmit: (event) => {
					event.preventDefault();
					rememberSearch(query);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "product-search",
					className: "text-sm font-semibold text-navy",
					children: "Search products"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "product-search",
					value: query,
					onChange: (event) => setQuery(event.target.value),
					onBlur: () => rememberSearch(query),
					placeholder: "Turmeric, soap, plates",
					className: "mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm"
				})]
			}),
			phone && searches.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-navy",
				children: "Recent searches"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 flex flex-wrap gap-2",
				children: searches.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setQuery(term),
					className: "rounded-full border border-line bg-paper px-3 py-1 text-sm text-navy",
					children: term
				}) }, term))
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartBox, {
				phones,
				lines,
				message,
				count,
				onQty: setQty
			}),
			groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": `products-${group.title}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						id: `products-${group.title}`,
						className: "font-display text-2xl font-semibold text-navy",
						children: group.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-muted",
						children: group.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5",
						children: group.items.map((item) => {
							const qty = cart[item.name] ?? 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-col overflow-hidden rounded-md border border-line bg-paper [content-visibility:auto]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: item.image,
									alt: item.name,
									width: 200,
									height: 200,
									loading: "lazy",
									decoding: "async",
									fetchPriority: "low",
									className: "aspect-square w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 flex-col p-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold leading-snug text-navy",
											children: item.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs leading-snug text-muted",
											children: DETAILS[item.name] ?? item.note
										}),
										qty > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Reduce ${item.name}`,
													onClick: () => setQty(item.name, qty - 1),
													className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-lg font-semibold text-navy",
													children: "−"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "min-w-4 text-center text-sm font-semibold text-navy",
													children: qty
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Increase ${item.name}`,
													onClick: () => setQty(item.name, qty + 1),
													className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-lg font-semibold text-navy",
													children: "+"
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setQty(item.name, 1),
											className: "mt-2 inline-flex h-8 items-center self-start rounded-md bg-navy px-3 text-xs font-semibold text-on-navy",
											children: "Add"
										})
									]
								})]
							}, item.name);
						})
					})
				]
			}, group.title)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartBox, {
				phones,
				lines,
				message,
				count,
				onQty: setQty
			})
		]
	});
}
function CartBox({ phones, lines, message, count, onQty }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-md border border-line bg-card px-4 py-4 sm:px-5",
		"aria-label": "Shopping cart",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "font-display text-xl font-semibold text-navy",
				children: ["Cart", count > 0 ? ` · ${count}` : ""]
			}),
			lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "No items yet. Add a product and set the quantity."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold text-navy",
						children: line.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Reduce ${line.name}`,
								onClick: () => onQty(line.name, line.qty - 1),
								className: "inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-navy",
								children: "−"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-6 text-center text-sm font-semibold text-navy",
								children: ["Qty ", line.qty]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Increase ${line.name}`,
								onClick: () => onQty(line.name, line.qty + 1),
								className: "inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-navy",
								children: "+"
							})
						]
					})]
				}, line.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap",
				children: phones.map((phone) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: lines.length ? whatsappHref$1(phone.tel, message) : void 0,
					target: "_blank",
					rel: "noopener noreferrer",
					"aria-disabled": lines.length === 0,
					className: `inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-semibold ${lines.length ? "bg-navy text-on-navy" : "pointer-events-none bg-line text-muted"}`,
					children: ["WhatsApp list ", phone.display]
				}, phone.tel))
			})
		]
	});
}
function isStandalone() {
	const nav = navigator;
	return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}
function InstallApp() {
	const [prompt, setPrompt] = (0, import_react.useState)(null);
	const [ios, setIos] = (0, import_react.useState)(false);
	const [help, setHelp] = (0, import_react.useState)(false);
	const [hidden, setHidden] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => void 0);
		if (isStandalone()) return;
		const ua = navigator.userAgent;
		if (/iphone|ipad|ipod/i.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) {
			setIos(true);
			setHidden(false);
		}
		const onPrompt = (event) => {
			event.preventDefault();
			setPrompt(event);
			setHidden(false);
		};
		const onInstalled = () => setHidden(true);
		window.addEventListener("beforeinstallprompt", onPrompt);
		window.addEventListener("appinstalled", onInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", onPrompt);
			window.removeEventListener("appinstalled", onInstalled);
		};
	}, []);
	if (hidden) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative inline-flex",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy",
			onClick: async () => {
				if (prompt) {
					await prompt.prompt();
					if ((await prompt.userChoice).outcome === "accepted") setHidden(true);
					setPrompt(null);
					return;
				}
				setHelp((open) => !open);
			},
			children: "Install app"
		}), help ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			role: "dialog",
			"aria-label": "Install on iPhone",
			className: "absolute right-0 top-8 z-50 w-64 rounded-md bg-card p-3 text-left text-xs leading-relaxed text-navy shadow-lg ring-1 ring-line",
			children: [
				"In Safari, tap Share, then ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home Screen" }),
				"."
			]
		}) : null]
	});
}
function ShopAccount() {
	const [phone, setPhone] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getShopSession().then((session) => setPhone(session.phone)).catch(() => setPhone(null));
	}, []);
	if (!phone) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "/login",
		className: "font-semibold text-gold",
		children: "Sign in"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-semibold text-gold",
			children: ["+91 ", phone]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "font-semibold text-on-navy",
			onClick: () => {
				signOutShop().then(() => window.location.reload());
			},
			children: "Sign out"
		})]
	});
}
var touchVisitors = createServerFn({ method: "POST" }).validator((input) => {
	return { count: Boolean(input && typeof input === "object" && "count" in input && input.count) };
}).handler(createSsrRpc("d0d9544c5f4cc0e03dca39357b664af6461c0b45e3f153abba41cc7e5e378bbf"));
var STORAGE_KEY = "nirmata-enquiries";
var inputClass = "w-full rounded-md border border-line bg-card px-3 py-2.5 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-navy";
var RADIO = [
	{
		id: "kn",
		label: "Kannada",
		stream: "https://d3r9rhourdc02u.cloudfront.net/assets/radio/airbang01/air033_Auto.m3u8"
	},
	{
		id: "hi",
		label: "Hindi",
		stream: "https://d3r9rhourdc02u.cloudfront.net/assets/radio/airdelhi03/air003_Auto.m3u8"
	},
	{
		id: "en",
		label: "English",
		stream: "https://d3r9rhourdc02u.cloudfront.net/assets/radio/airdelhi01/air001_Auto.m3u8"
	}
];
function radioSrc(stream) {
	return `/api/radio?u=${encodeURIComponent(stream)}`;
}
function SiteRadio() {
	const audioRef = (0, import_react.useRef)(null);
	const hlsRef = (0, import_react.useRef)(null);
	const [stationId, setStationId] = (0, import_react.useState)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	function stop() {
		hlsRef.current?.destroy();
		hlsRef.current = null;
		const audio = audioRef.current;
		if (audio) {
			audio.pause();
			audio.removeAttribute("src");
			audio.load();
		}
		setStationId(null);
	}
	function play(next) {
		const audio = audioRef.current;
		if (!audio) return;
		setFailed(false);
		setStationId(next.id);
		hlsRef.current?.destroy();
		hlsRef.current = null;
		const src = radioSrc(next.stream);
		const start = () => {
			audio.play().catch(() => {
				setFailed(true);
				setStationId(null);
			});
		};
		if (audio.canPlayType("application/vnd.apple.mpegurl")) {
			audio.src = src;
			start();
			return;
		}
		if (!Hls.isSupported()) {
			setFailed(true);
			setStationId(null);
			return;
		}
		const hls = new Hls({ enableWorker: true });
		hlsRef.current = hls;
		hls.loadSource(src);
		hls.attachMedia(audio);
		hls.on(Hls.Events.ERROR, (_event, data) => {
			if (data.fatal) {
				setFailed(true);
				setStationId(null);
			}
		});
		hls.on(Hls.Events.MANIFEST_PARSED, start);
	}
	(0, import_react.useEffect)(() => () => hlsRef.current?.destroy(), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				preload: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex rounded-md border border-line bg-paper p-0.5",
				role: "tablist",
				"aria-label": "All India Radio",
				children: RADIO.map((item) => {
					const on = stationId === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": on,
						"aria-label": on ? `Stop AIR ${item.label}` : `Play AIR ${item.label}`,
						onClick: () => on ? stop() : play(item),
						className: `min-w-[3.35rem] rounded px-1.5 py-1 text-center leading-none transition ${on ? "bg-navy text-on-navy" : "text-navy hover:bg-card"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `block text-[9px] font-semibold uppercase tracking-[0.16em] ${on ? "text-gold" : "text-gold-ink"}`,
							children: "AIR"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-0.5 flex items-center justify-center gap-1 text-[11px] font-semibold",
							children: [on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-1.5 w-1.5 rounded-full bg-gold",
								"aria-hidden": "true"
							}) : null, item.label]
						})]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				role: "status",
				children: failed ? "Radio is unavailable. Try again." : ""
			})
		]
	});
}
function whatsappHref(tel, text) {
	return `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
function WhatsAppIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.55-1.17-2.96s.74-2.1 1-2.39c.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.28.29-.12.56.16.27.72 1.18 1.54 1.91 1.06.94 1.95 1.23 2.22 1.37.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.54.73 1.8.86.27.13.44.2.51.31.06.11.06.64-.18 1.32Z"
		})
	});
}
function HomePage({ section }) {
	const [service, setService] = (0, import_react.useState)((DESKS.find((item) => item.id === section) ?? DESKS[0]).items[0].title);
	const [client, setClient] = (0, import_react.useState)(DEPARTMENTS[2].title);
	const [name, setName] = (0, import_react.useState)("");
	const [organisation, setOrganisation] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [messageTouched, setMessageTouched] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [saved, setSaved] = (0, import_react.useState)(null);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [visitors, setVisitors] = (0, import_react.useState)(5e3);
	(0, import_react.useEffect)(() => {
		const key = "nirmata-visit";
		const seen = sessionStorage.getItem(key);
		if (!seen) sessionStorage.setItem(key, "1");
		touchVisitors({ data: { count: !seen } }).then(setVisitors).catch(() => setVisitors(5e3));
	}, []);
	const desk = DESKS.find((item) => item.id === section) ?? DESKS[0];
	const showingTools = section === "tools";
	const showingProducts = section === "products";
	const composed = (0, import_react.useMemo)(() => `We request a proposal for ${service}, under ${desk.label}, for ${client}. Please share your approach and indicative programme.`, [
		service,
		desk.label,
		client
	]);
	(0, import_react.useEffect)(() => {
		if (!messageTouched) setMessage(composed);
	}, [composed, messageTouched]);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) return;
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed)) setHistory(parsed.slice(0, 5));
		} catch {}
	}, []);
	function chooseService(title) {
		setService(title);
		setSaved(null);
	}
	function validate() {
		const next = {};
		if (name.trim().length < 2) next.name = "Enter the contact name.";
		if (phone.replace(/\D/g, "").length < 10) next.phone = "Enter a 10-digit mobile number.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email.";
		if (message.trim().length < 12) next.message = "Add a short note about the work.";
		setErrors(next);
		return Object.keys(next).length === 0;
	}
	function mailtoFor(payload) {
		const subject = `Project enquiry — ${payload.service}`;
		const body = [
			payload.message,
			"",
			`Name: ${payload.name}`,
			`Organisation: ${payload.organisation || "—"}`,
			`Phone: ${payload.phone}`,
			`Email: ${payload.email}`,
			`Client / sector: ${payload.client}`,
			`Scope: ${payload.service}`,
			`Desk: ${payload.model}`
		].join("\n");
		return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	}
	function whatsappFor(payload) {
		const legal = payload.model.startsWith("Legal");
		return whatsappHref(PHONE_LINES.find((item) => legal ? item.title.startsWith("Legal") : item.title.startsWith("Construction"))?.phones[0].tel ?? PHONE_LINES[0].phones[0].tel, [
			`Hello Nirmata Group, enquiry ${payload.id}.`,
			payload.message,
			`Name: ${payload.name}`,
			`Organisation: ${payload.organisation || "—"}`,
			`Phone: ${payload.phone}`,
			`Email: ${payload.email}`,
			`Client: ${payload.client}`,
			`Scope: ${payload.service}`,
			`Desk: ${payload.model}`
		].join("\n"));
	}
	function onSubmit(event) {
		event.preventDefault();
		if (!validate()) return;
		const entry = {
			id: `NG-${Date.now().toString(36).toUpperCase()}`,
			name: name.trim(),
			organisation: organisation.trim(),
			phone: phone.trim(),
			email: email.trim(),
			client,
			service,
			model: desk.label,
			message: message.trim(),
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		const next = [entry, ...history].slice(0, 5);
		setHistory(next);
		setSaved(entry);
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		} catch {}
	}
	function resetForm() {
		setSaved(null);
		setName("");
		setOrganisation("");
		setPhone("");
		setEmail("");
		setMessageTouched(false);
		setMessage(composed);
		setErrors({});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-line/80 bg-card/95 backdrop-blur-md",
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
							className: "mx-auto flex max-w-6xl overflow-x-auto sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/",
									"aria-current": section ? void 0 : "page",
									className: `flex shrink-0 items-center justify-center whitespace-nowrap border-t px-3 py-3 text-center text-xs font-semibold leading-tight transition sm:shrink sm:whitespace-normal sm:px-2 sm:text-sm ${section ? "border-line text-navy hover:bg-paper" : "border-gold bg-navy text-on-navy"}`,
									children: "Home"
								}),
								NAV.map((item) => {
									const active = section === item.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: item.href,
										"aria-current": active ? "page" : void 0,
										className: `flex shrink-0 items-center justify-center whitespace-nowrap border-t px-3 py-3 text-center text-xs font-semibold leading-tight transition sm:shrink sm:whitespace-normal sm:px-2 sm:text-sm ${active ? "border-gold bg-navy text-on-navy" : "border-line text-navy hover:bg-paper"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sm:hidden",
											children: item.short
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: item.label
										})]
									}, item.id);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/infrasuite",
									className: "flex shrink-0 items-center justify-center whitespace-nowrap border-t border-line px-3 py-3 text-center text-xs font-semibold leading-tight text-navy transition hover:bg-paper sm:shrink sm:whitespace-normal sm:px-2 sm:text-sm",
									children: "InfraSuite"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main",
				children: [
					section ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "top",
						className: "relative overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl items-center gap-8 px-4 pb-10 pt-8 lg:grid-cols-2 lg:gap-10 lg:pb-16 lg:pt-16",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-gold" }), "Belagavi · Construction & consultancy"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-xs font-semibold uppercase tracking-widest text-navy",
									children: "Engineer · Build · Consult · Develop"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "mt-3 font-display text-3xl font-semibold leading-tight text-navy sm:text-5xl lg:text-6xl",
									children: [
										"A trusted partner for",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gold-ink",
											children: "infrastructure & construction"
										}),
										" solutions"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 max-w-xl text-lg leading-relaxed text-muted",
									children: "End-to-end engineering, construction and advisory services for government, institutional and private projects."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-7 flex flex-col gap-3 sm:flex-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "/#contact",
										className: "inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-on-navy transition hover:bg-navy-deep",
										children: ["Request a proposal", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/construction",
										className: "inline-flex items-center justify-center rounded-md border border-navy/20 bg-card px-5 py-3 text-sm font-semibold text-navy transition hover:border-navy/50",
										children: "Construction services"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6",
									children: DESKS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `/${item.id}`,
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs uppercase tracking-wide text-muted",
											children: item.short
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block font-display text-2xl font-semibold text-navy",
											children: item.items.length
										})]
									}, item.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-6 text-sm text-muted",
									children: "Departments we work with"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 flex flex-wrap gap-2",
									children: DEPARTMENTS.map((dept) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "rounded-full bg-card px-3 py-1 text-sm font-medium text-navy ring-1 ring-line",
										children: dept.title
									}, dept.title))
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
								className: "relative",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "overflow-hidden rounded-lg border border-line bg-navy shadow-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/photos/display/hero-site.webp",
										alt: "Nirmata Group engineer, contractor and workers on a building site",
										width: 960,
										height: 540,
										fetchPriority: "high",
										decoding: "async",
										className: "aspect-video w-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
										className: "flex items-center justify-between gap-4 bg-navy px-4 py-3 text-sm text-on-navy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Execution for government, institutional and private works." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden shrink-0 font-semibold text-gold sm:inline",
											children: ["GST ", GST]
										})]
									})]
								})
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "about",
						className: "mx-auto max-w-6xl px-4 py-10 sm:py-16 lg:py-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
								children: "About us"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 max-w-3xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl",
								children: ABOUT_CLOSE
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 max-w-3xl space-y-4",
								children: ABOUT_PARAS.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base leading-relaxed text-muted",
									children: paragraph
								}, paragraph.slice(0, 24)))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-10 grid gap-4 md:grid-cols-3",
								children: ABOUT_ROLES.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "overflow-hidden rounded-lg border border-line bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: role.image,
										alt: role.alt,
										width: 1200,
										height: 1600,
										loading: "lazy",
										decoding: "async",
										className: "h-auto w-full object-contain md:h-96 md:object-cover md:object-top"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl font-semibold text-navy",
											children: role.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 leading-relaxed text-muted",
											children: role.text
										})]
									})]
								}, role.title))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-lg border border-line bg-card p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
												className: "h-5 w-5",
												"aria-hidden": "true"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 font-display text-xl font-semibold text-navy",
											children: "Vision"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 leading-relaxed text-muted",
											children: VISION
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-lg border border-line bg-card p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {
												className: "h-5 w-5",
												"aria-hidden": "true"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 font-display text-xl font-semibold text-navy",
											children: "Mission"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 leading-relaxed text-muted",
											children: MISSION
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-12",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
										children: "History"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 font-display text-3xl font-semibold text-navy",
										children: "How the practice is put together"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
										className: "mt-6 grid gap-4 md:grid-cols-2",
										children: HISTORY.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "rounded-lg border border-line bg-card p-5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
													children: String(index + 1).padStart(2, "0")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "mt-1 font-display text-xl font-semibold text-navy",
													children: item.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 leading-relaxed text-muted",
													children: item.text
												})
											]
										}, item.title))
									})
								]
							})
						]
					})] }),
					section ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "services",
						className: "border-b border-line bg-card",
						"aria-labelledby": "desk-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-6xl px-4 py-10 sm:py-16 lg:py-20",
							children: [
								showingProducts ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/brand/inchara-mark.webp",
										alt: "Five women of Inchara",
										width: 512,
										height: 512,
										className: "h-20 w-20 shrink-0 rounded-full border border-line object-cover sm:h-24 sm:w-24"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "desk-heading",
										className: "font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl",
										children: "Inchara Organic Home Products"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm font-semibold uppercase tracking-widest text-gold-ink",
										children: "By Nirmata Group"
									})] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
										children: showingTools ? "Tools" : desk.short
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "desk-heading",
										className: "mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl",
										children: showingTools ? "Engineering Tools" : desk.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 max-w-2xl text-muted",
										children: showingTools ? "Tap a tool. It opens in its own window." : desk.lead
									})
								] }),
								!showingProducts && !showingTools ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-8",
									children: ABOUT_ROLES.filter((role) => desk.id === "engineering" ? role.title === "Engineers" : desk.id === "construction" ? role.title === "Contractors" : role.title === "Legal advisors").map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "overflow-hidden rounded-lg border border-line bg-paper",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: role.image,
											alt: role.alt,
											width: 1200,
											height: 800,
											loading: "eager",
											decoding: "async",
											className: "h-auto max-h-[32rem] w-full object-cover object-top"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-lg font-semibold text-navy",
												children: role.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm leading-relaxed text-muted",
												children: role.text
											})]
										})]
									}, role.title))
								}) : null,
								showingProducts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductsPanel, {}) : showingTools ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EngineeringTools, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
									children: desk.items.map((item, index) => {
										const active = service === item.title;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "overflow-hidden rounded-lg border border-line bg-paper",
											children: [item.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.image,
												alt: "",
												width: 960,
												height: 640,
												loading: "lazy",
												decoding: "async",
												className: "h-44 w-full object-cover"
											}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
														children: String(index + 1).padStart(2, "0")
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "mt-1 font-display text-lg font-semibold text-navy",
														children: item.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-sm leading-relaxed text-muted",
														children: item.summary
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														"aria-pressed": active,
														onClick: () => chooseService(item.title),
														className: `mt-4 inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${active ? "bg-gold text-navy" : "bg-card text-navy ring-1 ring-line"}`,
														children: [active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : null, active ? "In your brief" : "Add to brief"]
													})
												]
											})]
										}, item.title);
									})
								}),
								desk.id === "construction" && !showingTools && !showingProducts ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-12",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl font-semibold text-navy",
										children: "How the work is engaged"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
										children: MODELS.map((model) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "overflow-hidden rounded-lg border border-line bg-paper",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: model.image,
												alt: "",
												width: 960,
												height: 640,
												loading: "lazy",
												decoding: "async",
												className: "h-44 w-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => chooseService(model.title),
												className: `w-full px-4 py-3 text-left text-sm font-semibold ${service === model.title ? "bg-navy text-on-navy" : "text-navy"}`,
												children: model.title
											})]
										}, model.title))
									})]
								}) : null,
								showingTools ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-navy",
										children: showingProducts ? "Product enquiries" : desk.id === "legal" ? "Legal consultancy services" : "Construction related queries"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap",
										children: (showingProducts ? PHONE_LINES.find((line) => line.title.startsWith("INCHARA"))?.phones : PHONE_LINES.find((line) => desk.id === "legal" ? line.title.startsWith("Legal") : line.title.startsWith("Construction"))?.phones)?.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: whatsappHref(item.tel, showingProducts ? "Hello Nirmata Group, please share the price of the INCHARA Home Products." : `${PHONE_LINES.find((line) => desk.id === "legal" ? line.title.startsWith("Legal") : line.title.startsWith("Construction"))?.prompt} Service: ${service}.`),
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex min-h-11 items-center gap-2 rounded-md bg-navy px-3 text-sm font-semibold text-on-navy",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-4 w-4" }),
												"WhatsApp ",
												item.display
											]
										}) }, item.tel))
									})]
								})
							]
						})
					}) : null,
					section ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							id: "why",
							className: "mx-auto max-w-6xl px-4 py-10 sm:py-16 lg:py-20",
							"aria-labelledby": "why-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "why-heading",
								className: "font-display text-3xl font-semibold text-navy sm:text-4xl",
								children: "Why choose Nirmata Group"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
								children: REASONS.map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-lg border border-line bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(reason.icon, {
											className: "h-5 w-5",
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 font-display text-lg font-semibold text-navy",
										children: reason.title
									})]
								}, reason.title))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							"aria-label": "Selected works",
							className: "bg-navy-deep",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-6xl px-4 py-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-widest text-gold",
									children: "Selected works"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 grid grid-cols-2 gap-3 md:grid-cols-5",
									children: GALLERY.map((shot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "overflow-hidden rounded-md",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: shot.src,
											alt: shot.label,
											width: 960,
											height: 640,
											loading: "lazy",
											decoding: "async",
											className: "h-36 w-full object-cover md:h-44"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "bg-navy px-2 py-2 text-xs font-semibold text-on-navy",
											children: shot.label
										})]
									}, shot.label))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							id: "contact",
							className: "mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:py-16 lg:grid-cols-5 lg:py-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
										children: "Contact"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-2 font-display text-3xl font-semibold text-navy",
										children: "Managing partners"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-muted",
										children: "Message the right desk on WhatsApp, or call. The form below can open a chat with your brief."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 space-y-5 text-sm",
										children: [
											PHONE_LINES.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xs font-semibold uppercase tracking-widest text-gold-ink",
												children: line.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-2 space-y-3",
												children: line.phones.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold",
															children: index + 1
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "min-w-40 font-semibold text-navy",
															children: item.display
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
															href: whatsappHref(item.tel, line.prompt),
															target: "_blank",
															rel: "noopener noreferrer",
															className: "inline-flex min-h-11 items-center gap-2 rounded-md bg-navy px-3 text-sm font-semibold text-on-navy",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-4 w-4" }), "WhatsApp"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
															href: `tel:${item.tel}`,
															className: "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-navy ring-1 ring-line",
															children: "Call"
														})
													]
												}, item.tel))
											})] }, line.title)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `mailto:${EMAIL}`,
												className: "inline-flex min-h-11 items-center gap-3 font-semibold text-navy",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" })
												}), EMAIL]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-gold",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "pt-2 leading-relaxed text-muted",
													children: ADDRESS
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-6 text-sm text-muted",
										children: [
											"GST ",
											GST,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mx-2 text-line",
												children: "|"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: WEB_HREF,
												className: "font-semibold text-navy",
												children: WEB
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-line bg-card p-5 sm:p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-muted",
											children: [
												"Current brief: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-navy",
													children: service
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mx-1.5 text-line",
													children: "·"
												}),
												desk.label,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mx-1.5 text-line",
													children: "·"
												}),
												client
											]
										}),
										saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-5",
											role: "status",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-display text-2xl font-semibold text-navy",
													children: "Enquiry noted"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-2 text-muted",
													children: [
														"Reference ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-ink",
															children: saved.id
														}),
														" is saved on this device. Send it on WhatsApp so the partners receive it."
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-5 flex flex-col gap-3 sm:flex-row",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
															href: whatsappFor(saved),
															target: "_blank",
															rel: "noopener noreferrer",
															className: "inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-3 text-sm font-semibold text-on-navy",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-4 w-4" }), "Send on WhatsApp"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
															href: mailtoFor(saved),
															className: "inline-flex items-center justify-center rounded-md border border-line px-4 py-3 text-sm font-semibold text-navy",
															children: "Email this enquiry"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: resetForm,
															className: "inline-flex items-center justify-center rounded-md border border-line px-4 py-3 text-sm font-semibold text-navy",
															children: "Write another"
														})
													]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											className: "mt-5 space-y-4",
											onSubmit,
											noValidate: true,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid gap-4 sm:grid-cols-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block text-sm font-semibold text-navy",
															children: [
																"Name",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	className: `${inputClass} mt-1.5`,
																	value: name,
																	onChange: (event) => setName(event.target.value),
																	autoComplete: "name",
																	required: true
																}),
																errors.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "mt-1 block text-xs font-medium text-mark",
																	children: errors.name
																}) : null
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block text-sm font-semibold text-navy",
															children: ["Organisation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																className: `${inputClass} mt-1.5`,
																value: organisation,
																onChange: (event) => setOrganisation(event.target.value),
																autoComplete: "organization"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block text-sm font-semibold text-navy",
															children: [
																"Phone",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	className: `${inputClass} mt-1.5`,
																	value: phone,
																	onChange: (event) => setPhone(event.target.value),
																	inputMode: "tel",
																	autoComplete: "tel",
																	required: true
																}),
																errors.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "mt-1 block text-xs font-medium text-mark",
																	children: errors.phone
																}) : null
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block text-sm font-semibold text-navy",
															children: [
																"Email",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	className: `${inputClass} mt-1.5`,
																	type: "email",
																	value: email,
																	onChange: (event) => setEmail(event.target.value),
																	autoComplete: "email",
																	required: true
																}),
																errors.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "mt-1 block text-xs font-medium text-mark",
																	children: errors.email
																}) : null
															]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-sm font-semibold text-navy",
													children: [
														"Project note",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
															className: `${inputClass} mt-1.5 min-h-32 resize-y`,
															value: message,
															onChange: (event) => {
																setMessageTouched(true);
																setMessage(event.target.value);
															},
															required: true
														}),
														errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1 block text-xs font-medium text-mark",
															children: errors.message
														}) : null
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													className: "inline-flex w-full items-center justify-center rounded-md bg-navy px-4 py-3 text-sm font-semibold text-on-navy sm:w-auto",
													children: "Save & prepare email"
												})
											]
										}),
										history.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-6 border-t border-line pt-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-semibold text-navy",
												children: "Saved on this device"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-2 space-y-2",
												children: history.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "text-sm text-muted",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-ink",
															children: item.id
														}),
														" · ",
														item.service,
														" · ",
														item.name
													]
												}, item.id))
											})]
										}) : null
									]
								})
							})]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-navy text-on-navy",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md bg-card p-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { compact: true })
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-on-navy/80",
						children: "Nirmata Group · Engineers & Contractors for Construction & Consultancy · Belagavi"
					})]
				})
			})
		]
	});
}
//#endregion
export { SignedIn as a, touchVisitors as c, ShopAccount as i, InstallApp as n, SiteRadio as o, NAV as r, UserButton as s, HomePage as t };
