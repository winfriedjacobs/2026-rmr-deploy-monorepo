import { ErrorComponent } from "@tanstack/react-router";
import { jsx } from "react/jsx-runtime";

//#region src/components/PostError.tsx
function PostErrorComponent({ error }) {
	return /* @__PURE__ */ jsx(ErrorComponent, { error });
}

//#endregion
export { PostErrorComponent as t };
