import { z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { n as createServerFn } from "./ssr.mjs";
import { c as makePathAndPathFilenameForListeNullwerte, l as makePathAndPathFilenameForMessprotokoll, s as makePathAndPathFilenameForListeMesswerte, t as PATH_PREFIX_DOWNLOAD } from "./pdfPaths-Caaon_X0.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { a as Search, g as Check } from "../_libs/lucide-react.mjs";
import { C as cn, o as DMS_SDM, s as DMS_SDM_DISTANZ, w as createSsrRpc, x as Button$1 } from "./router-Bx2yZgEC.mjs";
import { a as Input$1, i as CardTitle, n as CardContent, t as Card } from "./card-DVck6Fd2.mjs";
import { t as LIST_OF_REGIONS } from "./regions-W3P9Uazn.mjs";
import { t as _e } from "../_libs/cmdk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/command-nc6eZhj9.js
var import_jsx_runtime = require_jsx_runtime();
var buttonGroupVariants = cva("flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1", {
	variants: { orientation: {
		horizontal: "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
		vertical: "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0"
	} },
	defaultVariants: { orientation: "horizontal" }
});
function ButtonGroup({ className, orientation, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"data-slot": "button-group",
		"data-orientation": orientation,
		className: cn(buttonGroupVariants({ orientation }), className),
		...props
	});
}
var SelectionDmsSdmDistanzAndRegion = ({ messtyp, region, setMesstyp, setRegion, withDistanz }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-row flex-wrap items-center gap-x-12 gap-y-4 text-[17px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-row items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[17px] font-medium",
				children: "Typ"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonGroup, {
				orientation: "horizontal",
				children: (withDistanz ? DMS_SDM_DISTANZ : DMS_SDM).map((currentTyp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
					variant: messtyp === currentTyp ? "default" : "outline",
					onClick: () => setMesstyp(currentTyp),
					className: "text-[17px]",
					children: currentTyp
				}, currentTyp))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-row items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[17px] font-medium",
				children: "Bereich"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonGroup, {
				orientation: "horizontal",
				children: LIST_OF_REGIONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
					variant: region === r ? "default" : "outline",
					onClick: () => setRegion(r),
					className: "text-[17px]",
					children: r
				}, r))
			})]
		})]
	});
};
var SelectionDmsSdmDistanzAndRegionCard = ({ children }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "shadow-md gap-1",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-6 flex flex-row flex-wrap items-center gap-x-12 gap-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-xl",
				children: "Filter"
			}), children]
		})
	});
};
function InputGroup({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "input-group",
		role: "group",
		className: cn("group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:bg-input/50 has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 dark:has-disabled:bg-input/80 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5", className),
		...props
	});
}
var inputGroupAddonVariants = cva("flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-[17px] font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4", {
	variants: { align: {
		"inline-start": "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
		"inline-end": "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
		"block-start": "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
		"block-end": "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2"
	} },
	defaultVariants: { align: "inline-start" }
});
function InputGroupAddon({ className, align = "inline-start", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": align,
		className: cn(inputGroupAddonVariants({ align }), className),
		onClick: (e) => {
			if (e.target.closest("button")) return;
			e.currentTarget.parentElement?.querySelector("input")?.focus();
		},
		...props
	});
}
var inputGroupButtonVariants = cva("flex items-center gap-2 text-[17px] shadow-none", {
	variants: { size: {
		xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
		sm: "",
		"icon-xs": "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
		"icon-sm": "size-8 p-0 has-[>svg]:p-0"
	} },
	defaultVariants: { size: "xs" }
});
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
		type,
		"data-size": size,
		variant,
		className: cn(inputGroupButtonVariants({ size }), className),
		...props
	});
}
function InputGroupInput({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
		"data-slot": "input-group-control",
		className: cn("flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent", className),
		...props
	});
}
function makeDownloadUrlForMessprotokoll(dmsOrSdm, messung) {
	const { path: _, filename, pathFilename } = makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung);
	const downloadFilename = filename || "no_filename.pdf";
	return [`${PATH_PREFIX_DOWNLOAD}/${pathFilename}`, downloadFilename];
}
function makeDownloadUrlForListeNullwerte(messstellenRangeWithRegion) {
	const { path: _, filename, pathFilename } = makePathAndPathFilenameForListeNullwerte(messstellenRangeWithRegion);
	const downloadFilename = filename || "no_filename.pdf";
	return [`${PATH_PREFIX_DOWNLOAD}/${pathFilename}`, downloadFilename];
}
function makeDownloadUrlForListeMesswerte(messstellenRangeWithRegion) {
	const { path: _, filename, pathFilename } = makePathAndPathFilenameForListeMesswerte(messstellenRangeWithRegion);
	const downloadFilename = filename || "no_filename.pdf";
	return [`${PATH_PREFIX_DOWNLOAD}/${pathFilename}`, downloadFilename];
}
var addJobToQueue3ServerFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((payload) => payload).handler(createSsrRpc("5e91c370ad541afaeea2a416fb1cbbdb8b9075de27efb64e0244bb8d4f5b1ef6"));
/**
* Downloads a file from the specified URL and saves it with the given filename.
*
* @param {string} url - The URL of the file to download.
* @param {string} filename - The desired name for the downloaded file.
* @return {void} - Does not return a value.
*/
function downloadFile(url, filename) {
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
}
/**
* Opens a file in a new browser tab.
*
* @param {string} url - The URL of the file to be opened.
* @return {void} This function does not return a value.
*/
function showFile(url) {
	window.open(url, "_blank");
}
function stringFilter(value, search) {
	return value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0;
}
function stringFilterForNumbers(value, search) {
	return `${value}`.includes(search) ? 1 : 0;
}
function Command$1({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e, {
		"data-slot": "command",
		className: cn("flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground", className),
		...props
	});
}
function CommandInput({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "command-input-wrapper",
		className: "p-1 pb-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroup, {
			className: "h-8! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Input, {
				"data-slot": "command-input",
				className: cn("w-full text-[17px] outline-hidden disabled:cursor-not-allowed disabled:opacity-50", className),
				...props
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupAddon, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 shrink-0 opacity-50" }) })]
		})
	});
}
function CommandList({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.List, {
		"data-slot": "command-list",
		className: cn("max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar]:w-2", className),
		...props
	});
}
function CommandEmpty({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Empty, {
		"data-slot": "command-empty",
		className: cn("py-6 text-center text-[17px]", className),
		...props
	});
}
function CommandGroup({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Group, {
		"data-slot": "command-group",
		className: cn("overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground", className),
		...props
	});
}
function CommandItem({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(_e.Item, {
		"data-slot": "command-item",
		className: cn("group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-[17px] outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-selected:bg-muted data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" })]
	});
}
//#endregion
export { makeDownloadUrlForMessprotokoll as _, CommandItem as a, stringFilterForNumbers as b, InputGroupAddon as c, SelectionDmsSdmDistanzAndRegion as d, SelectionDmsSdmDistanzAndRegionCard as f, makeDownloadUrlForListeNullwerte as g, makeDownloadUrlForListeMesswerte as h, CommandInput as i, InputGroupButton as l, downloadFile as m, CommandEmpty as n, CommandList as o, addJobToQueue3ServerFn as p, CommandGroup as r, InputGroup as s, Command$1 as t, InputGroupInput as u, showFile as v, stringFilter as y };
