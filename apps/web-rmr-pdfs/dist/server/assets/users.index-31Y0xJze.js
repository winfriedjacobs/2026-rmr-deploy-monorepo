import { jsx, jsxs } from "react/jsx-runtime";

//#region src/routes/users.index.tsx?tsr-split=component
function UsersIndexComponent() {
	return /* @__PURE__ */ jsxs("div", { children: [
		"Select a user or",
		" ",
		/* @__PURE__ */ jsx("a", {
			href: "/api/users",
			className: "text-blue-800 hover:text-blue-600 underline",
			children: "view as JSON"
		})
	] });
}

//#endregion
export { UsersIndexComponent as component };
