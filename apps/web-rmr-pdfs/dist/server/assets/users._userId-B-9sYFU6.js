import { ErrorComponent } from "@tanstack/react-router";
import { jsx } from "react/jsx-runtime";

//#region src/components/UserError.tsx
function UserErrorComponent({ error }) {
	return /* @__PURE__ */ jsx(ErrorComponent, { error });
}
//#endregion
//#region src/routes/users.$userId.tsx?tsr-split=errorComponent
var SplitErrorComponent = UserErrorComponent;

//#endregion
export { SplitErrorComponent as errorComponent };
