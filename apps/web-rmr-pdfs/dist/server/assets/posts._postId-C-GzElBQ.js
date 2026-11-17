import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Route } from "./posts._postId-cwqEIad0.js";

//#region src/routes/posts.$postId.tsx?tsr-split=component
function PostComponent() {
	const post = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ jsx("h4", {
				className: "text-xl font-bold underline",
				children: post.title
			}),
			/* @__PURE__ */ jsx("div", {
				className: "text-sm",
				children: post.body
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/posts/$postId/deep",
				params: { postId: String(post.id) },
				activeProps: { className: "text-black font-bold" },
				className: "inline-block py-1 text-blue-800 hover:text-blue-600",
				children: "Deep View"
			})
		]
	});
}

//#endregion
export { PostComponent as component };
