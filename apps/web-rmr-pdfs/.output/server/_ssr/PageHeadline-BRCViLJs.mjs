import { v as Separator, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { C as cn } from "./router-Bx2yZgEC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageHeadline-BRCViLJs.js
var import_jsx_runtime = require_jsx_runtime();
function Separator$1({ className, orientation = "horizontal", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {
		"data-slot": "separator",
		orientation,
		className: cn("shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch", className),
		...props
	});
}
var Main = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
	className: "flex flex-col lg:flex-row gap-6",
	children
});
var Page = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "flex flex-col gap-6 p-6 bg-muted/20 min-h-[calc(100vh-4rem)] rounded-xl border",
	children
});
var PageHeadline = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
	className: "text-2xl font-bold mb-4",
	children
});
//#endregion
export { Separator$1 as i, Page as n, PageHeadline as r, Main as t };
