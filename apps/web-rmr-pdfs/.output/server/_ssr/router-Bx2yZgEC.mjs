import { o as __toESM } from "../_runtime.mjs";
import { A as DialogPopup, B as require_react, C as TooltipPortal, D as DialogTitle, F as Button, I as mergeProps, M as DialogClose, N as DialogBackdrop, O as DialogRoot, P as useRender, S as TooltipPositioner, T as TooltipRoot, b as TooltipArrow, j as DialogDescription, k as DialogPortal, w as TooltipTrigger$1, x as TooltipPopup, y as TooltipProvider$1, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { C as useRouter, S as useMatch, X as redirect, Z as rootRouteId, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, h as useMatchRoute, m as createRouter, v as createFileRoute, w as ErrorComponent, x as useNavigate, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as getServerFnById, n as createServerFn, o as getRequestHeaders, r as TSS_SERVER_FUNCTION, t as createMiddleware } from "./ssr.mjs";
import { n as getUserFromRequest } from "./sessions-CfCI6-vS.mjs";
import { t as createDbService } from "./dbService-Bugy5AZg.mjs";
import { n as require_dayjs_min, t as require_customParseFormat } from "../_libs/dayjs.mjs";
import { u as toLocalISOStringWithOffset } from "./pdfPaths-Caaon_X0.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as convertDateToFormattedString } from "./formatDate-BOZit2zY.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as TanStackRouterDevtools } from "../_libs/@tanstack/react-router-devtools+[...].mjs";
import { d as FileText, l as List, n as Upload, s as LogOut, t as X } from "../_libs/lucide-react.mjs";
import { a as objectType, r as enumType, t as coerce } from "../_libs/zod.mjs";
import { a as map, c as from, i as endWith, n as startWith, r as pairwise, s as first, t as takeLast } from "../_libs/ix.mjs";
import { n as require_js, t as require_pdfmake } from "../_libs/pdfmake+sax+xmldoc.mjs";
import path from "node:path";
//#region node_modules/.nitro/vite/services/ssr/assets/createSsrRpc-BB_54NX-.js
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
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/button-SLKkt5n-.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/80",
			outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
			ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
			destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
			lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-8",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
			"icon-lg": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button$1({ className, variant = "default", size = "default", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		"data-slot": "button",
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/messprotokolle-18sTDOC_.js
var fetchMessungenServerFn = createServerFn().middleware([authMiddleware]).validator(({ messtyp, messstelle }) => ({
	messtyp,
	messstelle
})).handler(createSsrRpc("893c5b50d3571cb431f4d51e53dbbe5d8ac32878c4dca29bce5a0a5d3a510f98"));
var fetchProtokolleMessstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator(({ messtyp, region }) => ({
	messtyp,
	region
})).handler(createSsrRpc("e74ba350e10e6b6685e94da9c262b9909a0ceca069cffe2f024c504d0c7672e6"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/posts-Ck00PZKO.js
var fetchPost = createServerFn({ method: "POST" }).validator((d) => d).handler(createSsrRpc("0029094260fc8f554fa3ac223696de0e9591567ec6420250e896c91244c812c5"));
createServerFn().handler(createSsrRpc("cbb8ca69048418e62742f2c511faa56326b80ace384144a35bb3e0bf5e8124be"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-Bx2yZgEC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min());
var import_customParseFormat = /* @__PURE__ */ __toESM(require_customParseFormat());
var import_js = /* @__PURE__ */ __toESM(require_js());
var import_pdfmake = /* @__PURE__ */ __toESM(require_pdfmake());
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function DefaultCatchBoundary({ error }) {
	const router = useRouter();
	const isRoot = useMatch({
		strict: false,
		select: (state) => state.id === rootRouteId
	});
	console.error("DefaultCatchBoundary Error:", error);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 flex-1 p-4 flex flex-col items-center justify-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorComponent, { error }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2 items-center flex-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					router.invalidate();
				},
				className: "px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold",
				children: "Try Again"
			}), isRoot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/messprotokolle/",
				className: "px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold",
				children: "Home"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/messprotokolle/",
				className: "px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold",
				onClick: (e) => {
					e.preventDefault();
					window.history.back();
				},
				children: "Go Back"
			})]
		})]
	});
}
/** biome-ignore-all lint/a11y/useButtonType: lint/a11y/useButtonType */
function NotFound({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2 p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-gray-600 dark:text-gray-400",
			children: children || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The page you are looking for does not exist." })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 flex-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => window.history.back(),
				className: "bg-emerald-500 text-white px-2 py-1 rounded-sm uppercase font-black text-sm",
				children: "Go back"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/messprotokolle/",
				className: "bg-cyan-600 text-white px-2 py-1 rounded-sm uppercase font-black text-sm",
				children: "Start Over"
			})]
		})]
	});
}
var fetchUserFn = createServerFn({ method: "GET" }).handler(createSsrRpc("93d55808db40eda17f443cf8d3a1ac42f2073d24211d4abf1d377fe345654664"));
var loginFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("788da3f4833432b98f208be342aa22a4e83dce996a289f260d4b0fc1bf6e00fc"));
var logoutFn = createServerFn({ method: "POST" }).handler(createSsrRpc("acb3cd4c3bf1a565f41162dba7641c0e3b32102c069305ae7307c1980b792030"));
var logo_rmr_neu_default = "/assets/logo-rmr-neu-mxvYLbeu.jpg";
function Sheet({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogRoot, {
		"data-slot": "sheet",
		...props
	});
}
function SheetPortal({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPortal, {
		"data-slot": "sheet-portal",
		...props
	});
}
function SheetOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogBackdrop, {
		"data-slot": "sheet-overlay",
		className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className),
		...props
	});
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPopup, {
		"data-slot": "sheet-content",
		"data-side": side,
		className: cn("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className),
		...props,
		children: [children, showCloseButton && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
			"data-slot": "sheet-close",
			render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
				variant: "ghost",
				className: "absolute top-3 right-3",
				size: "icon-sm"
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function SheetHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sheet-header",
		className: cn("flex flex-col gap-0.5 p-4", className),
		...props
	});
}
function SheetTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
		"data-slot": "sheet-title",
		className: cn("cn-font-heading text-base font-medium text-foreground", className),
		...props
	});
}
function SheetDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
		"data-slot": "sheet-description",
		className: cn("text-sm text-muted-foreground", className),
		...props
	});
}
function TooltipProvider({ delay = 0, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider$1, {
		"data-slot": "tooltip-provider",
		delay,
		...props
	});
}
function Tooltip$1({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipRoot, {
		"data-slot": "tooltip",
		...props
	});
}
function TooltipTrigger({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger$1, {
		"data-slot": "tooltip-trigger",
		...props
	});
}
function TooltipContent({ className, side = "top", sideOffset = 4, align = "center", alignOffset = 0, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPositioner, {
		align,
		alignOffset,
		side,
		sideOffset,
		className: "isolate z-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipPopup, {
			"data-slot": "tooltip-content",
			className: cn("z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props,
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipArrow, { className: "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" })]
		})
	}) });
}
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = import_react.useState(void 0);
	import_react.useEffect(() => {
		const mql = window.matchMedia(`(max-width: 767px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 604800;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = import_react.createContext(null);
function useSidebar() {
	const context = import_react.useContext(SidebarContext);
	if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
	return context;
}
function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }) {
	const isMobile = useIsMobile();
	const [openMobile, setOpenMobile] = import_react.useState(false);
	const [_open, _setOpen] = import_react.useState(defaultOpen);
	const open = openProp ?? _open;
	const setOpen = import_react.useCallback((value) => {
		const openState = typeof value === "function" ? value(open) : value;
		if (setOpenProp) setOpenProp(openState);
		else _setOpen(openState);
		document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
	}, [setOpenProp, open]);
	const toggleSidebar = import_react.useCallback(() => {
		return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
	}, [isMobile, setOpen]);
	import_react.useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				toggleSidebar();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [toggleSidebar]);
	const state = open ? "expanded" : "collapsed";
	const contextValue = import_react.useMemo(() => ({
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	}), [
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		toggleSidebar
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-slot": "sidebar-wrapper",
			style: {
				"--sidebar-width": SIDEBAR_WIDTH,
				"--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
				...style
			},
			className: cn("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar", className),
			...props,
			children
		})
	});
}
function Sidebar({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, dir, ...props }) {
	const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
	if (collapsible === "none") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sidebar",
		className: cn("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground text-[17px]", className),
		...props,
		children
	});
	if (isMobile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: openMobile,
		onOpenChange: setOpenMobile,
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			dir,
			"data-sidebar": "sidebar",
			"data-slot": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground text-[17px] [&>button]:hidden",
			style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE },
			side,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Sidebar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full w-full flex-col",
				children
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group peer hidden text-sidebar-foreground text-[17px] md:block",
		"data-state": state,
		"data-collapsible": state === "collapsed" ? collapsible : "",
		"data-variant": variant,
		"data-side": side,
		"data-slot": "sidebar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-slot": "sidebar-gap",
			className: cn("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-slot": "sidebar-container",
			"data-side": side,
			className: cn("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex", variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", className),
			...props,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar-inner",
				className: "flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border",
				children
			})
		})]
	});
}
function SidebarHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sidebar-header",
		"data-sidebar": "header",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
}
function SidebarFooter({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sidebar-footer",
		"data-sidebar": "footer",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
}
function SidebarContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sidebar-content",
		"data-sidebar": "content",
		className: cn("no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className),
		...props
	});
}
function SidebarGroup({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sidebar-group",
		"data-sidebar": "group",
		className: cn("relative flex w-full min-w-0 flex-col p-2", className),
		...props
	});
}
function SidebarGroupLabel({ className, render, ...props }) {
	return useRender({
		defaultTagName: "div",
		props: mergeProps({ className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-[17px] font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", className) }, props),
		render,
		state: {
			slot: "sidebar-group-label",
			sidebar: "group-label"
		}
	});
}
function SidebarGroupContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sidebar-group-content",
		"data-sidebar": "group-content",
		className: cn("w-full text-[17px]", className),
		...props
	});
}
function SidebarMenu({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		"data-slot": "sidebar-menu",
		"data-sidebar": "menu",
		className: cn("flex w-full min-w-0 flex-col gap-0", className),
		...props
	});
}
function SidebarMenuItem({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		"data-slot": "sidebar-menu-item",
		"data-sidebar": "menu-item",
		className: cn("group/menu-item relative", className),
		...props
	});
}
var sidebarMenuButtonVariants = cva("peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-[17px] whitespace-nowrap ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]"
		},
		size: {
			default: "h-8 text-[17px]",
			sm: "h-7 text-[17px]",
			lg: "h-12 text-[17px] group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function SidebarMenuButton({ render, isActive = false, variant = "default", size = "default", tooltip, className, ...props }) {
	const { isMobile, state } = useSidebar();
	const comp = useRender({
		defaultTagName: "button",
		props: mergeProps({ className: cn(sidebarMenuButtonVariants({
			variant,
			size
		}), className) }, props),
		render: !tooltip ? render : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, { render }),
		state: {
			slot: "sidebar-menu-button",
			sidebar: "menu-button",
			size,
			active: isActive
		}
	});
	if (!tooltip) return comp;
	if (typeof tooltip === "string") tooltip = { children: tooltip };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [comp, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
		side: "right",
		align: "center",
		hidden: state !== "collapsed" || isMobile,
		...tooltip
	})] });
}
var items = [
	{
		title: "Messprotokolle",
		url: "/messprotokolle/",
		icon: FileText
	},
	{
		title: "Listen Messwerte",
		url: "/listen-messwerte",
		icon: List
	},
	{
		title: "Listen Nullwerte",
		url: "/listen-nullwerte",
		icon: List
	},
	{
		title: "Messkofferdaten",
		url: "/messkoffer",
		icon: Upload
	}
];
function AppSidebar() {
	const navigate = useNavigate();
	const handleLogout = async () => {
		await logoutFn();
		await navigate({ to: "/login" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sidebar, {
		className: "font-narrow",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-left p-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: logo_rmr_neu_default,
					alt: "RMR Logo",
					className: "h-auto w-full"
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupLabel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "DMS-SDM-Datenbank" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarMenuButton, {
				render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.url,
					activeProps: { className: "font-bold" }
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
			}) }, item.title)) }) })] }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarMenuButton, {
				onClick: handleLogout,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Abmelden" })]
			}) }) }) })
		]
	});
}
var app_default = "/assets/app-CKKluzDy.css";
var queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 3e5 } } });
var seo = ({ title, description, keywords, image }) => {
	return [
		{ title },
		{
			name: "description",
			content: description
		},
		{
			name: "keywords",
			content: keywords
		},
		{
			name: "twitter:title",
			content: title
		},
		{
			name: "twitter:description",
			content: description
		},
		{
			name: "twitter:creator",
			content: "@tannerlinsley"
		},
		{
			name: "twitter:site",
			content: "@tannerlinsley"
		},
		{
			name: "og:type",
			content: "website"
		},
		{
			name: "og:title",
			content: title
		},
		{
			name: "og:description",
			content: description
		},
		...image ? [
			{
				name: "twitter:image",
				content: image
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "og:image",
				content: image
			}
		] : []
	];
};
var Route$24 = createRootRoute({
	context: () => ({ queryClient }),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			...seo({
				title: "RMR GmbH | DMS SDM PDFs",
				description: "RMR GmbH | DMS SDM PDFs"
			})
		],
		links: [
			{
				rel: "stylesheet",
				href: app_default
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32x32.png"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "16x16",
				href: "/favicon-16x16.png"
			},
			{
				rel: "manifest",
				href: "/site.webmanifest",
				color: "#fffff"
			},
			{
				rel: "icon",
				href: "/favicon.ico"
			}
		],
		scripts: [{
			src: "/customScript.js",
			type: "text/javascript"
		}]
	}),
	errorComponent: DefaultCatchBoundary,
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {}),
	shellComponent: RootDocument
});
function RootDocument({ children }) {
	if (useMatchRoute()({ to: "/login" })) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "de",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
			title: "RMR PDFs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
				client: queryClient,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, { children })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TanStackRouterDevtools, { position: "bottom-right" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "de",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
			title: "RMR PDFs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
				client: queryClient,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarProvider, {
					style: {
						"--sidebar-width": "15rem",
						"--sidebar-width-mobile": "15rem"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-1 flex-col gap-4 p-4",
							children
						})
					})]
				}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TanStackRouterDevtools, { position: "bottom-right" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var Route$23 = createFileRoute("/")({ beforeLoad: () => {
	throw redirect({
		to: "/messprotokolle",
		replace: true
	});
} });
var $$splitComponentImporter$16 = () => import("../_authenticated-Dv8n4IVq.mjs");
var Route$22 = createFileRoute("/_authenticated")({
	beforeLoad: async ({ location }) => {
		if (location.pathname === "/login") return;
		const user = await fetchUserFn();
		console.log("user from session:", user, "location.pathname:", location.pathname);
		if (!user) throw redirect({
			to: "/login",
			search: { redirect: location.href },
			reloadDocument: true
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("../_pathlessLayout-CCpPI-0n.mjs");
var Route$21 = createFileRoute("/_pathlessLayout")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var Route$20 = createFileRoute("/customScript.js")({ server: { handlers: { GET: () => {
	return new Response("console.log(\"Hello from customScript.js!\")", { headers: { "Content-Type": "application/javascript" } });
} } } });
var $$splitComponentImporter$14 = () => import("./deferred-CoGxzgP_.mjs");
var personServerFn = createServerFn({ method: "GET" }).validator((d) => d).handler(createSsrRpc("f76e8f8721c12c8547a3ced6a10916f5b5076c1a10dcbeaa607360ce419d0a48"));
var slowServerFn = createServerFn({ method: "GET" }).validator((d) => d).handler(createSsrRpc("fc3988c64f434639dfd4eab3f926b87ee39cc0c14f65b4d0e852c7fd73279a3b"));
var Route$19 = createFileRoute("/deferred")({
	loader: async () => {
		return {
			deferredStuff: new Promise((r) => setTimeout(() => r("Hello deferred!"), 2e3)),
			deferredPerson: slowServerFn({ data: "Tanner Linsley" }),
			person: await personServerFn({ data: "John Doe" })
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./login-DtUX-uSJ.mjs");
var Route$18 = createFileRoute("/login")({
	validateSearch: (search) => ({ redirect: typeof search.redirect === "string" ? search.redirect : void 0 }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var Route$17 = createFileRoute("/redirect")({ beforeLoad: () => {
	throw redirect({ to: "/posts" });
} });
var $$splitComponentImporter$12 = () => import("./users-BKo8H-wN.mjs");
var Route$16 = createFileRoute("/users")({
	loader: async () => fetchMessungenServerFn(),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./listen-messwerte-DwJKwTMS.mjs");
var Route$15 = createFileRoute("/_authenticated/listen-messwerte")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./listen-nullwerte-Zj3VgyEw.mjs");
var Route$14 = createFileRoute("/_authenticated/listen-nullwerte")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./messkoffer-DlDhOIRJ.mjs");
var Route$13 = createFileRoute("/_authenticated/messkoffer")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./messprotokolle-D-bTbGlX.mjs");
var Route$12 = createFileRoute("/_authenticated/messprotokolle")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("../_nested-layout-F3iy-sYq.mjs");
var Route$11 = createFileRoute("/_pathlessLayout/_nested-layout")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
/**
*  used by nginx to authenticate requests for PDF files
*/
var Route$10 = createFileRoute("/api/auth-verify")({ server: { handlers: { GET: async ({ _request }) => {
	if (getUserFromRequest()) return new Response("OK", { status: 200 });
	return new Response("Unauthorized", { status: 401 });
} } } });
var userLoggerMiddleware = createMiddleware().server(async ({ next }) => {
	console.info("In: /users");
	console.info("Request Headers:", getRequestHeaders());
	const result = await next();
	result.response.headers.set("x-users", "true");
	console.info("Out: /users");
	return result;
});
var testParentMiddleware = createMiddleware().server(async ({ next }) => {
	console.info("In: testParentMiddleware");
	const result = await next();
	result.response.headers.set("x-test-parent", "true");
	console.info("Out: testParentMiddleware");
	return result;
});
var testMiddleware = createMiddleware().middleware([testParentMiddleware]).server(async ({ next }) => {
	console.info("In: testMiddleware");
	const result = await next();
	result.response.headers.set("x-test", "true");
	console.info("Out: testMiddleware");
	return result;
});
var Route$9 = createFileRoute("/api/users")({ server: {
	middleware: [testMiddleware, userLoggerMiddleware],
	handlers: { GET: async ({ request }) => {
		console.info("GET /api/users @", request.url);
		console.info("Fetching users from Oracle... @", request.url);
		try {
			const list = (await (await createDbService()).fetchMessungenFromDb(typ, 465)).slice(0, 10);
			return Response.json(list.map((u) => ({
				id: u.id,
				name: u.name,
				email: u.email
			})));
		} catch (err) {
			console.error(err);
			return Response.json({ error: "Failed to fetch from DB" }, { status: 500 });
		}
	} }
} });
var $$splitComponentImporter$6 = () => import("./posts.index-HwbbsNBt.mjs");
var Route$8 = createFileRoute("/posts/")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitNotFoundComponentImporter$1 = () => import("./posts._postId-1Bel9U1I.mjs");
var $$splitComponentImporter$5 = () => import("./posts._postId-DzW36dPz.mjs");
var $$splitErrorComponentImporter$2 = () => import("./posts._postId-BSDyo0dH.mjs");
var Route$7 = createFileRoute("/posts/$postId")({
	loader: ({ params: { postId } }) => fetchPost({ data: postId }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter$2, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
var $$splitComponentImporter$4 = () => import("./users.index-DaiHTr72.mjs");
var Route$6 = createFileRoute("/users/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitNotFoundComponentImporter = () => import("./users._userId-BUVD72FY.mjs");
var $$splitComponentImporter$3 = () => import("./users._userId--GvBQFwH.mjs");
var $$splitErrorComponentImporter$1 = () => import("./users._userId-DNvZtVSX.mjs");
var Route$5 = createFileRoute("/users/$userId")({
	loader: async ({ params: { userId } }) => {
		try {
			const res = await fetch(`/api/users/${userId}`);
			if (!res.ok) throw new Error("Unexpected status code");
			return await res.json();
		} catch {
			throw new Error("Failed to fetch user");
		}
	},
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var $$splitComponentImporter$2 = () => import("./route-a-CDBFvAvf.mjs");
var Route$4 = createFileRoute("/_pathlessLayout/_nested-layout/route-a")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./route-b-DlYh_Qlw.mjs");
var Route$3 = createFileRoute("/_pathlessLayout/_nested-layout/route-b")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var Route$2 = createFileRoute("/api/users/$userId")({ server: { handlers: { GET: async ({ params, request }) => {
	console.info(`Fetching users by id=${params.userId}... @`, request.url);
	try {
		const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`);
		if (!res.ok) throw new Error("Failed to fetch user");
		const user = await res.json();
		return Response.json({
			id: user.id,
			name: user.name,
			email: user.email
		});
	} catch (e) {
		console.error(e);
		return Response.json({ error: "User not found" }, { status: 404 });
	}
} } } });
var $$splitComponentImporter = () => import("./posts_._postId.deep-BNxeyhKk.mjs");
var $$splitErrorComponentImporter = () => import("./posts_._postId.deep-a_3CMs52.mjs");
var Route$1 = createFileRoute("/posts_/$postId/deep")({
	loader: async ({ params: { postId } }) => fetchPost({ data: postId }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var DMS_SDM = ["DMS", "SDM"];
var DMS_SDM_DISTANZ = [...DMS_SDM, "Distanz"];
function createFileName(messtyp, messstelle) {
	return `blanko-protokoll-${messtyp}-${messstelle}.pdf`;
}
function combinePreviousAndCurrent([previousOrNull, current]) {
	let previous;
	if (previousOrNull === null) previous = null;
	else if (previousOrNull.Messstelle !== current.Messstelle) previous = null;
	else previous = previousOrNull;
	return {
		current,
		previous
	};
}
var DEFAULT_GRAD = [
	45,
	135,
	225,
	315
];
function createEmptyProtokollDMSOriginal(Messstelle) {
	return {
		Messstelle,
		MessdatumUhrzeit: null,
		Temperatur: null,
		Leitungsdruck: null,
		Laengsdehnung1: null,
		Laengsdehnung2: null,
		Laengsdehnung3: null,
		Laengsdehnung4: null,
		Umfangsdehnung1: null,
		Umfangsdehnung4: null,
		IsowertLaengsdehnung1: null,
		IsowertLaengsdehnung2: null,
		IsowertLaengsdehnung3: null,
		IsowertLaengsdehnung4: null,
		IsowertUmfangsdehnung1: null,
		IsowertUmfangsdehnung4: null,
		NullwertMessdatum: null,
		KriteriumPressung: null,
		KriteriumZerrung: null,
		Grad1: DEFAULT_GRAD[0],
		Grad2: DEFAULT_GRAD[1],
		Grad3: DEFAULT_GRAD[2],
		Grad4: DEFAULT_GRAD[3],
		NullwertLaengsdehnung1: null,
		NullwertLaengsdehnung2: null,
		NullwertLaengsdehnung3: null,
		NullwertLaengsdehnung4: null,
		NullwertUmfangsdehnung1: null,
		NullwertUmfangsdehnung4: null,
		NullwertBemerkungen: null,
		Berechnet_Alt_MaximaleLaengsdehnung: null,
		Berechnet_Alt_Maximalwert: null,
		Berechnet_Alt_Minimalwert: null,
		Berechnet_Alt_Delta: null,
		Berechnet_Alt_Plausibilität: null
	};
}
/**
* Fonts configuration for PDF generation
* Fonts directory for backend application (web apps do not have access to file system...)
*
* todo: this should be in dirEctory apps/worker
*/
var fonts = {
	ArialNarrow: {
		normal: path.resolve(process.cwd(), "assets/fonts/arialn.ttf"),
		bold: path.resolve(process.cwd(), "assets/fonts/arialnb.ttf"),
		italics: path.resolve(process.cwd(), "assets/fonts/arialni.ttf"),
		bolditalics: path.resolve(process.cwd(), "assets/fonts/arialnbi.ttf")
	},
	Roboto: {
		normal: path.resolve(process.cwd(), "assets/fonts/Roboto-Regular.ttf"),
		bold: path.resolve(process.cwd(), "assets/fonts/Roboto-Medium.ttf"),
		italics: path.resolve(process.cwd(), "assets/fonts/Roboto-Italic.ttf"),
		bolditalics: path.resolve(process.cwd(), "assets/fonts/Roboto-MediumItalic.ttf")
	}
};
import_dayjs_min.default.extend(import_customParseFormat.default);
import_dayjs_min.default.locale("de");
async function createOneDocumentAsBuffer(docDefinition) {
	import_js.default.setFonts(fonts);
	return import_js.default.createPdf(docDefinition).getBuffer();
}
function isBase64(str) {
	return /^data:image\/(jpeg|png|jpg);base64,/.test(str);
}
var __assign = function() {
	__assign = Object.assign || function(t) {
		for (var s, i = 1, n = arguments.length; i < n; i++) {
			s = arguments[i];
			for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
		}
		return t;
	};
	return __assign.apply(this, arguments);
};
/**
* Class that contains the essencial for the document definition
*/
var DocumentDefinition = function() {
	function DocumentDefinition() {
		/**
		* It defines the pdf definition
		*/
		this.definition = { content: [] };
		if (DocumentDefinition.usedFont) this.defaultStyle(DocumentDefinition.usedFont);
	}
	/**
	* Sets the font that will be used to generate a PDF
	* @param fontName The font type configuration name
	*/
	DocumentDefinition.useFont = function(fontName) {
		DocumentDefinition.usedFont = { font: fontName };
	};
	/**
	* It adds content to the PDF body
	* @param content any content
	*/
	DocumentDefinition.prototype.add = function(content) {
		this.definition.content.push(content);
	};
	/**
	* Preload images setting a name to each images
	*
	* @example
	* { picture1: 'data:image/jpeg;base64...' } or { picture1: await new Img('/path/image.png').build() }
	*
	* @param imgs Dictionary of default images
	*/
	DocumentDefinition.prototype.images = function(imgs) {
		var newImgs = {};
		for (var img in imgs) if (typeof imgs[img] === "string" && isBase64(imgs[img])) newImgs[img] = imgs[img];
		else if (typeof imgs[img] !== "string") newImgs[img] = imgs[img].image;
		this.definition.images = newImgs;
	};
	/**
	* Preload styles setting a name to each custom styles
	*
	* @example
	* { style1: { bold: true, fontSize: 15 } }
	*
	* @param styles Dictionary of default styles
	*/
	DocumentDefinition.prototype.styles = function(styles) {
		this.definition.styles = styles;
	};
	/**
	* Preload styles setting name to each custom style that is applied to whole PDF.
	* Some styles won't work
	*
	* @example
	* { style1: { bold: true, fontSize: 15 } }
	*
	* @param styles Dictionary of default styles
	*/
	DocumentDefinition.prototype.defaultStyle = function(styles) {
		this.definition.defaultStyle = __assign(__assign({}, this.definition.defaultStyle || {}), styles);
	};
	/**
	* Set a header definition
	* @param header Data that is applied as header
	*/
	DocumentDefinition.prototype.header = function(header) {
		this.definition.header = header;
	};
	/**
	* Set a footer definition
	* @param footer Data that is applied as footer
	*/
	DocumentDefinition.prototype.footer = function(footer) {
		this.definition.footer = footer;
	};
	/**
	* Set a background layer definition
	* @param background Data that is applied as background
	*/
	DocumentDefinition.prototype.background = function(background) {
		this.definition.background = background;
	};
	/**
	* Set the page size
	* @param size The page size
	*/
	DocumentDefinition.prototype.pageSize = function(size) {
		this.definition.pageSize = size;
	};
	/**
	* Set the page margin
	* @param margin The page margin
	*/
	DocumentDefinition.prototype.pageMargins = function(margin) {
		this.definition.pageMargins = margin;
	};
	/**
	* Set the page orientation
	* @param orientation the orientation
	*/
	DocumentDefinition.prototype.pageOrientation = function(orientation) {
		this.definition.pageOrientation = orientation;
	};
	/**
	* Break the page before the condition defined
	* @param breakBefore Function that defines the break of the page
	*/
	DocumentDefinition.prototype.pageBreakBefore = function(breakBefore) {
		this.definition.pageBreakBefore = breakBefore;
	};
	/**
	* Set metadata to the document, you can set a custom metadata
	* @param info The metadata
	*/
	DocumentDefinition.prototype.info = function(info) {
		this.definition.info = info;
	};
	/**
	* It defines if use compress
	* @param compress
	*/
	DocumentDefinition.prototype.compress = function(compress) {
		this.definition.compress = compress;
	};
	/**
	* Set a watermark
	*/
	DocumentDefinition.prototype.watermark = function(watermark) {
		this.definition.watermark = watermark;
	};
	/**
	* Set a raw content
	*/
	DocumentDefinition.prototype.rawContent = function(content) {
		this.definition.content = content;
	};
	/**
	* Sets a password to the PDF to encrypt it and when an user wants to open the document
	* a popup will be shown to type the password
	* @param password
	*/
	DocumentDefinition.prototype.userPassword = function(password) {
		this.definition.userPassword = password;
	};
	/**
	* Sets access privileges providing an owner password and the privileges setting
	* @param password The password
	* @param permissions The permission setting
	*/
	DocumentDefinition.prototype.permissions = function(password, permissions) {
		this.definition.ownerPassword = password;
		this.definition.permissions = permissions;
	};
	/**
	* Gets the document definition
	*/
	DocumentDefinition.prototype.getDefinition = function() {
		return this.definition;
	};
	return DocumentDefinition;
}();
var __extends$22 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Main class that contains the essencial for build the PDF
*/
var PdfMakeWrapper = function(_super) {
	__extends$22(PdfMakeWrapper, _super);
	function PdfMakeWrapper() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	/**
	* Sets custom fonts. This changes the global font types
	* @param fonts {{ [propName: string]: string }} The generated fonts object
	* @param fontTypesConfig {{ [propName: string]: IFontTypes }} The font type configuration
	*
	* @example
	* import { PdfMakeWrapper } from 'pdfmake-wrapper';
	* import customFonts 'path/to/custom/fonts';
	*
	* PdfMakeWrapper.setFonts(
	*  customFonts,
	*  {
	*      customFonts: { // The property name can be any
	*          normal: 'custom-fonts.ttf',
	*          bold: 'custom-fonts-bold.ttf',
	*          italics: 'custom-fonts-italics.ttf',
	*          bolditalics: 'custom-fonts-bolditalics.ttf'
	*      },
	*      ...
	*  }
	* );
	*/
	PdfMakeWrapper.setFonts = function(fonts, fontTypesConfig) {
		import_pdfmake.default.vfs = fonts.pdfMake.vfs;
		if (fontTypesConfig) import_pdfmake.default.fonts = fontTypesConfig;
	};
	/**
	* Create the PDF
	*/
	PdfMakeWrapper.prototype.create = function() {
		return import_pdfmake.default.createPdf(this.getDefinition());
	};
	/**
	* It returns new lines
	* @param num numbers of newline
	* @deprecated This will be deprecated in next minor version
	*/
	PdfMakeWrapper.prototype.ln = function(num) {
		if (num === void 0) num = 1;
		if (num < 1) num = 1;
		return "\n".repeat(num);
	};
	return PdfMakeWrapper;
}(DocumentDefinition);
/**
* The main generic class that defines the main properties of the class, T: defines the TYPE to use and I defined the interface that of "content" property will use
*/
var ContentDefinition = function() {
	function ContentDefinition() {
		/**
		* The content that is shaped on every called method
		*/
		this.content = {};
	}
	Object.defineProperty(ContentDefinition.prototype, "end", {
		/**
		* @returns  the built content
		*/
		get: function() {
			return this.content;
		},
		enumerable: false,
		configurable: true
	});
	/**
	* Break a page
	* @param brk when it break a page (before, after)
	*/
	ContentDefinition.prototype.pageBreak = function(brk) {
		this.content.pageBreak = brk;
		return this;
	};
	/**
	* Change the orientation with a page break
	* @param orientation The orientation
	* @param brk the form of page break
	*/
	ContentDefinition.prototype.pageOrientationAndBreak = function(orientation, brk) {
		this.content.pageOrientation = orientation;
		this.content.pageBreak = brk;
		return this;
	};
	/**
	* Helper to use with automatically page break
	* @param data Any data
	*/
	ContentDefinition.prototype.headlineLevel = function(data) {
		this.content.headlineLevel = data;
		return this;
	};
	/**
	* Sets an ID to an object, This is useful for referencing an object
	* @param id ID
	*/
	ContentDefinition.prototype.id = function(id) {
		this.content.id = id;
		return this;
	};
	return ContentDefinition;
}();
var __extends$21 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class that contains the global style definitions
*/
var StyleDefinition = function(_super) {
	__extends$21(StyleDefinition, _super);
	function StyleDefinition() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	/**
	* Set the fontSize
	* @param size Size
	*/
	StyleDefinition.prototype.fontSize = function(size) {
		this.content.fontSize = size;
		return this;
	};
	/**
	* Sets the width. If a string is passed it allows
	* '*', 'auto', '<1-100>%'
	* @param size Size
	*/
	StyleDefinition.prototype.width = function(size) {
		this.content.width = size;
		return this;
	};
	/**
	* Sets the height. if a string is passed it allows
	* '*', 'auto', '<1-100>%'
	* @param size Size
	*/
	StyleDefinition.prototype.height = function(size) {
		this.content.height = size;
		return this;
	};
	/**
	* Set the alignment
	* @param align The alignment
	*/
	StyleDefinition.prototype.alignment = function(align) {
		this.content.alignment = align;
		return this;
	};
	/**
	* Set bold text
	*/
	StyleDefinition.prototype.bold = function() {
		this.content.bold = true;
		return this;
	};
	/**
	* Set italics text
	*/
	StyleDefinition.prototype.italics = function() {
		this.content.italics = true;
		return this;
	};
	/**
	* Set a margin
	* @param margin Margins
	*/
	StyleDefinition.prototype.margin = function(margin) {
		this.content.margin = margin;
		return this;
	};
	/**
	* Set a style
	*/
	StyleDefinition.prototype.style = function(style) {
		this.content.style = style;
		return this;
	};
	/**
	* Set a color
	*/
	StyleDefinition.prototype.color = function(color) {
		this.content.color = color;
		return this;
	};
	/**
	* Set a background
	*/
	StyleDefinition.prototype.background = function(background) {
		this.content.background = background;
		return this;
	};
	/**
	* Set a link
	*/
	StyleDefinition.prototype.link = function(link) {
		this.content.link = link;
		return this;
	};
	/**
	* Set a link to any page
	*/
	StyleDefinition.prototype.linkToPage = function(page) {
		this.content.linkToPage = page;
		return this;
	};
	/**
	* Set noWrap
	*/
	StyleDefinition.prototype.noWrap = function() {
		this.content.noWrap = true;
		return this;
	};
	/**
	* Set decoration
	*/
	StyleDefinition.prototype.decoration = function(decoration) {
		this.content.decoration = decoration;
		return this;
	};
	/**
	* Set decorationStyle
	*/
	StyleDefinition.prototype.decorationStyle = function(decorationStyle) {
		this.content.decorationStyle = decorationStyle;
		return this;
	};
	/**
	* Set decorationColor
	*/
	StyleDefinition.prototype.decorationColor = function(decorationColor) {
		this.content.decorationColor = decorationColor;
		return this;
	};
	/**
	* Set fontFeatures
	*/
	StyleDefinition.prototype.fontFeatures = function(fontFeatures) {
		this.content.fontFeatures = fontFeatures;
		return this;
	};
	/**
	* Set a specific font to a text
	* @param fontName The key of the font name
	*/
	StyleDefinition.prototype.font = function(fontName) {
		this.content.font = fontName;
		return this;
	};
	/**
	* Sets the content in an absolute position
	* @param x coord X
	* @param y coord Y
	*/
	StyleDefinition.prototype.absolutePosition = function(x, y) {
		this.content.absolutePosition = {
			x,
			y
		};
		return this;
	};
	/**
	* Sets the content in an relative position
	* @param x coord X
	* @param y coord Y
	*/
	StyleDefinition.prototype.relativePosition = function(x, y) {
		this.content.relativePosition = {
			x,
			y
		};
		return this;
	};
	/**
	* Sets the line height, default 1 accroding to [PDFMake documentations](https://pdfmake.github.io/docs/0.1/document-definition-object/styling/#style-properties)
	* @param height number
	*/
	StyleDefinition.prototype.lineHeight = function(height) {
		this.content.lineHeight = height;
		return this;
	};
	/**
	* Sets size of the letter spacing in pt
	* @param spacing
	*/
	StyleDefinition.prototype.characterSpacing = function(spacing) {
		this.content.characterSpacing = spacing;
		return this;
	};
	return StyleDefinition;
}(ContentDefinition);
var __extends$20 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
var __awaiter = function(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
};
var __generator = function(thisArg, body) {
	var _ = {
		label: 0,
		sent: function() {
			if (t[0] & 1) throw t[1];
			return t[1];
		},
		trys: [],
		ops: []
	}, f, y, t, g = {
		next: verb(0),
		"throw": verb(1),
		"return": verb(2)
	};
	return typeof Symbol === "function" && (g[Symbol.iterator] = function() {
		return this;
	}), g;
	function verb(n) {
		return function(v) {
			return step([n, v]);
		};
	}
	function step(op) {
		if (f) throw new TypeError("Generator is already executing.");
		while (_) try {
			if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
			if (y = 0, t) op = [op[0] & 2, t.value];
			switch (op[0]) {
				case 0:
				case 1:
					t = op;
					break;
				case 4:
					_.label++;
					return {
						value: op[1],
						done: false
					};
				case 5:
					_.label++;
					y = op[1];
					op = [0];
					continue;
				case 7:
					op = _.ops.pop();
					_.trys.pop();
					continue;
				default:
					if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
						_ = 0;
						continue;
					}
					if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
						_.label = op[1];
						break;
					}
					if (op[0] === 6 && _.label < t[1]) {
						_.label = t[1];
						t = op;
						break;
					}
					if (t && _.label < t[2]) {
						_.label = t[2];
						_.ops.push(op);
						break;
					}
					if (t[2]) _.ops.pop();
					_.trys.pop();
					continue;
			}
			op = body.call(thisArg, _);
		} catch (e) {
			op = [6, e];
			y = 0;
		} finally {
			f = t = 0;
		}
		if (op[0] & 5) throw op[1];
		return {
			value: op[0] ? op[1] : void 0,
			done: true
		};
	}
};
(function(_super) {
	__extends$20(Img, _super);
	/**
	* @param url Image URL or BASE64
	* @param fromDefinition It defines if the image is from definition "images" property
	*/
	function Img(url, fromDefinition) {
		if (fromDefinition === void 0) fromDefinition = false;
		var _this = _super.call(this) || this;
		_this.url = url;
		_this.fromDefinition = fromDefinition;
		return _this;
	}
	/**
	* It gets the content with the image in base64
	*/
	Img.prototype.build = function() {
		return __awaiter(this, void 0, void 0, function() {
			return __generator(this, function(_a) {
				switch (_a.label) {
					case 0: return [4, this.toBase64()];
					case 1: return [2, _a.sent()];
				}
			});
		});
	};
	/**
	* It fits the image
	* @param fit {[ number, number ]}
	*/
	Img.prototype.fit = function(fit) {
		this.content.fit = fit;
		return this;
	};
	/**
	* It adds opacity to the image
	* @param opacity 0 to 1
	*/
	Img.prototype.opacity = function(opacity) {
		if (opacity > 1) opacity = 1;
		this.content.opacity = opacity;
		return this;
	};
	/**
	* It converts a image URL to Base64 and set the image
	*/
	Img.prototype.toBase64 = function() {
		return __awaiter(this, void 0, void 0, function() {
			var _a;
			var _this = this;
			return __generator(this, function(_b) {
				switch (_b.label) {
					case 0:
						if (!(isBase64(this.url) || this.fromDefinition)) return [3, 1];
						this.content.image = this.url;
						return [2, Promise.resolve(this.content)];
					case 1:
						_b.trys.push([
							1,
							3,
							,
							4
						]);
						_a = this.content;
						return [4, new Promise(function(resolve, reject) {
							var img = new Image();
							img.crossOrigin = "Anonymous";
							img.onload = function() {
								var canvas = document.createElement("canvas");
								var context = canvas.getContext("2d");
								canvas.width = img.width;
								canvas.height = img.height;
								context.drawImage(img, 0, 0);
								resolve(canvas.toDataURL("image/png"));
							};
							img.onerror = reject;
							img.src = _this.url;
						})];
					case 2:
						_a.image = _b.sent();
						return [2, Promise.resolve(this.content)];
					case 3:
						_b.sent();
						throw new Error("The " + this.url + " can't be resolved");
					case 4: return [2];
				}
			});
		});
	};
	return Img;
})(StyleDefinition);
var __extends$19 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class to create a text definition
*/
var Txt = function(_super) {
	__extends$19(Txt, _super);
	/**
	* @param text Text to print
	*/
	function Txt(_text) {
		var _this = _super.call(this) || this;
		_this._text = _text;
		_this.content.text = _this._text;
		return _this;
	}
	/**
	* preserve leading spaces
	*/
	Txt.prototype.preserveLeadingSpaces = function() {
		this.content.preserveLeadingSpaces = true;
		return this;
	};
	/**
	* Set opacity to the text
	*/
	Txt.prototype.opacity = function(opacity) {
		if (opacity > 1) opacity = 1;
		this.content.opacity = opacity;
		return this;
	};
	return Txt;
}(StyleDefinition);
var __extends$18 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class to create some columns
*/
var Columns = function(_super) {
	__extends$18(Columns, _super);
	/**
	* @param _columns receives a column array
	*/
	function Columns(_columns) {
		var _this = _super.call(this) || this;
		_this._columns = _columns;
		_this.content.columns = _this._columns;
		return _this;
	}
	/**
	* @param space optional space between columns
	*/
	Columns.prototype.columnGap = function(space) {
		this.content.columnGap = space;
		return this;
	};
	return Columns;
}(StyleDefinition);
var __extends$17 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class to create a table
*/
var Table = function(_super) {
	__extends$17(Table, _super);
	/**
	* @param _body receives an array of arrays
	*/
	function Table(_body) {
		var _this = _super.call(this) || this;
		_this._body = _body;
		_this.content.table = {};
		_this.content.table.body = _this._body;
		return _this;
	}
	/**
	* @param layout set table layout {lightHorizontalLines|noBorders|headerLineOnly|ICustomTableLayout}
	*/
	Table.prototype.layout = function(layout) {
		this.content.layout = layout;
		return this;
	};
	/**
	* @param rows set number of header rows
	*/
	Table.prototype.headerRows = function(rows) {
		this.content.table.headerRows = rows;
		return this;
	};
	/**
	* @param widths set table widths
	*/
	Table.prototype.widths = function(widths) {
		this.content.table.widths = widths;
		return this;
	};
	/**
	* @param heights set table heights
	*/
	Table.prototype.heights = function(heights) {
		this.content.table.heights = heights;
		return this;
	};
	/**
	* @param apply move the table to the next page when it will be cut it for a breaking page
	*/
	Table.prototype.dontBreakRows = function(apply) {
		this.content.table.dontBreakRows = apply;
		return this;
	};
	/**
	* @param rows number of rows that are held next to the header
	*/
	Table.prototype.keepWithHeaderRows = function(rows) {
		this.content.table.keepWithHeaderRows = rows;
		return this;
	};
	return Table;
}(StyleDefinition);
var __extends$16 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class that create a stack of paragraphs
*/
var Stack = function(_super) {
	__extends$16(Stack, _super);
	/**
	* @param _stack receives an array of text
	*/
	function Stack(_stack) {
		var _this = _super.call(this) || this;
		_this._stack = _stack;
		_this.content.stack = _this._stack;
		return _this;
	}
	return Stack;
}(StyleDefinition);
var __extends$15 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class to create a cell of a table
*/
var Cell = function(_super) {
	__extends$15(Cell, _super);
	/**
	* @param data receives a any object and add cell properties
	*/
	function Cell(data) {
		var _this = _super.call(this) || this;
		_this.data = data;
		for (var key in _this.data) _this.content[key] = _this.data[key];
		return _this;
	}
	/**
	* @param space optional space between columns
	*/
	Cell.prototype.colSpan = function(cols) {
		this.content.colSpan = cols;
		return this;
	};
	/**
	* @param rows define a number of rowSpan
	*/
	Cell.prototype.rowSpan = function(rows) {
		this.content.rowSpan = rows;
		return this;
	};
	/**
	* @param color define a color code or name
	*/
	Cell.prototype.fillColor = function(color) {
		this.content.fillColor = color;
		return this;
	};
	/**
	* @param border define the border top, left, bottom and right
	*/
	Cell.prototype.border = function(border) {
		this.content.border = border;
		return this;
	};
	return Cell;
}(StyleDefinition);
var __extends$14 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$14(QR, _super);
	/**
	* @param _code receives a code
	*/
	function QR(_code) {
		var _this = _super.call(this) || this;
		_this._code = _code;
		_this.content.qr = _this._code;
		return _this;
	}
	/**
	* Set a size to the QR
	* @param fit the size
	*/
	QR.prototype.fit = function(fit) {
		this.content.fit = fit;
		return this;
	};
	/**
	* Set a version to the QR
	* @param version the version
	*/
	QR.prototype.version = function(version) {
		this.content.version = version;
		return this;
	};
	/**
	* Set a foreground to the QR
	* @param foreground the color
	*/
	QR.prototype.foreground = function(foreground) {
		this.content.foreground = foreground;
		return this;
	};
	/**
	* Set a ecc level to the QR
	* @param eccLevel the level
	*/
	QR.prototype.eccLevel = function(eccLevel) {
		this.content.eccLevel = eccLevel;
		return this;
	};
	/**
	* Set a mode to the QR
	* @param mode the size
	*/
	QR.prototype.mode = function(mode) {
		this.content.mode = mode;
		return this;
	};
	/**
	* Set a mask to the QR
	* @param mask the size
	*/
	QR.prototype.mask = function(mask) {
		this.content.mask = mask;
		return this;
	};
	return QR;
})(StyleDefinition);
var __extends$13 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$13(Toc, _super);
	/**
	* @param _toc receives the title of the toc
	*/
	function Toc(_toc) {
		var _this = _super.call(this) || this;
		_this._toc = _toc;
		_this.content.toc = {};
		_this.content.toc.title = _this._toc;
		return _this;
	}
	/**
	* Set a style to the text
	* @param style the style to apply
	*/
	Toc.prototype.textStyle = function(style) {
		this.content.toc.textStyle = style;
		return this;
	};
	/**
	* Set a style to the number
	* @param style the style to apply
	*/
	Toc.prototype.numberStyle = function(style) {
		this.content.toc.numberStyle = style;
		return this;
	};
	/**
	* Set a magin to the toc
	* @param margin the margin to apply
	*/
	Toc.prototype.textMargin = function(margin) {
		this.content.toc.textMargin = margin;
		return this;
	};
	return Toc;
})(StyleDefinition);
var __extends$12 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$12(TocItem, _super);
	/**
	* @param _txt receives a text object and adds it as toc item
	*/
	function TocItem(_txt) {
		var _this = _super.call(this) || this;
		_this._txt = _txt;
		_this.content.tocItem = true;
		for (var key in _this._txt) _this.content[key] = _this._txt[key];
		return _this;
	}
	/**
	* Set a style to de toc item
	* @param style The defined style
	*/
	TocItem.prototype.tocStyle = function(style) {
		this.content.tocStyle = style;
		return this;
	};
	/**
	* Set a margin to de toc item
	* @param margin The defined margin
	*/
	TocItem.prototype.tocMargin = function(margin) {
		this.content.tocMargin = margin;
		return this;
	};
	return TocItem;
})(StyleDefinition);
var __extends$11 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$11(PageReference, _super);
	/**
	* @param _id receives the id reference
	*/
	function PageReference(_id) {
		var _this = _super.call(this) || this;
		_this._id = _id;
		_this.content.pageReference = _this._id;
		return _this;
	}
	return PageReference;
})(StyleDefinition);
var __extends$10 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$10(TextReference, _super);
	/**
	* @param _id receives the id reference
	*/
	function TextReference(_id) {
		var _this = _super.call(this) || this;
		_this._id = _id;
		_this.content.textReference = _this._id;
		return _this;
	}
	return TextReference;
})(StyleDefinition);
var __extends$9 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
/**
* Class to create a list definition
*/
var List$1 = function(_super) {
	__extends$9(List, _super);
	function List() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	/**
	* It applies a type marker
	* @param type The type of marker
	*/
	List.prototype.type = function(type) {
		this.content.type = type;
		return this;
	};
	/**
	* It sets a color to the marker
	* @param color The color
	*/
	List.prototype.markerColor = function(color) {
		this.content.markerColor = color;
		return this;
	};
	return List;
}(StyleDefinition);
var __extends$8 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$8(Ul, _super);
	/**
	* @param items Items to print
	*/
	function Ul(_items) {
		var _this = _super.call(this) || this;
		_this._items = _items;
		_this.content.ul = _this._items;
		return _this;
	}
	/**
	* It applies a type marker
	* @param type ( square, circle, none )
	*/
	Ul.prototype.type = function(type) {
		return _super.prototype.type.call(this, type);
	};
	return Ul;
})(List$1);
var __extends$7 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$7(Ol, _super);
	/**
	* @param items Items to print
	*/
	function Ol(_items) {
		var _this = _super.call(this) || this;
		_this._items = _items;
		_this.content.ol = _this._items;
		return _this;
	}
	/**
	* It applies a type marker
	* @param type ( lower-alpha, upper-alpha, upper-roman, lower-roman, none )
	*/
	Ol.prototype.type = function(type) {
		return _super.prototype.type.call(this, type);
	};
	/**
	* Orden the list descendent
	*/
	Ol.prototype.reversed = function() {
		this.content.reversed = true;
		return this;
	};
	/**
	* It sets a separator
	* @param separator Type of the separator
	*/
	Ol.prototype.separator = function(separator) {
		this.content.separator = separator;
		return this;
	};
	/**
	* It sets the number to start the list
	* @param start number to start
	*/
	Ol.prototype.start = function(start) {
		this.content.start = start;
		return this;
	};
	return Ol;
})(List$1);
var __extends$6 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$6(Item, _super);
	function Item(_content) {
		var _this = _super.call(this) || this;
		_this._content = _content;
		for (var key in _this._content) _this.content[key] = _this._content[key];
		return _this;
	}
	/**
	* It applies a counter on the marker
	* @param counter The counter of the marker
	*/
	Item.prototype.counter = function(counter) {
		this.content.counter = counter;
		return this;
	};
	/**
	* It applies a type of marker
	* @param type The type of the marker
	*/
	Item.prototype.listType = function(type) {
		this.content.listType = type;
		return this;
	};
	return Item;
})(StyleDefinition);
/**
* Abstract class that defines the common properties of a vector
*/
var Vector = function() {
	/**
	* @param type Vector type
	*/
	function Vector(type) {
		this.content = {};
		this.content.type = type;
	}
	Object.defineProperty(Vector.prototype, "end", {
		/**
		* @returns  the built content
		*/
		get: function() {
			return this.content;
		},
		enumerable: false,
		configurable: true
	});
	/**
	* Sets a color to the vector
	* @param color The color
	* @returns T
	*/
	Vector.prototype.color = function(color) {
		this.content.color = color;
		return this;
	};
	/**
	* Sets a color to the line
	* @param lineColor the color
	* @returns T
	*/
	Vector.prototype.lineColor = function(lineColor) {
		this.content.lineColor = lineColor;
		return this;
	};
	/**
	* Sets the width of the line
	* @param lineWidth the width
	* @returns T
	*/
	Vector.prototype.lineWidth = function(lineWidth) {
		this.content.lineWidth = lineWidth;
		return this;
	};
	/**
	* Defines the boder type of a line
	* @param type 'round' | 'square'
	* @returns T
	*/
	Vector.prototype.lineCap = function(type) {
		this.content.lineCap = type;
		return this;
	};
	/**
	* Sets opacity to the vector
	* @param fillOpacity the number of opacity
	* @returns T
	*/
	Vector.prototype.fillOpacity = function(fillOpacity) {
		this.content.fillOpacity = fillOpacity;
		return this;
	};
	/**
	* Sets a linear gradient to the vector
	* @param linearGradient an array of given colors
	* @returns T
	*/
	Vector.prototype.linearGradient = function(linearGradient) {
		this.content.linearGradient = linearGradient;
		return this;
	};
	/**
	* Sets a dash on the line of the vector
	* @param length The length of the dash
	* @returns T
	*/
	Vector.prototype.dash = function(length) {
		this.content.dash = { length };
		return this;
	};
	return Vector;
}();
var __extends$5 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$5(Rect, _super);
	/**
	* if either of the params receive one number (`new Rect(10,10)`):
	*  * `point` is applied to `x` and `y`
	*  * `size` is applied to `w` (width) and `h` (height)
	*
	* if either of the params receive a tuple (`new Rect([10, 5],[20, 30])`)
	*  * `point[0]` is applied to `x` and `point[1]` is applied to `y`
	*  * `size[0]` is applied to `w` (width) and `size[1]` is applied to `h` (height)
	*
	* @param point the point where the rect will be drawn
	* @param size the size of the rect
	*/
	function Rect(point, size) {
		var _this = _super.call(this, "rect") || this;
		_this.setPoint(point);
		_this.setSize(size);
		return _this;
	}
	/**
	* Sets the point to the rect vector
	* @param point the point of the rect vector
	*/
	Rect.prototype.setPoint = function(point) {
		if (Array.isArray(point)) {
			this.content.x = point[0];
			this.content.y = point[1];
		} else {
			this.content.x = point;
			this.content.y = point;
		}
	};
	/**
	* Sets the size of the rect vector
	* @param size the sixe of the rect vector
	*/
	Rect.prototype.setSize = function(size) {
		if (Array.isArray(size)) {
			this.content.w = size[0];
			this.content.h = size[1];
		} else {
			this.content.w = size;
			this.content.h = size;
		}
	};
	/**
	* round the borders
	* @param num radius number
	*/
	Rect.prototype.round = function(num) {
		this.content.r = num;
		return this;
	};
	return Rect;
})(Vector);
var __extends$4 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$4(Line, _super);
	/**
	* if either of the params receive one number (`new Line(10,10)`):
	*  * `point1` is applied to `x1` and `y1`
	*  * `point2` is applied to `x2` and `y2`
	*
	* if either of the params receive a tuple (`new Line([10, 5],[20, 30])`)
	*  * `point1[0]` is applied to `x1` and `point1[1]` is applied to `y1`
	*  * `point2[0]` is applied to `x2` and `point2[1]` is applied to `y2`
	*
	* @param point1 the first point where the line will start
	* @param point2 the second point where the line will finish
	*/
	function Line(point1, point2) {
		var _this = _super.call(this, "line") || this;
		_this.setPoint1(point1);
		_this.setPoint2(point2);
		return _this;
	}
	/**
	* Sets the first point to the line vector
	* @param point the point of the line vector
	*/
	Line.prototype.setPoint1 = function(point) {
		if (Array.isArray(point)) {
			this.content.x1 = point[0];
			this.content.y1 = point[1];
		} else {
			this.content.x1 = point;
			this.content.y1 = point;
		}
	};
	/**
	* Sets the second point to the line vector
	* @param point the point of the line vector
	*/
	Line.prototype.setPoint2 = function(point) {
		if (Array.isArray(point)) {
			this.content.x2 = point[0];
			this.content.y2 = point[1];
		} else {
			this.content.x2 = point;
			this.content.y2 = point;
		}
	};
	return Line;
})(Vector);
var __extends$3 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$3(Ellipse, _super);
	/**
	* if either of the params receive one number (`new Ellipse(10,10)`):
	*  * `point` is applied to `x` and `y`
	*  * `radius` is applied to `r1` (radius1) and `r2` (radius2)
	*
	* if either of the params receive a tuple (`new Ellipse([10, 5],[20, 30])`)
	*  * `point[0]` is applied to `x` and `point[1]` is applied to `y`
	*  * `radius[0]` is applied to `r1` (radius1) and `radius[1]` is applied to `r2` (radius2)
	*
	* @param point the point where the ellipse will be drawn
	* @param radius the radius of the ellipse
	*/
	function Ellipse(point, radius) {
		var _this = _super.call(this, "ellipse") || this;
		_this.setPoint(point);
		_this.setRadius(radius);
		return _this;
	}
	/**
	* Sets the point to the ellipse vector
	* @param point the point of the ellipse vector
	*/
	Ellipse.prototype.setPoint = function(point) {
		if (Array.isArray(point)) {
			this.content.x = point[0];
			this.content.y = point[1];
		} else {
			this.content.x = point;
			this.content.y = point;
		}
	};
	/**
	* Sets the radius to the ellipse vector
	* @param radius the radius of the ellipse vector
	*/
	Ellipse.prototype.setRadius = function(radius) {
		if (Array.isArray(radius)) {
			this.content.r1 = radius[0];
			this.content.r2 = radius[1];
		} else {
			this.content.r1 = radius;
			this.content.r2 = radius;
		}
	};
	return Ellipse;
})(Vector);
var __extends$2 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$2(Polyline, _super);
	/**
	* @param points {Array<IPoint>} An array of points (optional)
	*/
	function Polyline(points) {
		if (points === void 0) points = [];
		var _this = _super.call(this, "polyline") || this;
		_this.content.points = points;
		return _this;
	}
	/**
	* Closes the path
	*/
	Polyline.prototype.closePath = function() {
		this.content.closePath = true;
		return this;
	};
	/**
	* Adds a new point to draw the polyline
	* @param x coord X
	* @param y coord Y
	*/
	Polyline.prototype.addPoint = function(x, y) {
		this.content.points.push({
			x,
			y
		});
		return this;
	};
	return Polyline;
})(Vector);
var __extends$1 = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends$1(Canvas, _super);
	/**
	* @param vectors {Array<IVector>} Array of vectors
	*/
	function Canvas(vectors) {
		var _this = _super.call(this) || this;
		_this.content.canvas = vectors;
		return _this;
	}
	return Canvas;
})(StyleDefinition);
var __extends = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
(function(_super) {
	__extends(SVG, _super);
	/**
	* @param svg {string} The svg
	*/
	function SVG(svg) {
		var _this = _super.call(this) || this;
		_this.content.svg = svg;
		return _this;
	}
	/**
	* It fits the svg
	* @param fit {[ number, number ]}
	*/
	SVG.prototype.fit = function(fit) {
		this.content.fit = fit;
		return this;
	};
	return SVG;
})(StyleDefinition);
var STYLE_PAGE_HEADER = "header";
var STYLE_PAGE_FOOTER = "pageFooter";
var STYLE_RMR_TABLE = "rmrTable";
var STYLE_PROTOCOL_LABEL$1 = "protocol_label";
var STYLE_TABLE_HEADER = "tableHeader";
var PAGE_MARGINS = [
	40,
	60,
	40,
	60
];
var PAGE_ORIENTATION = "portrait";
var defaultStyle = {
	font: "ArialNarrow",
	fontSize: 10,
	color: "#000000",
	lineHeight: 1,
	alignment: "left",
	preserveLeadingSpaces: false,
	preserveTrailingSpaces: false
};
var nullMargin$1 = [
	0,
	0,
	0,
	0
];
var LIGHT$1 = "LIGHT";
var STRONG$1 = "STRONG";
function marginForLabel$1(border) {
	return border ? [
		0,
		5,
		0,
		0
	] : [
		0,
		2,
		0,
		0
	];
}
var HorizontalLine$1 = class extends Table {
	constructor(options = {}) {
		const { text, marginTop, marginBottom, border = LIGHT$1 } = options;
		const lineColor = {
			LIGHT: "#aaa",
			NORMAL: "black",
			STRONG: "black"
		}[border];
		const lineWidth = {
			LIGHT: .5,
			NORMAL: .5,
			STRONG: 1
		}[border];
		super([[new Cell(new Txt(text || ""))]]);
		this.widths(["*"]).margin([
			0,
			marginTop ?? 10,
			0,
			marginBottom ?? 0
		]).layout({
			hLineWidth: (i) => i === 1 ? lineWidth : 0,
			vLineWidth: () => 0,
			hLineColor: () => lineColor,
			vLineColor: () => "white"
		});
	}
};
function horizontalLine$1(options = {}) {
	return new HorizontalLine$1(options);
}
function renderLabelElement$1(label, border, bold = false, withColon = true) {
	const labelText = label || "";
	const txt = new Txt(withColon ? `${labelText}:` : labelText).style(STYLE_PROTOCOL_LABEL$1).margin(marginForLabel$1(border));
	if (bold) txt.bold();
	return txt;
}
function renderValueElement$1(value, border, width, isCentered = true, bold = null) {
	const lineWidthMap = {
		LIGHT: .5,
		STRONG: 1,
		NORMAL: .5
	};
	const lineColorMap = {
		LIGHT: "#aaa",
		STRONG: "black",
		NORMAL: "black"
	};
	const lineWidth = lineWidthMap[border || "LIGHT"];
	const lineColor = lineColorMap[border || "NORMAL"];
	const txt = new Txt(value.toString()).fontSize(12).lineHeight(1);
	if (isCentered) txt.alignment("center");
	if (!import_lodash.default.isNil(bold) ? bold : border === "STRONG") txt.bold();
	txt.color("black");
	if (!border) return txt;
	return new Table([[new Cell(txt)]]).widths([width]).dontBreakRows(true).layout({
		hLineWidth: () => lineWidth,
		vLineWidth: () => lineWidth,
		hLineColor: () => lineColor,
		vLineColor: () => lineColor,
		paddingTop: () => 2,
		paddingBottom: () => 2,
		paddingLeft: () => 2,
		paddingRight: () => 2
	});
}
function renderLabelValuePair$1(label, value, border = null, bold = null, width = null, labelIsBold = false) {
	return basicRenderLabelValuePair$1(label, value, border, width || (label === "DMS" ? 50 : 80), bold, labelIsBold);
}
function basicRenderLabelValuePair$1(label, value, border, width, bold = null, labelIsBold = false) {
	return [renderLabelElement$1(label, border, labelIsBold), renderValueElement$1(value, border, width, true, bold)];
}
function renderInnerDatumElement$1(date) {
	return new Table([basicRenderLabelValuePair$1("Datum", date || " ", LIGHT$1, 50)]).widths([25, 55]).margin([
		0,
		0,
		0,
		0
	]).layout("noBorders");
}
function renderEmptyITextPair$1() {
	return [new Txt(""), new Txt("")];
}
function renderRowFromArray$1(pairsOfDict, options = {}) {
	const { border, isBold = true, labelIsBold = true, widthOfValueBox = null } = options;
	return pairsOfDict.map((elem) => {
		if (elem === null) return renderEmptyITextPair$1();
		const [label, value] = elem;
		return renderLabelValuePair$1(label, value, border, isBold, widthOfValueBox, labelIsBold);
	}).flat();
}
function nettoText$1(textOrElse) {
	return `${textOrElse}`.trim();
}
var MARGIN_TOP$3 = 20;
function renderPdfDataForBottomBlock$1(modelData) {
	return [
		renderBemerkungenRow$1(modelData),
		renderValuesTable$1(modelData),
		renderGemessenDurchRow$1(modelData)
	];
}
function renderBemerkungenRow$1(modelData) {
	const { bemerkungen } = modelData;
	const nTextBemerkungen = nettoText$1(bemerkungen);
	return new Table([[new Txt("Bemerkungen:").style(STYLE_PROTOCOL_LABEL$1).margin([
		0,
		nTextBemerkungen ? 4 : 0,
		0,
		0
	]), horizontalLine$1({
		text: nTextBemerkungen,
		marginTop: nTextBemerkungen ? -3 : 6,
		border: LIGHT$1
	})]]).widths([80, "*"]).layout("noBorders").margin([
		0,
		MARGIN_TOP$3,
		0,
		0
	]);
}
function renderGemessenDurchRow$1(modelData) {
	const { gemessenDurch, personalNr } = modelData;
	const nTextGemessenDurch = nettoText$1(gemessenDurch);
	const nTextPersonalNr = nettoText$1(personalNr ?? "");
	return new Table([[
		new Txt("gemessen durch:").style(STYLE_PROTOCOL_LABEL$1).margin([
			0,
			4,
			0,
			0
		]),
		horizontalLine$1({
			text: nTextGemessenDurch,
			marginTop: nTextGemessenDurch ? 0 : 12,
			border: LIGHT$1
		}),
		new Txt("Personal-Nr:").style(STYLE_PROTOCOL_LABEL$1).margin([
			0,
			nTextPersonalNr ? 4 : 0,
			0,
			0
		]),
		renderValueElement$1(nTextPersonalNr, LIGHT$1, 90)
	]]).widths([
		80,
		205,
		80,
		80
	]).layout("noBorders").margin([
		0,
		MARGIN_TOP$3,
		0,
		0
	]);
}
function renderValuesTable$1(modelData) {
	const options = {
		border: void 0,
		isBold: false,
		labelIsBold: false
	};
	return new Table([
		renderRowFromArray$1([
			["KriteriumPressung", modelData.kriteriumPressung],
			null,
			["Längsdehnung", modelData.laengsdehnung_promille]
		], options),
		renderRowFromArray$1([
			["KriteriumZerrung", modelData.kriteriumZerrung],
			null,
			["Biegeanteil", modelData.biegeanteil_promille]
		], options),
		renderRowFromArray$1([
			null,
			null,
			["Plausibilität", modelData.plausibilität]
		], options)
	]).widths([
		80,
		100,
		50,
		40,
		80,
		100
	]).layout("noBorders").margin([
		0,
		MARGIN_TOP$3,
		0,
		0
	]);
}
var MARGIN$1 = [
	0,
	10,
	0,
	0
];
var WIDTHS$1 = [
	70,
	60,
	60,
	60,
	60
];
function tableHeadRow$1(quadrupel, border = "LIGHT") {
	const width = 60;
	return [renderLabelElement$1("Messmarke", border), ...quadrupel.map((value) => renderValueElement$1(value || "", border, width))];
}
function tableWrapper$1(firstColumnElem, body, withTopMargin = true, shiftFirstColumn = true, widthOfFirstColumn = 100) {
	const marginForSecondColumn = withTopMargin ? MARGIN$1 : nullMargin$1;
	const marginForFirstColumn = [...marginForSecondColumn];
	if (shiftFirstColumn) marginForFirstColumn[1] = marginForFirstColumn[1] + 5;
	return new Columns([new Stack(firstColumnElem || []).margin(marginForFirstColumn).width(widthOfFirstColumn), new Table(body).widths(WIDTHS$1).dontBreakRows(true).layout("noBorders").margin(marginForSecondColumn)]).columnGap(10);
}
function basicMesswerteRow(border, label, values) {
	const width = 60;
	return [renderLabelElement$1(label, border, border === STRONG$1), ...(values || []).map((value) => import_lodash.default.isNil(value) ? null : renderValueElement$1(value, border, width))];
}
function letzteMesswerteRow(label, values) {
	return basicMesswerteRow(LIGHT$1, label, values);
}
function nullwertMesswerteRow(label, values) {
	return letzteMesswerteRow(label, values);
}
function aktuelleMesswerteRow(label, values) {
	return basicMesswerteRow(STRONG$1, label, values);
}
function nullwertLaengsdehnungRow(values) {
	return nullwertMesswerteRow("Längsdehn.", values.map((value) => value || null));
}
function nullwertUmfangssdehnungRow(values) {
	return letzteMesswerteRow("Umfangsdehn.", values.map((value) => value || null));
}
function letzteLaengsdehnungRow(values) {
	return nullwertMesswerteRow("Längsdehn.", values);
}
function aktuelleLaengsdehnungRow(values) {
	return aktuelleMesswerteRow("Längsdehn.", values);
}
function letzteUmfangssdehnungRow(values) {
	return letzteMesswerteRow("Umfangsdehn.", values);
}
function aktuelleUmfangssdehnungRow(values) {
	return aktuelleMesswerteRow("Umfangsdehn.", values);
}
var TITLE$3 = "Dehnungsmessung";
function createPdfDataForDehnungsmessungBlockDMS(param) {
	const { nullwertMessung, letzteMessung, aktuelleMessung, messmarken } = param;
	return new Stack([
		renderLabelElement$1(TITLE$3, STRONG$1, true, false),
		tableWrapper$1(null, [tableHeadRow$1(messmarken)], false),
		tableWrapper$1([renderLabelElement$1("Nullwert", null, true), renderInnerDatumElement$1(nullwertMessung.datum)], [nullwertLaengsdehnungRow(nullwertMessung.laengsdehnung), nullwertUmfangssdehnungRow(nullwertMessung.umfangsdehnung)]),
		tableWrapper$1([renderLabelElement$1("Letzte Messung", null, true), renderInnerDatumElement$1(letzteMessung.datum)], [letzteLaengsdehnungRow(letzteMessung.laengsdehnung), letzteUmfangssdehnungRow(letzteMessung.umfangsdehnung)]),
		tableWrapper$1([renderLabelElement$1("Aktuelle Messung", null, true)], [aktuelleLaengsdehnungRow(aktuelleMessung.laengsdehnung), aktuelleUmfangssdehnungRow(aktuelleMessung.umfangsdehnung)])
	]);
}
var TABLE_WIDTHS$1 = [
	80,
	100,
	80,
	"auto"
];
var LabelValueRow$1 = class {
	constructor() {
		this.cells = [];
	}
	add(label, value, border) {
		this.cells.push(...renderLabelValuePair$1(label, value ?? " ", border));
		return this;
	}
	addEmpty() {
		this.cells.push(new Txt(""), new Txt(""));
		return this;
	}
	get row() {
		return this.cells;
	}
};
var createPdfDataForHeadBlockDMS = (data) => {
	const { aussentemperatur, bereich, leitungsdruck, messungTyp, messDatum, messUhrzeit, nr, wetter } = data;
	const formattedUhrzeit = messUhrzeit.split(":").slice(0, 2).join(":");
	const table = new Table([
		new LabelValueRow$1().add(messungTyp, nr, LIGHT$1).add("Bereich", bereich, LIGHT$1).row,
		new LabelValueRow$1().add("Messdatum", messDatum, STRONG$1).add("Mess-Uhrzeit", formattedUhrzeit, STRONG$1).row,
		new LabelValueRow$1().add("Wetter", wetter, STRONG$1).add("Außentemperatur", aussentemperatur, STRONG$1).row,
		new LabelValueRow$1().add("Leitungsdruck", leitungsdruck, STRONG$1).addEmpty().row
	]);
	table.widths(TABLE_WIDTHS$1).layout("noBorders").margin([
		0,
		0,
		0,
		0
	]).bold();
	return table;
};
var TITLE$2 = "Isolationsmessung";
function letzteIsoLaengsdehnungRow(values) {
	return letzteMesswerteRow("Iso-Längsdehn.", values);
}
function aktuelleIsoLaengsdehnungRow(values) {
	return aktuelleMesswerteRow("Iso-Längsdehn.", values);
}
function letzteIsoUmfangssdehnungRow(values) {
	return letzteMesswerteRow("Iso-Umfangsd.", values);
}
function aktuelleIsoUmfangssdehnungRow(values) {
	return aktuelleMesswerteRow("Iso-Umfangsd.", values);
}
var IsolationsmessungBlock = class extends Stack {
	constructor(params) {
		super([
			renderLabelElement$1(TITLE$2, STRONG$1, true, false),
			tableWrapper$1(null, [tableHeadRow$1(params.messmarken)], false),
			tableWrapper$1([renderLabelElement$1("Letzte Messung", null, true), renderInnerDatumElement$1(params.letzteMessung.datum || "n/a")], [letzteIsoLaengsdehnungRow(params.letzteMessung.laengsdehnung), letzteIsoUmfangssdehnungRow(params.letzteMessung.umfangsdehnung)]),
			tableWrapper$1([renderLabelElement$1("Aktuelle Messung", null, true)], [aktuelleIsoLaengsdehnungRow(params.aktuelleMessung.laengsdehnung), aktuelleIsoUmfangssdehnungRow(params.aktuelleMessung.umfangsdehnung)])
		]);
	}
};
function createPdfDataForIsolationsmessungBlock(params) {
	return new IsolationsmessungBlock(params);
}
function createPdfReportContentDMS(model) {
	return new Stack([
		createPdfDataForHeadBlockDMS(model.head),
		horizontalLine$1({
			marginTop: 2.5,
			marginBottom: 7.5
		}),
		createPdfDataForIsolationsmessungBlock(model.isolationsMessung),
		horizontalLine$1({
			marginTop: 2.5,
			marginBottom: 7.5
		}),
		createPdfDataForDehnungsmessungBlockDMS(model.dehnungsMessung),
		horizontalLine$1({
			marginTop: 2.5,
			marginBottom: 5
		}),
		...renderPdfDataForBottomBlock$1(model.bottom)
	]);
}
var pageFooterWithPageNumbers = (currentPage, pageCount) => {
	return new Table([[new Cell(new Txt(`Seite ${currentPage} von ${pageCount}`).alignment("center").color("black"))]]).widths(["*"]).layout({
		hLineColor: () => "#aaa",
		hLineWidth: (i) => i === 0 ? .5 : 0,
		vLineWidth: () => 0,
		paddingLeft: () => 0,
		paddingRight: () => 0
	}).style(STYLE_PAGE_FOOTER);
};
/**
* The `recursiveUnwrap` function serves as a utility to convert `pdfmake-wrapper` (v2) objects
* into plain JavaScript objects that are compatible with the core `pdfmake` library.
*
* ### Purpose
* In the project, you are using `pdfmake-wrapper` to build PDF documents. This library provides
* a fluent, class-based API (e.g., `new Txt('...').bold()`, `new Table(...)`). While these classes
* make building PDFs easier, the actual `pdfmake` engine expects a simple, nested object structure
* (the "document definition").
*
* The `recursiveUnwrap` function performs the following tasks:
* 1. **Traverses the Object Tree**: It recursively visits every property of an object or element in an array.
* 2. **Identifies Wrapper Objects**: It looks for objects that have a `content` property and internal
*    metadata (properties starting with `_` like `_text`, `_stack`, etc., or a `data` property).
*    These are characteristic of `pdfmake-wrapper` v2 components.
* 3. **Extracts Raw Content and Preserves Properties**: When it finds such a wrapper, it "unwraps" it
*    by extracting its `content` and merging it with any other public properties (like `colSpan`,
*    `rowSpan`, `border`, `margin`, etc.) that are intended for the final `pdfmake` definition.
* 4. **Preserves Dates**: It specifically checks for and preserves `Date` objects to ensure they
*    aren't mangled during the object traversal.
*
* ### Why it is used
* In your codebase (specifically in `docDefinitions.ts` for DMS and SDM), it is used in two key places:
* - **Footers**:
*   ```typescript
*   pdf.footer((currentPage: number, pageCount: number) =>
*     recursiveUnwrap(pageFooterWithPageNumbers(currentPage, pageCount)),
*   );
*   ```
*   The `pageFooterWithPageNumbers` function returns a `Table` wrapper object. `pdfmake`'s footer
*   callback needs a plain object, so `recursiveUnwrap` is used to convert that `Table` instance
*   into its raw `pdfmake` representation.
* - **Final Document Definition**:
*   ```typescript
*   const docDefinition = recursiveUnwrap(
*     pdf.getDefinition(),
*   ) as TDocDefinition;
*   ```
*   After building the PDF with `PdfMakeWrapper`, `getDefinition()` is called. `recursiveUnwrap`
*   ensures that any remaining wrapper objects within that definition are fully flattened into
*   plain objects before the document is rendered or further modified (like setting `compress` or `version`).
*
* ### Summary of logic
* The core logic identifying a wrapper and merging its properties is:
* ```typescript
* if (obj.content && (keys.some((key) => key.startsWith("_")) || keys.includes("data"))) {
*   const unwrappedContent = recursiveUnwrap(obj.content);
*   // ... logic to merge non-internal properties from obj into unwrappedContent
* }
* ```
* If the object looks like a `pdfmake-wrapper` component, it discards the wrapper and continues
* recursion on the content inside it. This guarantees the final output is a clean, "unwrapped"
* document definition.
*/
function recursiveUnwrap(obj) {
	if (Array.isArray(obj)) return obj.map(recursiveUnwrap);
	if (obj && typeof obj === "object") {
		if (obj instanceof Date) return obj;
		const keys = Object.keys(obj);
		const objAsRecord = obj;
		if (objAsRecord.content && (keys.some((key) => key.startsWith("_")) || keys.includes("data"))) {
			const unwrappedContent = recursiveUnwrap(objAsRecord.content);
			if (typeof unwrappedContent === "object" && unwrappedContent !== null && !Array.isArray(unwrappedContent)) {
				const result = { ...unwrappedContent };
				for (const key of keys) if (!key.startsWith("_") && key !== "content" && key !== "data" && typeof objAsRecord[key] !== "function") result[key] = recursiveUnwrap(objAsRecord[key]);
				return result;
			}
			return unwrappedContent;
		}
		const newObj = {};
		for (const key of keys) newObj[key] = recursiveUnwrap(objAsRecord[key]);
		return newObj;
	}
	return obj;
}
var styles = {
	[STYLE_PAGE_HEADER]: {
		alignment: "left",
		fontSize: 18,
		bold: false,
		margin: [
			40,
			10,
			40,
			10
		],
		color: "#000000",
		font: "Roboto"
	},
	[STYLE_PAGE_FOOTER]: {
		bold: false,
		fontSize: 10,
		margin: [
			40,
			10,
			40,
			0
		],
		color: "#666666",
		alignment: "center",
		font: "ArialNarrow"
	},
	subheader: {
		fontSize: 16,
		bold: true,
		margin: [
			0,
			10,
			0,
			5
		],
		color: "#000000",
		alignment: "left",
		font: "Roboto"
	},
	[STYLE_RMR_TABLE]: {
		alignment: "center",
		margin: [
			0,
			0,
			0,
			0
		],
		fontSize: 9,
		color: "#000000",
		font: "ArialNarrow",
		lineHeight: 1
	},
	[STYLE_PROTOCOL_LABEL$1]: {
		fontSize: 9,
		color: "#000000",
		font: "ArialNarrow",
		alignment: "left"
	},
	[STYLE_TABLE_HEADER]: {
		alignment: "center",
		color: "#000000",
		bold: true,
		fontSize: 9,
		font: "ArialNarrow",
		background: "#f5f5f5",
		fillColor: "#f5f5f5"
	}
};
function messprotokollHeader(text) {
	return new Txt(text).style(STYLE_PAGE_HEADER).alignment("left").fontSize(18).bold().margin([
		40,
		10,
		40,
		10
	]);
}
function createDocDefinitions(reportContent, headerText, pdfInfo) {
	const pdf = new PdfMakeWrapper();
	const pdfInfoWithCreationDate = {
		...pdfInfo,
		creationDate: /* @__PURE__ */ new Date()
	};
	pdf.header(messprotokollHeader(headerText));
	pdf.add(reportContent);
	pdf.footer((currentPage, pageCount) => recursiveUnwrap(pageFooterWithPageNumbers(currentPage, pageCount)));
	pdf.styles(styles);
	pdf.defaultStyle(defaultStyle);
	pdf.pageMargins(PAGE_MARGINS);
	pdf.pageSize("A4");
	pdf.pageOrientation(PAGE_ORIENTATION);
	pdf.info(pdfInfoWithCreationDate);
	const docDefinition = recursiveUnwrap(pdf.getDefinition());
	docDefinition.compress = true;
	docDefinition.version = "1.4";
	return docDefinition;
}
var headerText$1 = "DMS Ergebnisprotokoll";
var pdfInfo$1 = {
	title: "DMS Ergebnisprotokoll",
	author: "RMR",
	subject: "Dehnungsmessstreifen Ergebnisprotokoll"
};
function createDocDefinitionsDMS(model) {
	return createDocDefinitions(createPdfReportContentDMS(model), headerText$1, pdfInfo$1);
}
var germanFormatterWithThousandsGrouping = new Intl.NumberFormat("de-DE", {
	maximumFractionDigits: 3,
	useGrouping: true
});
var germanFormatterWithoutThousandsGrouping = new Intl.NumberFormat("de-DE", {
	maximumFractionDigits: 3,
	useGrouping: false
});
function convertToStringOrEmptyString(val, options = {}) {
	if (typeof val === "string") return val;
	if (typeof val === "number") return (options.noGrouping ? germanFormatterWithoutThousandsGrouping : germanFormatterWithThousandsGrouping).format(val);
	if (val === null || val === void 0) return "";
	return "";
}
function convertToStringOrNotAvailable(val, options = {}) {
	if (typeof val === "string") return val;
	if (typeof val === "number") return (options.noGrouping ? germanFormatterWithoutThousandsGrouping : germanFormatterWithThousandsGrouping).format(val);
	return "n/a";
}
function convertGrad(original) {
	return original.map((item) => convertToStringOrEmptyString(item, { noGrouping: true }));
}
function convertPersonalNrToString(val, show_NOT_AVAILABLE = false) {
	const options = { noGrouping: true };
	return show_NOT_AVAILABLE ? convertToStringOrNotAvailable(val, options) : convertToStringOrEmptyString(val, options);
}
function germanNumberString(num, minDigits = 0) {
	const formatterForGermanNumbers = minDigits === 0 ? new Intl.NumberFormat("de-DE") : new Intl.NumberFormat("de-DE", { minimumFractionDigits: minDigits });
	if (num === null) return "";
	if (typeof num === "number") return formatterForGermanNumbers.format(num);
	else {
		const num2 = parseFloat(num);
		return formatterForGermanNumbers.format(num2);
	}
}
function makeNumberStringWithPromille(numberOrNull) {
	if (numberOrNull === null) return "";
	return `${germanNumberString(numberOrNull)} ‰`;
}
function convertDateTimeFieldsOfProtokoll(sdmOrDms, show_NOT_AVAILABLE = true) {
	const timestamp = (0, import_dayjs_min.default)(sdmOrDms.MessdatumUhrzeit);
	const Messdatum = timestamp.isValid() ? timestamp.format("DD.MM.YYYY") : show_NOT_AVAILABLE ? "n/a" : "";
	const MessUhrzeit = timestamp.isValid() ? timestamp.format("HH:mm:ss") : show_NOT_AVAILABLE ? "n/a" : "";
	const messdatumUhrzeitISO = timestamp.isValid() ? toLocalISOStringWithOffset(sdmOrDms.MessdatumUhrzeit) : show_NOT_AVAILABLE ? "n/a" : "";
	const nullwertMessdatumConverted = (0, import_dayjs_min.default)(sdmOrDms.NullwertMessdatum);
	return {
		Messdatum,
		"Mess-Uhrzeit": MessUhrzeit,
		NullwertMessdatum: nullwertMessdatumConverted.isValid() ? nullwertMessdatumConverted.format("DD.MM.YYYY") : show_NOT_AVAILABLE ? "n/a" : "",
		messdatumUhrzeitISO
	};
}
var convertTimestampToLocalForUI = (isoTimestamp, withComma = true) => {
	const dayjsTimestamp = (0, import_dayjs_min.default)(isoTimestamp);
	const template = withComma ? "DD.MM.YYYY, HH:mm:ss" : "DD.MM.YYYY HH:mm:ss";
	return dayjsTimestamp.isValid() ? dayjsTimestamp.format(template) : "n/a";
};
function getMaxDaysInMonth(month, year) {
	switch (month) {
		case 2:
			if (year !== void 0 && Number.isInteger(year)) return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0 ? 29 : 28;
			return 29;
		case 4:
		case 6:
		case 9:
		case 11: return 30;
		default: return 31;
	}
}
/**
* Validates individual date and time components to ensure they represent a real calendar date and time.
* Prevents silent rollover bugs and guarantees that the values are within permissible ranges.
*/
function paramsAreValidDateValues({ month, day, hour, minute, second, year }) {
	if (!Number.isFinite(month) || !Number.isFinite(day) || !Number.isFinite(hour) || !Number.isFinite(minute) || !Number.isFinite(second)) return false;
	if (year !== void 0 && (!Number.isFinite(year) || !Number.isInteger(year) || year < 0)) return false;
	if (!Number.isInteger(month) || month < 1 || month > 12) return false;
	if (!Number.isInteger(hour) || hour < 0 || hour > 23) return false;
	if (!Number.isInteger(minute) || minute < 0 || minute > 59) return false;
	if (second < 0 || second >= 60) return false;
	if (!Number.isInteger(day) || day < 1) return false;
	if (day > getMaxDaysInMonth(month, year)) return false;
	return true;
}
function isValidDate(date) {
	return date instanceof Date && !Number.isNaN(date.getTime());
}
function makeDateFromYearMonthDayHourMinuteSecond({ year, month, day, hour, minute, second }) {
	let date;
	if (!paramsAreValidDateValues({
		year,
		month,
		day,
		hour,
		minute,
		second
	})) date = /* @__PURE__ */ new Date("invalid-date-string");
	else date = new Date(year, month - 1, day, hour, minute, Math.floor(second), second % 1 * 1e3);
	const isValid = isValidDate(date);
	return [date, isValid];
}
function quadratVon(val) {
	return val * val;
}
var PlausibilitaetNeu$1 = (messwerte, nullwerte) => {
	const deltas = import_lodash.default.zip(messwerte, nullwerte).map(([messw, nullw]) => (nullw ?? 0) - (messw ?? 0));
	const arithmetischesMittel = import_lodash.default.sum(deltas) / 4;
	const [deltaA, deltaB, deltaC, deltaD] = deltas;
	const linkeSeiteDerGleichung = Math.abs(arithmetischesMittel - deltaA + arithmetischesMittel - deltaC);
	const rechteSeiteDerGleichung = Math.abs(arithmetischesMittel - deltaB + arithmetischesMittel - deltaD);
	return Math.abs(linkeSeiteDerGleichung - rechteSeiteDerGleichung);
};
function BerechnungDeltaWerteMesswert_NullwertDMS(laengsdehnungen, nullwertLaengsdehnungen) {
	const kl = 2 / 2.01;
	let doExit = false;
	laengsdehnungen.forEach((val) => {
		if (import_lodash.default.isNil(val)) doExit = true;
	});
	nullwertLaengsdehnungen.forEach((val) => {
		if (import_lodash.default.isNil(val)) doExit = true;
	});
	if (doExit) return {};
	const d_l = import_lodash.default.zip(laengsdehnungen, nullwertLaengsdehnungen).map(([laengsdehnung, nullwertLaengsdehnung]) => {
		return ((laengsdehnung ?? 0) - (nullwertLaengsdehnung ?? 0)) * kl;
	});
	const elm = import_lodash.default.sum(d_l) / 4;
	const elmTausendstel = elm / 1e3;
	const b_l = d_l.map((val) => val - elm);
	const b_l_daneben = [...b_l.slice(-1), ...b_l.slice(0, 3)];
	const bieg = import_lodash.default.zip(b_l, b_l_daneben).map(([b, b_daneben]) => quadratVon(b ?? 0) + quadratVon(b_daneben ?? 0));
	const maxBieg = Math.sqrt(import_lodash.default.max(bieg) ?? 0) / 1e3;
	const plausibilität = PlausibilitaetNeu$1(laengsdehnungen, nullwertLaengsdehnungen);
	return {
		elm: import_lodash.default.round(elmTausendstel, 3),
		deltaBieg: import_lodash.default.round(maxBieg, 3),
		max: import_lodash.default.round((elmTausendstel ?? 0) + (maxBieg ?? 0), 3),
		min: import_lodash.default.round((elmTausendstel ?? 0) - (maxBieg ?? 0), 3),
		plausibilität: import_lodash.default.round(plausibilität, 1)
	};
}
function convertLaengsdehnungen(laengsdehnungen) {
	const [laengsdehnung1, laengsdehnung2, laengsdehnung3, laengsdehnung4] = laengsdehnungen;
	return [
		convertToStringOrEmptyString(laengsdehnung1),
		convertToStringOrEmptyString(laengsdehnung2),
		convertToStringOrEmptyString(laengsdehnung3),
		convertToStringOrEmptyString(laengsdehnung4)
	];
}
function convertUmfangsdehnungen(umfangsdehnung1, umfangsdehnung4) {
	return [
		convertToStringOrEmptyString(umfangsdehnung1),
		null,
		null,
		convertToStringOrEmptyString(umfangsdehnung4)
	];
}
function convertDmsDataForProtokollDMS(dms, show_NOT_AVAILABLE = true) {
	const dateTimeValues = convertDateTimeFieldsOfProtokoll(dms, show_NOT_AVAILABLE);
	const { biegeanteil_promille, laengsdehnung_promille, plausibilität } = calculatedValuesDMS([
		dms.Laengsdehnung1,
		dms.Laengsdehnung2,
		dms.Laengsdehnung3,
		dms.Laengsdehnung4
	], [
		dms.NullwertLaengsdehnung1,
		dms.NullwertLaengsdehnung2,
		dms.NullwertLaengsdehnung3,
		dms.NullwertLaengsdehnung4
	]);
	return {
		...dateTimeValues,
		Messstelle: dms.Messstelle.toString(),
		PersonalNr: convertPersonalNrToString(dms.PersonalNr, show_NOT_AVAILABLE),
		Wetter: show_NOT_AVAILABLE ? convertToStringOrNotAvailable(dms.Wetter) : convertToStringOrEmptyString(dms.Wetter),
		Temperatur: germanNumberString(dms.Temperatur, 1),
		Leitungsdruck: germanNumberString(dms.Leitungsdruck, 2),
		Bemerkungen: convertToStringOrEmptyString(dms.Bemerkungen),
		Laengsdehnung: convertLaengsdehnungen([
			dms.Laengsdehnung1,
			dms.Laengsdehnung2,
			dms.Laengsdehnung3,
			dms.Laengsdehnung4
		]),
		Umfangsdehnung: convertUmfangsdehnungen(dms.Umfangsdehnung1, dms.Umfangsdehnung4),
		IsowertLaengsdehnung: convertLaengsdehnungen([
			dms.IsowertLaengsdehnung1,
			dms.IsowertLaengsdehnung2,
			dms.IsowertLaengsdehnung3,
			dms.IsowertLaengsdehnung4
		]),
		IsowertUmfangsdehnung: convertUmfangsdehnungen(dms.IsowertUmfangsdehnung1, dms.IsowertUmfangsdehnung4),
		"Mess-Anlass": convertToStringOrEmptyString(dms["Mess-Anlass"]),
		KriteriumPressung: makeNumberStringWithPromille(dms.KriteriumPressung),
		KriteriumZerrung: makeNumberStringWithPromille(dms.KriteriumZerrung),
		Grad: convertGrad([
			dms.Grad1,
			dms.Grad2,
			dms.Grad3,
			dms.Grad4
		]),
		NullwertLaengsdehnung: convertLaengsdehnungen([
			dms.NullwertLaengsdehnung1,
			dms.NullwertLaengsdehnung2,
			dms.NullwertLaengsdehnung3,
			dms.NullwertLaengsdehnung4
		]),
		NullwertUmfangsdehnung: convertUmfangsdehnungen(dms.NullwertUmfangsdehnung1, dms.NullwertUmfangsdehnung4),
		NullwertBemerkungen: convertToStringOrEmptyString(dms.NullwertBemerkungen),
		Berechnet_Alt_MaximaleLaengsdehnung: convertToStringOrEmptyString(dms.Berechnet_Alt_MaximaleLaengsdehnung),
		Berechnet_Alt_Maximalwert: convertToStringOrEmptyString(dms.Berechnet_Alt_Maximalwert),
		Berechnet_Alt_Minimalwert: convertToStringOrEmptyString(dms.Berechnet_Alt_Minimalwert),
		Berechnet_Alt_Delta: convertToStringOrEmptyString(dms.Berechnet_Alt_Delta),
		Berechnet_Alt_Plausibilität: convertToStringOrEmptyString(dms.Berechnet_Alt_Plausibilität),
		biegeanteil_promille,
		laengsdehnung_promille,
		plausibilität
	};
}
function calculatedValuesDMS(laengsdehnung, nullwertLaengsdehnung) {
	const { elm, deltaBieg, plausibilität } = BerechnungDeltaWerteMesswert_NullwertDMS(laengsdehnung, nullwertLaengsdehnung);
	return {
		biegeanteil_promille: makeNumberStringWithPromille(deltaBieg ?? null) ?? "",
		laengsdehnung_promille: makeNumberStringWithPromille(elm ?? null) ?? "",
		plausibilität: `${plausibilität ?? ""}`
	};
}
function fixMessdatum$1(messdatum) {
	return convertDateToFormattedString(messdatum, "n/a", true);
}
function convertDmsNullwerteForReport(nullwerteOriginal) {
	if (!nullwerteOriginal) return {};
	return {
		Messstelle: nullwerteOriginal.Messstelle.toString(),
		Messdatum: fixMessdatum$1(nullwerteOriginal.Messdatum),
		"Mess-Anlass": convertToStringOrEmptyString(nullwerteOriginal["Mess-Anlass"]),
		KriteriumPressung: convertToStringOrEmptyString(nullwerteOriginal.KriteriumPressung),
		KriteriumZerrung: convertToStringOrEmptyString(nullwerteOriginal.KriteriumZerrung),
		Grad: convertGrad([
			nullwerteOriginal.Grad1,
			nullwerteOriginal.Grad2,
			nullwerteOriginal.Grad3,
			nullwerteOriginal.Grad4
		]),
		Laengsdehnung: convertLaengsdehnungen([
			nullwerteOriginal.Laengsdehnung1,
			nullwerteOriginal.Laengsdehnung2,
			nullwerteOriginal.Laengsdehnung3,
			nullwerteOriginal.Laengsdehnung4
		]),
		Umfangsdehnung: convertUmfangsdehnungen(nullwerteOriginal.Umfangsdehnung1, nullwerteOriginal.Umfangsdehnung4),
		Bemerkungen: convertToStringOrEmptyString(nullwerteOriginal.Bemerkungen),
		Wandstaerke: convertToStringOrEmptyString(nullwerteOriginal.Wandstaerke)
	};
}
async function addNullwerteDMS(pc, db) {
	const { current: { Messstelle } } = pc;
	const nullwerte = convertDmsNullwerteForReport(await db.fetchNullwerteForMessstelle(Messstelle, "DMS"));
	return {
		...pc,
		nullwerte
	};
}
var messungTyp$1 = "DMS";
function getIsowertMessungen(protokollDMS) {
	return {
		laengsdehnung: protokollDMS.IsowertLaengsdehnung,
		umfangsdehnung: protokollDMS.IsowertUmfangsdehnung
	};
}
function getDehnungsMessungen(protokollDMS) {
	return {
		laengsdehnung: protokollDMS.Laengsdehnung,
		umfangsdehnung: protokollDMS.Umfangsdehnung
	};
}
function empty_dms_messwerte_set() {
	const PLACEHOLDER_FOR_EMPTY_VALUE = null;
	return {
		laengsdehnung: [
			PLACEHOLDER_FOR_EMPTY_VALUE,
			PLACEHOLDER_FOR_EMPTY_VALUE,
			PLACEHOLDER_FOR_EMPTY_VALUE,
			PLACEHOLDER_FOR_EMPTY_VALUE
		],
		umfangsdehnung: [
			PLACEHOLDER_FOR_EMPTY_VALUE,
			null,
			null,
			PLACEHOLDER_FOR_EMPTY_VALUE
		]
	};
}
function empty_dms_messwerte_set_and_datum() {
	return {
		datum: "n/a",
		...empty_dms_messwerte_set()
	};
}
function translateAktuelleMessung(pcn) {
	const { current } = pcn;
	const messDatum = current.Messdatum;
	const messUhrzeit = current["Mess-Uhrzeit"];
	const leitungsdruck = current.Leitungsdruck;
	const isolationsMessung = getIsowertMessungen(current);
	const dehnungsMessung = getDehnungsMessungen(current);
	const messmarken = current.Grad;
	const aussentemperatur = current.Temperatur;
	const bemerkungen = current.Bemerkungen || "";
	const kriteriumPressung = current.KriteriumPressung || "";
	const kriteriumZerrung = current.KriteriumZerrung || "";
	const wetter = current.Wetter || "";
	const nr = current.Messstelle;
	const personalNr = current.PersonalNr;
	return {
		aussentemperatur,
		bemerkungen,
		biegeanteil_promille: current.biegeanteil_promille,
		laengsdehnung_promille: current.laengsdehnung_promille,
		dehnungsMessung,
		isolationsMessung,
		kriteriumPressung,
		kriteriumZerrung,
		leitungsdruck,
		messDatum,
		messmarken,
		messUhrzeit,
		messungTyp: messungTyp$1,
		nr,
		personalNr,
		plausibilität: current.plausibilität,
		wetter
	};
}
function extractLetzteMessung(pcn) {
	const previousOrNone = pcn.previous;
	return previousOrNone ? {
		datum: previousOrNone.Messdatum,
		dehnungsMessung: getDehnungsMessungen(previousOrNone),
		isolationsMessung: getIsowertMessungen(previousOrNone)
	} : {
		datum: "n/a",
		dehnungsMessung: empty_dms_messwerte_set(),
		isolationsMessung: empty_dms_messwerte_set()
	};
}
function extractNullwertMessung(pcn) {
	const { current } = pcn;
	return {
		datum: current.NullwertMessdatum || "n/a",
		dehnungsMessung: {
			laengsdehnung: current.NullwertLaengsdehnung,
			umfangsdehnung: current.NullwertUmfangsdehnung
		}
	};
}
function getNordWestHomberg(idMessstelle) {
	const idAsNumber = typeof idMessstelle === "number" ? idMessstelle : Number.parseInt(idMessstelle, 10);
	if (Number.isNaN(idAsNumber)) return " ";
	if (idAsNumber <= 1800) return "Nord";
	if (idAsNumber <= 5559) return "West";
	return "Homberg";
}
function extractHeadData$1(pcn) {
	const { aussentemperatur, leitungsdruck, messungTyp, messDatum, messUhrzeit, nr, wetter } = translateAktuelleMessung(pcn);
	return {
		aussentemperatur,
		bereich: getNordWestHomberg(nr),
		leitungsdruck,
		messungTyp,
		messDatum,
		messUhrzeit,
		nr,
		wetter
	};
}
function extractBottomData$1(pcn) {
	const { bemerkungen, biegeanteil_promille, kriteriumPressung, kriteriumZerrung, personalNr, laengsdehnung_promille, plausibilität } = translateAktuelleMessung(pcn);
	return {
		bemerkungen,
		gemessenDurch: "",
		personalNr,
		kriteriumPressung,
		kriteriumZerrung,
		biegeanteil_promille,
		laengsdehnung_promille,
		plausibilität
	};
}
function extractIsolationsmessungData(pcn) {
	const aktuelleMessung = translateAktuelleMessung(pcn);
	const letzteMessung = extractLetzteMessung(pcn);
	return {
		aktuelleMessung: {
			laengsdehnung: aktuelleMessung.isolationsMessung.laengsdehnung,
			umfangsdehnung: aktuelleMessung.isolationsMessung.umfangsdehnung
		},
		letzteMessung: letzteMessung.datum ? {
			datum: letzteMessung.datum,
			laengsdehnung: letzteMessung.isolationsMessung.laengsdehnung,
			umfangsdehnung: letzteMessung.isolationsMessung.umfangsdehnung
		} : empty_dms_messwerte_set_and_datum(),
		messmarken: aktuelleMessung.messmarken
	};
}
function extractDehnungsMessungData$1(pc) {
	const aktuelleMessung = translateAktuelleMessung(pc);
	const letzteMessung = extractLetzteMessung(pc);
	const nullwertMessung = extractNullwertMessung(pc);
	return {
		aktuelleMessung: {
			laengsdehnung: aktuelleMessung.dehnungsMessung.laengsdehnung,
			umfangsdehnung: aktuelleMessung.dehnungsMessung.umfangsdehnung
		},
		letzteMessung: letzteMessung.datum ? {
			datum: letzteMessung.datum || "n/a",
			laengsdehnung: letzteMessung.dehnungsMessung.laengsdehnung,
			umfangsdehnung: letzteMessung.dehnungsMessung.umfangsdehnung
		} : empty_dms_messwerte_set_and_datum(),
		nullwertMessung: nullwertMessung.datum ? {
			datum: nullwertMessung.datum,
			laengsdehnung: nullwertMessung.dehnungsMessung.laengsdehnung,
			umfangsdehnung: nullwertMessung.dehnungsMessung.umfangsdehnung
		} : empty_dms_messwerte_set_and_datum(),
		messmarken: aktuelleMessung.messmarken
	};
}
function createDocModelDMS(pc) {
	return {
		head: extractHeadData$1(pc),
		isolationsMessung: extractIsolationsmessungData(pc),
		dehnungsMessung: extractDehnungsMessungData$1(pc),
		bottom: extractBottomData$1(pc)
	};
}
var EmptyMessprotokollFactoryDms = class {
	constructor(dbService, messStelle, messtyp) {
		this.dbService = dbService;
		this.messtyp = messtyp;
		this.messStelle = messStelle;
		/**
		*  example for testing:
		*  If we want to create a completely blank Messprotokoll
		*  — without a corresponding Nullwerte entry —
		*  for a non-existent Messstelle ‘300’
		
		this.messStelle = (
		300
		// Sample demo: If we want to create a completely blank Messprotokoll
		// — without a corresponding Nullwerte entry —
		// for a non-existent Messstelle ‘300’
		);
		*/
	}
	runStream() {
		const stream = from(this.dbService.fetchLatestProtokollForMessstelle(this.messStelle, this.messtyp)).pipe(startWith(createEmptyProtokollDMSOriginal(this.messStelle)), endWith(createEmptyProtokollDMSOriginal(this.messStelle)), map((original) => convertDmsDataForProtokollDMS(original, false)), pairwise(), map(combinePreviousAndCurrent), map((pcn) => addNullwerteDMS(pcn, this.dbService)), takeLast(1), map(copyTheValuesFromNullwerte$1), map(createDocModelDMS), map(createDocDefinitionsDMS), map(createOneDocumentAsBuffer));
		return first(stream);
	}
};
function copyTheValuesFromNullwerte$1(original) {
	const emptyMesswerte = empty_dms_messwerte_set();
	const emptyLaengsdehnung = emptyMesswerte.laengsdehnung;
	const emptyUmfangsdehnung = emptyMesswerte.umfangsdehnung;
	original.current.NullwertMessdatum = convertToStringOrEmptyString(original.nullwerte?.Messdatum);
	original.current.NullwertBemerkungen = convertToStringOrEmptyString(original.nullwerte?.Bemerkungen);
	original.current.NullwertLaengsdehnung = original.nullwerte?.Laengsdehnung ?? emptyLaengsdehnung;
	original.current.NullwertUmfangsdehnung = original.nullwerte?.Umfangsdehnung ?? emptyUmfangsdehnung;
	return original;
}
function createEmptyProtokollSDMOriginal(Messstelle) {
	return {
		Messstelle,
		MessdatumUhrzeit: null,
		Temperatur: null,
		B3_A: null,
		B3_B: null,
		B3_C: null,
		B3_D: null,
		B2_A: null,
		B2_B: null,
		B2_C: null,
		B2_D: null,
		NullwertMessdatum: null,
		"Mess-Anlass": null,
		KriteriumPressung: null,
		KriteriumZerrung: null,
		Temperaturvergleichsstab: null,
		PositionAMessmarke: null,
		NullwertB3_A: null,
		NullwertB3_B: null,
		NullwertB3_C: null,
		NullwertB3_D: null,
		NullwertB2_A: null,
		NullwertB2_B: null,
		NullwertB2_C: null,
		NullwertB2_D: null,
		NullwertBemerkungen: null,
		Berechnet_Alt_MaximaleLaengsdehnung: null,
		Berechnet_Alt_Maximalwert: null,
		Berechnet_Alt_Minimalwert: null,
		Berechnet_Alt_Delta: null,
		Berechnet_Alt_Plausibilität: null
	};
}
var nullMargin = [
	0,
	0,
	0,
	0
];
var LIGHT = "LIGHT";
var STRONG = "STRONG";
var STYLE_PROTOCOL_LABEL = "protocol_label";
function marginForLabel(border) {
	return border ? [
		0,
		5,
		0,
		0
	] : [
		0,
		2,
		0,
		0
	];
}
var HorizontalLine = class extends Table {
	constructor(options = {}) {
		const { text, marginTop, marginBottom, border = LIGHT } = options;
		const lineColor = {
			LIGHT: "#aaa",
			NORMAL: "black",
			STRONG: "black"
		}[border];
		const lineWidth = {
			LIGHT: .5,
			NORMAL: .5,
			STRONG: 1
		}[border];
		super([[new Cell(new Txt(text || ""))]]);
		this.widths(["*"]).margin([
			0,
			marginTop ?? 10,
			0,
			marginBottom ?? 0
		]).layout({
			hLineWidth: (i) => i === 1 ? lineWidth : 0,
			vLineWidth: () => 0,
			hLineColor: () => lineColor,
			vLineColor: () => "white"
		});
	}
};
function horizontalLine(options = {}) {
	return new HorizontalLine(options);
}
function renderLabelElement(label, border, bold = false, withColon = true) {
	const labelText = label || "";
	const txt = new Txt(withColon ? `${labelText}:` : labelText).style(STYLE_PROTOCOL_LABEL).margin(marginForLabel(border));
	if (bold) txt.bold();
	return txt;
}
function renderValueElement(value, border, width, isCentered = true, bold = null) {
	const lineWidthMap = {
		LIGHT: .5,
		STRONG: 1,
		NORMAL: .5
	};
	const lineColorMap = {
		LIGHT: "#aaa",
		STRONG: "black",
		NORMAL: "black"
	};
	const lineWidth = lineWidthMap[border || "LIGHT"];
	const lineColor = lineColorMap[border || "NORMAL"];
	const txt = new Txt(value.toString()).fontSize(12).lineHeight(1);
	if (isCentered) txt.alignment("center");
	if (!import_lodash.default.isNil(bold) ? bold : border === "STRONG") txt.bold();
	txt.color("black");
	if (!border) return txt;
	return new Table([[new Cell(txt)]]).widths([width]).dontBreakRows(true).layout({
		hLineWidth: () => lineWidth,
		vLineWidth: () => lineWidth,
		hLineColor: () => lineColor,
		vLineColor: () => lineColor,
		paddingTop: () => 2,
		paddingBottom: () => 2,
		paddingLeft: () => 2,
		paddingRight: () => 2
	});
}
function renderLabelValuePair(label, value, border = null, bold = null, width = null, labelIsBold = false) {
	return basicRenderLabelValuePair(label, value, border, width || (label === "DMS" ? 50 : 80), bold, labelIsBold);
}
function basicRenderLabelValuePair(label, value, border, width, bold = null, labelIsBold = false) {
	return [renderLabelElement(label, border, labelIsBold), renderValueElement(value, border, width, true, bold)];
}
function renderInnerDatumElement(date) {
	return new Table([basicRenderLabelValuePair("Datum", date || " ", LIGHT, 50)]).widths([25, 55]).margin([
		0,
		0,
		0,
		0
	]).layout("noBorders");
}
var MARGIN = [
	0,
	10,
	0,
	0
];
var WIDTHS = [
	60,
	60,
	60,
	60
];
function tableHeadRow(quadrupel, border = "LIGHT") {
	const width = 60;
	return quadrupel.map((value) => renderValueElement(value || "", border, width));
}
function tableWrapper(firstColumnElem, body, withTopMargin = true, shiftFirstColumn = true, widthOfFirstColumn = 100) {
	const marginForSecondColumn = withTopMargin ? MARGIN : nullMargin;
	const marginForFirstColumn = [...marginForSecondColumn];
	if (shiftFirstColumn) marginForFirstColumn[1] = marginForFirstColumn[1] + 5;
	return new Columns([new Stack(firstColumnElem || []).margin(marginForFirstColumn).width(widthOfFirstColumn), new Table(body).widths(WIDTHS).dontBreakRows(true).layout("noBorders").margin(marginForSecondColumn)]).columnGap(10);
}
function basicMesswerteRowTopAligned(border, values, bold = false) {
	const width = 60;
	return values.map((value) => import_lodash.default.isNil(value) ? null : renderValueElement(value, border, width, true, bold));
}
function basicMesswerteRowBottomAligned(border, values, bold = false) {
	const width = 60;
	return values.map((value) => import_lodash.default.isNil(value) ? null : [new Txt(""), renderValueElement(value, border, width, true, bold)]);
}
var TITLE$1 = "Dehnungsmessung";
function createPdfDataForDehnungsmessungBlockSDM(param) {
	const { letzteMessung, aktuelleMessung } = param;
	return new Stack([
		renderLabelElement(TITLE$1, STRONG, true, false),
		tableWrapper(["Messmarken:"], [tableHeadRow([
			"A",
			"B",
			"C",
			"D"
		], null)], true, true, 120),
		tableWrapper([renderLabelElement("Letzte Messung", null, false), renderInnerDatumElement(letzteMessung.datum || "n/a")], [basicMesswerteRowBottomAligned("LIGHT", [
			letzteMessung.A || null,
			letzteMessung.B || null,
			letzteMessung.C || null,
			letzteMessung.D || null
		])], true, false, 120),
		tableWrapper(aktuelleMessung.datum ? [renderLabelElement("Aktuelle Messung", null, true), renderInnerDatumElement(aktuelleMessung.datum)] : [renderLabelElement("Aktuelle Messung", null, true, true).margin([
			0,
			5,
			0,
			0
		])], [aktuelleMessung.datum ? basicMesswerteRowBottomAligned("STRONG", [
			aktuelleMessung.A,
			aktuelleMessung.B,
			aktuelleMessung.C,
			aktuelleMessung.D
		], true) : basicMesswerteRowTopAligned("STRONG", [
			aktuelleMessung.A,
			aktuelleMessung.B,
			aktuelleMessung.C,
			aktuelleMessung.D
		])], true, false, 120)
	]);
}
var TABLE_WIDTHS = [
	80,
	100,
	80,
	"auto"
];
var TABLE_WIDTHS2 = [
	120,
	100,
	80,
	"auto"
];
var LabelValueRow = class {
	constructor() {
		this.cells = [];
	}
	add(label, value, border, width = null) {
		this.cells.push(...renderLabelValuePair(label, value ?? " ", border, null, width));
		return this;
	}
	addEmpty() {
		this.cells.push(new Txt(""), new Txt(""));
		return this;
	}
	get row() {
		return this.cells;
	}
};
var createPdfDataForHeadBlockSDM = (data) => {
	const { messungTyp, nr, bereich, messDatum, messUhrzeit, wetter, rohrTemperatur, temperaturVergleichsStab } = data;
	const formattedUhrzeit = messUhrzeit.split(":").slice(0, 2).join(":");
	const table1 = new Table([new LabelValueRow().add(messungTyp, nr, LIGHT).add("Bereich", bereich, LIGHT).row, new LabelValueRow().add("Messdatum", messDatum, STRONG).add("Mess-Uhrzeit", formattedUhrzeit, STRONG).row]);
	table1.widths(TABLE_WIDTHS).layout("noBorders").margin([
		0,
		0,
		0,
		0
	]).bold();
	const table2 = new Table([
		new LabelValueRow().add("Wetter", wetter, STRONG, 150).addEmpty().row,
		new LabelValueRow().add("Rohrtemperatur", rohrTemperatur, STRONG, 150).addEmpty().row,
		new LabelValueRow().add("Temperaturvergleichsstab", temperaturVergleichsStab, STRONG, 150).addEmpty().row
	]);
	table2.widths(TABLE_WIDTHS2).layout("noBorders").margin([
		0,
		10,
		0,
		0
	]).bold();
	return [table1, table2];
};
var TITLE = "Nullwerte";
var WIDTH_OF_FIRST_COLUMN = 120;
function createPdfDataForNullwerteBlockSDM(params) {
	return new Stack([
		renderLabelElement(TITLE, STRONG, true, false),
		tableWrapper([renderInnerDatumElement(params.datum || "n/a")], [[new Txt("Anlass:").bold().margin([
			0,
			8.5,
			0,
			0
		]), renderValueElement(params.anlass, "LIGHT", 200, false).margin(5)]], true, true, WIDTH_OF_FIRST_COLUMN),
		tableWrapper(["Messmarken:"], [tableHeadRow([
			"A",
			"B",
			"C",
			"D"
		], null)], true, true, WIDTH_OF_FIRST_COLUMN),
		tableWrapper(["Nullmess. mit Gerät B2:"], [basicMesswerteRowTopAligned("LIGHT", [
			params.B2.A,
			params.B2.B,
			params.B2.C,
			params.B2.D
		])], true, true, WIDTH_OF_FIRST_COLUMN),
		tableWrapper(["Nullmess. mit Gerät B3:"], [basicMesswerteRowTopAligned("LIGHT", [
			params.B3.A,
			params.B3.B,
			params.B3.C,
			params.B3.D
		])], true, true, WIDTH_OF_FIRST_COLUMN)
	]);
}
function renderEmptyITextPair() {
	return [new Txt(""), new Txt("")];
}
function renderRowFromArray(pairsOfDict, options = {}) {
	const { border, isBold = true, labelIsBold = true, widthOfValueBox = null } = options;
	return pairsOfDict.map((elem) => {
		if (elem === null) return renderEmptyITextPair();
		const [label, value] = elem;
		return renderLabelValuePair(label, value, border, isBold, widthOfValueBox, labelIsBold);
	}).flat();
}
function nettoText(textOrElse) {
	return `${textOrElse}`.trim();
}
var MARGIN_TOP = 30;
function renderPdfDataForBottomBlock(modelData) {
	return [
		renderBemerkungenRow(modelData),
		renderValuesTable(modelData),
		renderGemessenDurchRow(modelData)
	];
}
function renderBemerkungenRow(modelData) {
	const { bemerkungen } = modelData;
	const nTextBemerkungen = nettoText(bemerkungen);
	return new Table([[new Txt("Bemerkungen:").style(STYLE_PROTOCOL_LABEL).margin([
		0,
		nTextBemerkungen ? 4 : 0,
		0,
		0
	]), horizontalLine({
		text: nTextBemerkungen,
		marginTop: nTextBemerkungen ? -3 : 6,
		border: LIGHT
	})]]).widths([80, "*"]).layout("noBorders").margin([
		0,
		MARGIN_TOP,
		0,
		0
	]);
}
function renderGemessenDurchRow(modelData) {
	const { gemessenDurch, personalNr } = modelData;
	const nTextGemessenDurch = nettoText(gemessenDurch);
	const nTextPersonalNr = nettoText(personalNr ?? "");
	return new Table([[
		new Txt("gemessen durch:").style(STYLE_PROTOCOL_LABEL).margin([
			0,
			4,
			0,
			0
		]),
		horizontalLine({
			text: nTextGemessenDurch,
			marginTop: nTextGemessenDurch ? 0 : 12,
			border: LIGHT
		}),
		new Txt("Personal-Nr:").style(STYLE_PROTOCOL_LABEL).margin([
			0,
			nTextPersonalNr ? 4 : 0,
			0,
			0
		]),
		renderValueElement(nTextPersonalNr, LIGHT, 90)
	]]).widths([
		80,
		205,
		80,
		80
	]).layout("noBorders").margin([
		0,
		MARGIN_TOP,
		0,
		0
	]);
}
function renderValuesTable(modelData) {
	const options = {
		border: void 0,
		isBold: false,
		labelIsBold: false
	};
	return new Table([
		renderRowFromArray([
			["KriteriumPressung", modelData.kriteriumPressung],
			null,
			["Längsdehnung", modelData.laengsdehnung_promille]
		], options),
		renderRowFromArray([
			["KriteriumZerrung", modelData.kriteriumZerrung],
			null,
			["Biegeanteil", modelData.biegeanteil_promille]
		], options),
		renderRowFromArray([
			null,
			null,
			["Plausibilität", modelData.plausibilität]
		], options)
	]).widths([
		80,
		100,
		50,
		40,
		80,
		100
	]).layout("noBorders").margin([
		0,
		MARGIN_TOP,
		0,
		0
	]);
}
function createPdfReportContentSDM(model) {
	return new Stack([
		...createPdfDataForHeadBlockSDM(model.head),
		horizontalLine({
			marginTop: 2.5,
			marginBottom: 7.5
		}),
		createPdfDataForNullwerteBlockSDM(model.nullwerte),
		horizontalLine({
			marginTop: 2.5,
			marginBottom: 7.5
		}),
		createPdfDataForDehnungsmessungBlockSDM(model.dehnungsMessung),
		horizontalLine({
			marginTop: 2.5,
			marginBottom: 5
		}),
		...renderPdfDataForBottomBlock(model.bottom)
	]);
}
var headerText = "SDM Ergebnisprotokoll";
var pdfInfo = {
	title: "SDM Ergebnisprotokoll",
	author: "RMR",
	subject: "SDM Ergebnisprotokoll"
};
function createDocDefinitionsSDM(model) {
	return createDocDefinitions(createPdfReportContentSDM(model), headerText, pdfInfo);
}
var PlausibilitaetNeu = (messwerte, nullwerte) => {
	const deltas = import_lodash.default.zip(messwerte, nullwerte).map(([messw, nullw]) => (nullw ?? 0) - (messw ?? 0));
	const arithmetischesMittel = import_lodash.default.sum(deltas) / 4;
	const [deltaA, deltaB, deltaC, deltaD] = deltas;
	const linkeSeiteDerGleichung = Math.abs(arithmetischesMittel - deltaA + arithmetischesMittel - deltaC);
	const rechteSeiteDerGleichung = Math.abs(arithmetischesMittel - deltaB + arithmetischesMittel - deltaD);
	return Math.abs(linkeSeiteDerGleichung - rechteSeiteDerGleichung);
};
function BerechnungDeltaWerteMesswert_NullwertSDM(B2, nullwerteB2) {
	let doExit = false;
	Object.values(B2).forEach((val) => {
		if (import_lodash.default.isNil(val)) doExit = true;
	});
	Object.values(nullwerteB2).forEach((val) => {
		if (import_lodash.default.isNil(val)) doExit = true;
	});
	if (doExit) return {};
	const deltaM1 = import_lodash.default.zip(Object.values(B2), Object.values(nullwerteB2)).map(([wert, nullwert]) => wert - nullwert);
	const mittelwert = import_lodash.default.sum(deltaM1) / deltaM1.length;
	const biegeAnteilAbs = deltaM1.map((val) => val - mittelwert).map((val) => Math.abs(val));
	const PaarweiseHoechsteAktuelleWerte_0_2 = import_lodash.default.max([biegeAnteilAbs[0], biegeAnteilAbs[2]]);
	const PaarweiseHoechsteAktuelleWerte_1_3 = import_lodash.default.max([biegeAnteilAbs[1], biegeAnteilAbs[3]]);
	const summeDerQuadrate = PaarweiseHoechsteAktuelleWerte_0_2 * PaarweiseHoechsteAktuelleWerte_0_2 + PaarweiseHoechsteAktuelleWerte_1_3 * PaarweiseHoechsteAktuelleWerte_1_3;
	const wurzelAusSummeDerQuadrate = Math.sqrt(summeDerQuadrate);
	const mittlereAenderung = mittelwert / 20;
	const BiegeAnteilErgebnis = wurzelAusSummeDerQuadrate / 20;
	return {
		deltaBieg: import_lodash.default.round(BiegeAnteilErgebnis, 3),
		elm: import_lodash.default.round(mittlereAenderung, 3),
		max: import_lodash.default.round(mittlereAenderung + BiegeAnteilErgebnis, 3),
		min: import_lodash.default.round(mittlereAenderung - BiegeAnteilErgebnis, 3),
		plausibilität: PlausibilitaetNeu(Object.values(B2), Object.values(nullwerteB2))
	};
}
function convertSdmDataForProtocol(sdm, show_NOT_AVAILABLE = true) {
	const dateTimeValues = convertDateTimeFieldsOfProtokoll(sdm, show_NOT_AVAILABLE);
	const { biegeanteil_promille, laengsdehnung_promille, plausibilität } = calculatedValuesSDM({
		A: sdm.B2_A,
		B: sdm.B2_B,
		C: sdm.B2_C,
		D: sdm.B2_D
	}, {
		A: sdm.NullwertB2_A,
		B: sdm.NullwertB2_B,
		C: sdm.NullwertB2_C,
		D: sdm.NullwertB2_D
	});
	return {
		...dateTimeValues,
		Messstelle: sdm.Messstelle.toString(),
		PersonalNr: convertPersonalNrToString(sdm.PersonalNr, show_NOT_AVAILABLE),
		Wetter: show_NOT_AVAILABLE ? convertToStringOrNotAvailable(sdm.Wetter) : convertToStringOrEmptyString(sdm.Wetter),
		Temperatur: germanNumberString(sdm.Temperatur, 1),
		Bemerkungen: convertToStringOrEmptyString(sdm.Bemerkungen),
		B3: {
			A: convertToStringOrEmptyString(sdm.B3_A),
			B: convertToStringOrEmptyString(sdm.B3_B),
			C: convertToStringOrEmptyString(sdm.B3_C),
			D: convertToStringOrEmptyString(sdm.B3_D)
		},
		B2: {
			A: convertToStringOrEmptyString(sdm.B2_A),
			B: convertToStringOrEmptyString(sdm.B2_B),
			C: convertToStringOrEmptyString(sdm.B2_C),
			D: convertToStringOrEmptyString(sdm.B2_D)
		},
		"Mess-Anlass": convertToStringOrEmptyString(sdm["Mess-Anlass"]),
		KriteriumPressung: makeNumberStringWithPromille(sdm.KriteriumPressung),
		KriteriumZerrung: makeNumberStringWithPromille(sdm.KriteriumZerrung),
		Temperaturvergleichsstab: convertToStringOrEmptyString(sdm.Temperaturvergleichsstab),
		PositionAMessmarke: convertToStringOrEmptyString(sdm.PositionAMessmarke),
		NullwertB3: {
			A: convertToStringOrEmptyString(sdm.NullwertB3_A),
			B: convertToStringOrEmptyString(sdm.NullwertB3_B),
			C: convertToStringOrEmptyString(sdm.NullwertB3_C),
			D: convertToStringOrEmptyString(sdm.NullwertB3_D)
		},
		NullwertB2: {
			A: convertToStringOrEmptyString(sdm.NullwertB2_A),
			B: convertToStringOrEmptyString(sdm.NullwertB2_B),
			C: convertToStringOrEmptyString(sdm.NullwertB2_C),
			D: convertToStringOrEmptyString(sdm.NullwertB2_D)
		},
		NullwertBemerkungen: convertToStringOrEmptyString(sdm.NullwertBemerkungen),
		Berechnet_Alt_MaximaleLaengsdehnung: convertToStringOrEmptyString(sdm.Berechnet_Alt_MaximaleLaengsdehnung),
		Berechnet_Alt_Maximalwert: convertToStringOrEmptyString(sdm.Berechnet_Alt_Maximalwert),
		Berechnet_Alt_Minimalwert: convertToStringOrEmptyString(sdm.Berechnet_Alt_Minimalwert),
		Berechnet_Alt_Delta: convertToStringOrEmptyString(sdm.Berechnet_Alt_Delta),
		Berechnet_Alt_Plausibilität: convertToStringOrEmptyString(sdm.Berechnet_Alt_Plausibilität),
		biegeanteil_promille,
		laengsdehnung_promille,
		plausibilität
	};
}
function calculatedValuesSDM(B2, NullwertB2) {
	const { deltaBieg: biegeanteil_promille_raw, elm: laengsdehnung_promille_raw, plausibilität } = BerechnungDeltaWerteMesswert_NullwertSDM(B2, NullwertB2);
	const laengsdehnung_promille = import_lodash.default.isNil(laengsdehnung_promille_raw) ? "" : makeNumberStringWithPromille(laengsdehnung_promille_raw);
	return {
		biegeanteil_promille: import_lodash.default.isNil(biegeanteil_promille_raw) ? "" : makeNumberStringWithPromille(biegeanteil_promille_raw),
		laengsdehnung_promille,
		plausibilität: import_lodash.default.isNil(plausibilität) ? "" : `${plausibilität}`
	};
}
function fixMessdatum(messdatum) {
	return convertDateToFormattedString(messdatum, "n/a", true);
}
function convertSdmNullwerteForReport(nullwerteOriginal) {
	if (!nullwerteOriginal) return {};
	return {
		Messstelle: nullwerteOriginal.Messstelle.toString(),
		Messdatum: fixMessdatum(nullwerteOriginal.Messdatum),
		"Mess-Anlass": convertToStringOrEmptyString(nullwerteOriginal["Mess-Anlass"]),
		KriteriumPressung: convertToStringOrEmptyString(nullwerteOriginal.KriteriumPressung),
		KriteriumZerrung: convertToStringOrEmptyString(nullwerteOriginal.KriteriumZerrung),
		Temperaturvergleichsstab: convertToStringOrEmptyString(nullwerteOriginal.Temperaturvergleichsstab),
		PositionAMessmarke: convertToStringOrEmptyString(nullwerteOriginal.PositionAMessmarke),
		Bemerkungen: convertToStringOrEmptyString(nullwerteOriginal.Bemerkungen),
		B3: {
			A: convertToStringOrEmptyString(nullwerteOriginal.B3_A),
			B: convertToStringOrEmptyString(nullwerteOriginal.B3_B),
			C: convertToStringOrEmptyString(nullwerteOriginal.B3_C),
			D: convertToStringOrEmptyString(nullwerteOriginal.B3_D)
		},
		B2: {
			A: convertToStringOrEmptyString(nullwerteOriginal.B2_A),
			B: convertToStringOrEmptyString(nullwerteOriginal.B2_B),
			C: convertToStringOrEmptyString(nullwerteOriginal.B2_C),
			D: convertToStringOrEmptyString(nullwerteOriginal.B2_D)
		},
		Wandstaerke: convertToStringOrEmptyString(nullwerteOriginal.Wandstaerke || "")
	};
}
async function addNullwerteSDM(pc, db) {
	const { current: { Messstelle } } = pc;
	const nullwerte = convertSdmNullwerteForReport(await db.fetchNullwerteForMessstelle(Messstelle, "SDM"));
	return {
		...pc,
		nullwerte
	};
}
function empty_sdm_messwerte_set() {
	const PLACEHOLDER_FOR_EMPTY_VALUE = null;
	return {
		B2: [
			PLACEHOLDER_FOR_EMPTY_VALUE,
			PLACEHOLDER_FOR_EMPTY_VALUE,
			PLACEHOLDER_FOR_EMPTY_VALUE,
			PLACEHOLDER_FOR_EMPTY_VALUE
		],
		B3: [
			PLACEHOLDER_FOR_EMPTY_VALUE,
			null,
			null,
			PLACEHOLDER_FOR_EMPTY_VALUE
		]
	};
}
/**
* Recursively freezes an object: no new properties, no deletions,
* and no value changes.
*/
function deepFreeze(obj, seen = /* @__PURE__ */ new WeakSet()) {
	if (seen.has(obj)) return obj;
	seen.add(obj);
	const propNames = Reflect.ownKeys(obj);
	for (const name of propNames) {
		const descriptor = Object.getOwnPropertyDescriptor(obj, name);
		if (descriptor && "value" in descriptor) {
			const value = descriptor.value;
			if (value && (typeof value === "object" || typeof value === "function") && !Object.isFrozen(value)) deepFreeze(value, seen);
		}
	}
	return Object.freeze(obj);
}
var messungTyp = "SDM";
var EMPTY_B2_B3 = deepFreeze({
	A: "",
	B: "",
	C: "",
	D: ""
});
function extractHeadData(pc) {
	const { current } = pc;
	return {
		nr: current.Messstelle,
		messDatum: current.Messdatum,
		messUhrzeit: current["Mess-Uhrzeit"],
		rohrTemperatur: current.Temperatur,
		temperaturVergleichsStab: current.Temperaturvergleichsstab,
		wetter: current.Wetter,
		bereich: getNordWestHomberg(current.Messstelle),
		messungTyp
	};
}
function extractNullwerte(pc) {
	return {
		datum: pc.current.NullwertMessdatum,
		anlass: "[dieses Feld existiert nicht]",
		B2: pc.current.NullwertB2 ?? EMPTY_B2_B3,
		B3: pc.current.NullwertB3 ?? EMPTY_B2_B3
	};
}
function extractDehnungsMessungData(pc) {
	return {
		letzteMessung: {
			datum: pc.previous?.Messdatum || "",
			A: pc.previous?.B2.A || "",
			B: pc.previous?.B2.B || "",
			C: pc.previous?.B2.C || "",
			D: pc.previous?.B2.D || ""
		},
		aktuelleMessung: {
			datum: pc.current?.Messdatum || "",
			A: pc.current?.B2.A || "",
			B: pc.current?.B2.B || "",
			C: pc.current?.B2.C || "",
			D: pc.current?.B2.D || ""
		}
	};
}
function extractBottomData(pc) {
	const { current } = pc;
	const { biegeanteil_promille, laengsdehnung_promille, plausibilität } = pc.current;
	return {
		bemerkungen: current.Bemerkungen || " ",
		kriteriumPressung: current.KriteriumPressung,
		kriteriumZerrung: current.KriteriumZerrung,
		laengsdehnung_promille,
		biegeanteil_promille,
		plausibilität,
		gemessenDurch: "",
		personalNr: current.PersonalNr
	};
}
function createDocModelSDM(pc) {
	return {
		head: extractHeadData(pc),
		nullwerte: extractNullwerte(pc),
		dehnungsMessung: extractDehnungsMessungData(pc),
		bottom: extractBottomData(pc)
	};
}
var EmptyMessprotokollFactorySdm = class {
	constructor(dbService, messStelle, messtyp) {
		this.dbService = dbService;
		this.messStelle = messStelle;
		this.messtyp = messtyp;
		/**
		*  example for testing:
		*  If we want to create a completely blank Messprotokoll
		*  — without a corresponding Nullwerte entry —
		*  for a non-existent Messstelle ‘300’
		
		this.messStelle = (
		300
		// Sample demo: If we want to create a completely blank Messprotokoll
		// — without a corresponding Nullwerte entry —
		// for a non-existent Messstelle ‘300’
		);
		*/
	}
	async runStream() {
		const stream = from(this.dbService.fetchLatestProtokollForMessstelle(this.messStelle, this.messtyp)).pipe(startWith(createEmptyProtokollSDMOriginal(this.messStelle)), endWith(createEmptyProtokollSDMOriginal(this.messStelle)), map((original) => convertSdmDataForProtocol(original, false)), pairwise(), map(combinePreviousAndCurrent), map((pcn) => addNullwerteSDM(pcn, this.dbService)), takeLast(1), map(copyTheValuesFromNullwerte), map(createDocModelSDM), map(createDocDefinitionsSDM), map(createOneDocumentAsBuffer));
		return await first(stream);
	}
};
function copyTheValuesFromNullwerte(original) {
	const emptyMesswerte = empty_sdm_messwerte_set();
	const emptyB2 = emptyMesswerte.B2;
	const emptyB3 = emptyMesswerte.B3;
	original.current.NullwertMessdatum = convertToStringOrEmptyString(original.nullwerte?.Messdatum);
	original.current.NullwertBemerkungen = convertToStringOrEmptyString(original.nullwerte?.Bemerkungen);
	original.current.NullwertB2 = original.nullwerte?.B2 ?? emptyB2;
	original.current.NullwertB3 = original.nullwerte?.B3 ?? emptyB3;
	return original;
}
async function createEmptyPdfMessprotokollForMessung(dbService, messStelle, messtyp) {
	let streamFactory;
	switch (messtyp) {
		case "DMS":
			streamFactory = new EmptyMessprotokollFactoryDms(dbService, messStelle, messtyp);
			break;
		case "SDM": streamFactory = new EmptyMessprotokollFactorySdm(dbService, messStelle, messtyp);
	}
	return await streamFactory.runStream();
}
async function createPdfContent(messstelle, messtyp) {
	return createEmptyPdfMessprotokollForMessung(await createDbService(), messstelle, messtyp);
}
var paramsSchema = objectType({
	messtyp: enumType(DMS_SDM),
	messstelle: coerce.number()
});
var Route = createFileRoute(`/_authenticated/messprotokolle/blanko/$messtyp/$messstelle`)({
	params: {
		parse: (params) => paramsSchema.parse(params),
		stringify: (params) => ({
			messtyp: params.messtyp ?? "",
			messstelle: `${params.messstelle ?? ""}`
		})
	},
	server: { handlers: { GET: async ({ params, request }) => {
		if (!getUserFromRequest()) {
			const url = new URL(request.url);
			throw redirect({
				to: "/login",
				search: { redirect: [url.pathname, url.search].filter((part) => Boolean(part)).join("?") },
				reloadDocument: true
			});
		}
		const validatedParams = paramsSchema.safeParse(params);
		if (!validatedParams.success) return new Response(JSON.stringify(validatedParams.error), { status: 400 });
		const pdfContent = await createPdfContent(validatedParams.data.messstelle, validatedParams.data.messtyp);
		const downloadFilename = createFileName(validatedParams.data.messtyp, validatedParams.data.messstelle);
		return new Response(pdfContent, { headers: {
			"Content-Type": "application/pdf",
			"Content-Disposition": `inline; filename="${downloadFilename}"`
		} });
	} } }
});
var IndexRoute = Route$23.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$24
});
var AuthenticatedRoute = Route$22.update({
	id: "/_authenticated",
	getParentRoute: () => Route$24
});
var PathlessLayoutRoute = Route$21.update({
	id: "/_pathlessLayout",
	getParentRoute: () => Route$24
});
var CustomScriptDotjsRoute = Route$20.update({
	id: "/customScript.js",
	path: "/customScript.js",
	getParentRoute: () => Route$24
});
var DeferredRoute = Route$19.update({
	id: "/deferred",
	path: "/deferred",
	getParentRoute: () => Route$24
});
var LoginRoute = Route$18.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$24
});
var RedirectRoute = Route$17.update({
	id: "/redirect",
	path: "/redirect",
	getParentRoute: () => Route$24
});
var UsersRoute = Route$16.update({
	id: "/users",
	path: "/users",
	getParentRoute: () => Route$24
});
var AuthenticatedListenMesswerteRoute = Route$15.update({
	id: "/listen-messwerte",
	path: "/listen-messwerte",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedListenNullwerteRoute = Route$14.update({
	id: "/listen-nullwerte",
	path: "/listen-nullwerte",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedMesskofferRoute = Route$13.update({
	id: "/messkoffer",
	path: "/messkoffer",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedMessprotokolleRoute = Route$12.update({
	id: "/messprotokolle",
	path: "/messprotokolle",
	getParentRoute: () => AuthenticatedRoute
});
var PathlessLayoutNestedLayoutRoute = Route$11.update({
	id: "/_nested-layout",
	getParentRoute: () => PathlessLayoutRoute
});
var ApiAuthVerifyRoute = Route$10.update({
	id: "/api/auth-verify",
	path: "/api/auth-verify",
	getParentRoute: () => Route$24
});
var ApiUsersRoute = Route$9.update({
	id: "/api/users",
	path: "/api/users",
	getParentRoute: () => Route$24
});
var PostsIndexRoute = Route$8.update({
	id: "/posts/",
	path: "/posts/",
	getParentRoute: () => Route$24
});
var PostsPostIdRoute = Route$7.update({
	id: "/posts/$postId",
	path: "/posts/$postId",
	getParentRoute: () => Route$24
});
var UsersIndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => UsersRoute
});
var UsersUserIdRoute = Route$5.update({
	id: "/$userId",
	path: "/$userId",
	getParentRoute: () => UsersRoute
});
var PathlessLayoutNestedLayoutRouteARoute = Route$4.update({
	id: "/route-a",
	path: "/route-a",
	getParentRoute: () => PathlessLayoutNestedLayoutRoute
});
var PathlessLayoutNestedLayoutRouteBRoute = Route$3.update({
	id: "/route-b",
	path: "/route-b",
	getParentRoute: () => PathlessLayoutNestedLayoutRoute
});
var ApiUsersUserIdRoute = Route$2.update({
	id: "/$userId",
	path: "/$userId",
	getParentRoute: () => ApiUsersRoute
});
var PostsPostIdDeepRoute = Route$1.update({
	id: "/posts_/$postId/deep",
	path: "/posts/$postId/deep",
	getParentRoute: () => Route$24
});
var AuthenticatedMessprotokolleRouteChildren = { AuthenticatedMessprotokolleBlankoMesstypMessstelleRoute: Route.update({
	id: "/blanko/$messtyp/$messstelle",
	path: "/blanko/$messtyp/$messstelle",
	getParentRoute: () => AuthenticatedMessprotokolleRoute
}) };
var AuthenticatedRouteChildren = {
	AuthenticatedListenMesswerteRoute,
	AuthenticatedListenNullwerteRoute,
	AuthenticatedMesskofferRoute,
	AuthenticatedMessprotokolleRoute: AuthenticatedMessprotokolleRoute._addFileChildren(AuthenticatedMessprotokolleRouteChildren)
};
var AuthenticatedRouteWithChildren = AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren);
var PathlessLayoutNestedLayoutRouteChildren = {
	PathlessLayoutNestedLayoutRouteARoute,
	PathlessLayoutNestedLayoutRouteBRoute
};
var PathlessLayoutRouteChildren = { PathlessLayoutNestedLayoutRoute: PathlessLayoutNestedLayoutRoute._addFileChildren(PathlessLayoutNestedLayoutRouteChildren) };
var PathlessLayoutRouteWithChildren = PathlessLayoutRoute._addFileChildren(PathlessLayoutRouteChildren);
var UsersRouteChildren = {
	UsersUserIdRoute,
	UsersIndexRoute
};
var UsersRouteWithChildren = UsersRoute._addFileChildren(UsersRouteChildren);
var ApiUsersRouteChildren = { ApiUsersUserIdRoute };
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRoute: AuthenticatedRouteWithChildren,
	PathlessLayoutRoute: PathlessLayoutRouteWithChildren,
	CustomScriptDotjsRoute,
	DeferredRoute,
	LoginRoute,
	RedirectRoute,
	UsersRoute: UsersRouteWithChildren,
	ApiAuthVerifyRoute,
	ApiUsersRoute: ApiUsersRoute._addFileChildren(ApiUsersRouteChildren),
	PostsPostIdRoute,
	PostsIndexRoute,
	PostsPostIdDeepRoute
};
var routeTree = Route$24._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		context: { queryClient },
		defaultPreload: "intent",
		defaultErrorComponent: DefaultCatchBoundary,
		defaultNotFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {}),
		scrollRestoration: true
	});
}
//#endregion
export { cn as C, buttonVariants as S, loginFn as _, createFileName as a, fetchProtokolleMessstellenForRegionServerFn as b, Route$1 as c, Route$16 as d, Route$18 as f, TooltipTrigger as g, TooltipContent as h, convertToStringOrEmptyString as i, Route$5 as l, Tooltip$1 as m, convertTimestampToLocalForUI as n, DMS_SDM as o, Route$19 as p, makeDateFromYearMonthDayHourMinuteSecond as r, DMS_SDM_DISTANZ as s, router_exports as t, Route$7 as u, NotFound as v, createSsrRpc as w, Button$1 as x, fetchMessungenServerFn as y };
