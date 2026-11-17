import { jsx, jsxs } from "react/jsx-runtime";
import { t as Route } from "./users._userId-B6o4aGiA.js";

//#region src/routes/users.$userId.tsx?tsr-split=component
function UserComponent() {
	const user = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ jsx("h4", {
				className: "text-xl font-bold underline",
				children: user.name
			}),
			/* @__PURE__ */ jsx("div", {
				className: "text-sm",
				children: user.email
			}),
			/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
				href: `/api/users/${user.id}`,
				className: "text-blue-800 hover:text-blue-600 underline",
				children: "View as JSON"
			}) })
		]
	});
}

//#endregion
export { UserComponent as component };
