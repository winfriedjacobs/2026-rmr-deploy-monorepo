import { Separator } from "@base-ui/react/separator";
import { jsx } from "react/jsx-runtime";
import { n as cn } from "./button-BMlBZOxl.js";

//#region src/components/ui/separator.tsx
function Separator$1({ className, orientation = "horizontal", ...props }) {
	return /* @__PURE__ */ jsx(Separator, {
		"data-slot": "separator",
		orientation,
		className: cn("shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch", className),
		...props
	});
}

//#endregion
export { Separator$1 as t };
