import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Route } from "./posts_._postId.deep-Dy-OhVsQ.js";

//#region src/routes/posts_.$postId.deep.tsx?tsr-split=component
function PostDeepComponent() {
	const post = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", {
		className: "p-2 space-y-2",
		children: [
			/* @__PURE__ */ jsx(Link, {
				to: "/posts",
				className: "block py-1 text-blue-800 hover:text-blue-600",
				children: "← All Posts"
			}),
			/* @__PURE__ */ jsx("h4", {
				className: "text-xl font-bold underline",
				children: post.title
			}),
			/* @__PURE__ */ jsx("div", {
				className: "text-sm",
				children: post.body
			})
		]
	});
}

//#endregion
export { PostDeepComponent as component };
